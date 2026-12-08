/* SWISS NHL LEAGUE
   Schritt 20ZF.10C
   Sichere Sprachauswahl
*/

(() => {
  "use strict";

  const STORAGE_KEY = "snhl_language";

  const SUPABASE_URL =
    "https://avvsnfgdmamhabcyngds.supabase.co";

  const SUPABASE_KEY =
    "sb_publishable_xqTS7nztFKXTeyD7W-96QA_-7OCZ7Nt";

  let client;
  let languages = [];
  let selected = "";
  let busy = false;
  let actor = null;
  let dialog;
  let select;
  let saveButton;
  let notice;
  let cancelButton;
  let changeButton;

  function readLocal(){
    try{
      return localStorage.getItem(STORAGE_KEY) || "";
    }catch(error){
      return "";
    }
  }

  function writeLocal(code){
    localStorage.setItem(STORAGE_KEY,code);
  }

  function valid(code){
    return languages.some(
      item => item.language_code === code
    );
  }

  function node(tag,text){
    const element = document.createElement(tag);

    if(text !== undefined){
      element.textContent = text;
    }

    return element;
  }

  function setNotice(text){
    notice.textContent = text;
  }

  function setBusy(value){
    busy = value;
    select.disabled = value;
    saveButton.disabled = value || !valid(selected);
    cancelButton.disabled = value;
  }

  function applyLanguage(code){
    document.documentElement.lang = code;

    document.documentElement.dir =
      ["ar","he","fa","ur"].includes(code)
        ? "rtl"
        : "ltr";

    changeButton.textContent =
      "🌐 " + (
        languages.find(
          item => item.language_code === code
        )?.native_name || "Language"
      );

    window.dispatchEvent(
      new CustomEvent("snhl:language-changed",{
        detail:{language:code}
      })
    );
  }

  function openSelection(required){

    selected = valid(readLocal())
      ? readLocal()
      : "";

    select.value = selected;

    cancelButton.hidden = required;

    setNotice("");
    setBusy(false);

    if(!dialog.open){
      dialog.showModal();
    }
  }

  function closeSelection(){
    if(dialog.open){
      dialog.close();
    }
  }

  async function loadLanguages(){

    const {data,error} = await client.rpc(
      "snhl_list_supported_languages"
    );

    if(error)throw error;

    if(!Array.isArray(data) || !data.length){
      throw new Error("Keine Sprachen verfügbar.");
    }

    languages = data;

    select.replaceChildren();

    const placeholder = node(
      "option",
      "Sprache auswählen / Select language"
    );

    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.selected = true;

    select.appendChild(placeholder);

    for(const language of languages){

      const option = node(
        "option",
        language.native_name
      );

      option.value = language.language_code;

      select.appendChild(option);
    }
  }

  async function getActor(){

    const {data,error} =
      await client.auth.getSession();

    if(error)throw error;

    if(!data.session){
      return null;
    }

    const result = await client.auth.getUser();

    if(result.error){
      throw result.error;
    }

    return result.data.user?.id || null;
  }

  async function saveLanguage(){

    if(busy || !valid(selected)){
      return;
    }

    const code = selected;

    setBusy(true);
    setNotice("Bitte warten / Please wait ...");

    try{

      const currentActor = await getActor();

      if(currentActor !== actor){
        throw new Error(
          "Sitzung geändert. Bitte Seite neu laden."
        );
      }

      if(currentActor){

        const {data,error} = await client.rpc(
          "snhl_set_my_language",
          {
            p_language_code:code
          }
        );

        if(error)throw error;

        if(data !== code){
          throw new Error(
            "Sprache konnte nicht gespeichert werden."
          );
        }

        if(await getActor() !== currentActor){
          throw new Error(
            "Sitzung geändert. Bitte Seite neu laden."
          );
        }
      }

      writeLocal(code);
      applyLanguage(code);
      closeSelection();

    }catch(error){

      setNotice(
        "Speichern fehlgeschlagen / Save failed. " +
        "Bitte erneut versuchen."
      );

      console.error("SNHL language:",error);

    }finally{

      setBusy(false);

    }
  }

  function installDesign(){

    const style = node("style");

    style.textContent = `
      #snhlLanguageDialog{
        width:calc(100% - 32px);
        max-width:480px;
        max-height:90dvh;
        overflow:auto;
        background:#10233a;
        color:#f5f9ff;
        border:1px solid #294767;
        border-radius:16px;
        padding:24px;
        text-align:center;
        box-shadow:0 15px 60px #0009;
      }

      #snhlLanguageDialog::backdrop{
        background:#07101d;
      }

      #snhlLanguageDialog img{
        width:150px;
        max-width:100%;
        height:auto;
        margin-bottom:18px;
      }

      #snhlLanguageDialog h2{
        margin:10px 0;
        font-size:23px;
      }

      #snhlLanguageDialog p{
        color:#a2b8d1;
        line-height:1.6;
      }

      #snhlLanguageDialog select{
        width:100%;
        padding:15px;
        margin:15px 0;
        background:#071321;
        color:white;
        border:1px solid #47719b;
        border-radius:8px;
        font-size:16px;
      }

      #snhlLanguageDialog button{
        width:100%;
        padding:14px;
        margin-top:10px;
        border-radius:8px;
        border:0;
        background:#086fe0;
        color:white;
        font-weight:bold;
        font-size:16px;
      }

      #snhlLanguageDialog button:disabled{
        opacity:.45;
        cursor:not-allowed;
      }

      #snhlLanguageDialog button[hidden]{
        display:none;
      }

      #snhlLanguageCancel{
        background:#193552!important;
      }

      #snhlLanguageNotice{
        margin-top:15px;
        color:#ffb7b7;
        overflow-wrap:anywhere;
      }

      #snhlLanguageChange{
        background:#142b47;
        border:1px solid #40658c;
        border-radius:7px;
        color:white;
        padding:11px 15px;
        font-weight:bold;
        cursor:pointer;
      }

      header .actions{
        flex-wrap:wrap;
      }
    `;

    document.head.appendChild(style);

    dialog = node("dialog");
    dialog.id = "snhlLanguageDialog";
    dialog.dir = "ltr";

    dialog.setAttribute(
      "aria-labelledby",
      "snhlLanguageTitle"
    );

    const logo = node("img");

    logo.src = "Photoroom_20261020_001711.png";
    logo.alt = "Swiss NHL League";

    const heading = node(
      "h2",
      "Sprache auswählen"
    );

    heading.id = "snhlLanguageTitle";

    const subtitle = node(
      "p",
      "Select your language"
    );

    select = node("select");

    select.setAttribute(
      "aria-label",
      "Sprache / Language"
    );

    saveButton = node(
      "button",
      "Weiter / Continue"
    );

    saveButton.type = "button";
    saveButton.disabled = true;

    cancelButton = node(
      "button",
      "Abbrechen / Cancel"
    );

    cancelButton.id = "snhlLanguageCancel";
    cancelButton.type = "button";

    notice = node("div");
    notice.id = "snhlLanguageNotice";

    notice.setAttribute("role","status");
    notice.setAttribute("aria-live","polite");

    dialog.append(
      logo,
      heading,
      subtitle,
      select,
      saveButton,
      cancelButton,
      notice
    );

    document.body.appendChild(dialog);

    changeButton = node(
      "button",
      "🌐 Sprache / Language"
    );

    changeButton.id = "snhlLanguageChange";
    changeButton.type = "button";
    changeButton.disabled = true;

    const actions =
      document.querySelector("header .actions");

    if(actions){
      actions.appendChild(changeButton);
    }else{
      document.querySelector("header")
        ?.appendChild(changeButton);
    }

    select.addEventListener("change",()=>{

      selected = select.value;

      saveButton.disabled =
        busy || !valid(selected);

    });

    saveButton.onclick = saveLanguage;

    cancelButton.onclick = ()=>{

      if(!busy && valid(readLocal())){
        closeSelection();
      }

    };

    changeButton.onclick = ()=>{
      openSelection(false);
    };

    dialog.addEventListener("cancel",event=>{

      event.preventDefault();

      if(!busy && !cancelButton.hidden){
        closeSelection();
      }

    });
  }

  async function initialize(){

    installDesign();

    try{

      if(!window.supabase){
        throw new Error("Supabase nicht geladen.");
      }

      client = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY,
        {
          auth:{
            persistSession:true,
            autoRefreshToken:true,
            detectSessionInUrl:false
          }
        }
      );

      await loadLanguages();

      actor = await getActor();

      let code = readLocal();

      if(actor){

        const {data,error} = await client.rpc(
          "snhl_get_my_language"
        );

        if(error)throw error;

        if(await getActor() !== actor){
          throw new Error("Sitzung geändert.");
        }

        if(valid(data)){
          code = data;
          writeLocal(code);
        }else{
          code = "";
        }
      }

      changeButton.disabled = false;

      if(valid(code)){
        applyLanguage(code);
      }else{
        openSelection(true);
      }

    }catch(error){

      cancelButton.hidden = true;

      if(!dialog.open){
        dialog.showModal();
      }

      setBusy(true);

      setNotice(
        "Sprachauswahl konnte nicht geladen werden. " +
        "Please reload the page."
      );

      const retry = node(
        "button",
        "Neu laden / Reload"
      );

      retry.onclick = ()=>{
        window.location.reload();
      };

      dialog.appendChild(retry);

      console.error("SNHL language:",error);
    }
  }

  if(document.readyState === "loading"){

    document.addEventListener(
      "DOMContentLoaded",
      initialize,
      {once:true}
    );

  }else{

    initialize();

  }

})();
