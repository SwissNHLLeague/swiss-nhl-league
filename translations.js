/* SWISS NHL LEAGUE
   Schritt 20ZF.12B
   Mehrsprachiges Uebersetzungssystem
*/

(() => {
  "use strict";

  const dictionary = {

    "Login": "Login",
    "Registrieren": "Register",
    "Home": "Home",
    "Live Center": "Live Center",
    "Ligen": "Leagues",
    "Spielplan": "Schedule",
    "Tabellen": "Standings",
    "Clubs": "Clubs",
    "Statistiken": "Statistics",
    "News": "News",
    "Über uns": "About us",

    "Die E-Sport-Liga für NHL 27. Spiele in 1vs1, 3vs3 und 6vs6. Verfolge Ergebnisse, Clubs, Spielpläne und offizielle Twitch-Übertragungen.":
    "The esports league for NHL 27. Play in 1vs1, 3vs3 and 6vs6. Follow results, clubs, schedules and official Twitch broadcasts.",

    "Ligen entdecken":
    "Explore leagues",

    "Spielstände werden geladen":
    "Loading scores",

    "Aktuell keine Spielstände verfügbar.":
    "No scores currently available.",

    "📺 Live-Streams & Replays":
    "📺 Live streams & replays",

    "Alle offiziellen Liga-Streams und verfügbaren Match-Replays.":
    "All official league streams and available match replays.",

    "Alle Spiele ansehen":
    "Watch all games",

    "🏆 Unsere Ligen":
    "🏆 Our leagues",

    "Einzelwettbewerb":
    "Individual competition",

    "Dreier-Teams":
    "Three-player teams",

    "Club-Wettbewerb":
    "Club competition",

    "📅 Spielplan":
    "📅 Schedule",

    "Der offizielle Spielplan wird hier angezeigt.":
    "The official schedule will be displayed here.",

    "Noch kein offizieller Spielplan verfügbar.":
    "No official schedule available yet.",

    "📊 Tabellen":
    "📊 Standings",

    "Liga auswählen":
    "Select league",

    "Club": "Club",
    "Sp.": "GP",
    "Pts.": "Pts.",

    "Noch keine Tabelle verfügbar.":
    "No standings available yet.",

    "🥅 Spielerstatistiken":
    "🥅 Player statistics",

    "Spieler": "Player",
    "Punkte": "Points",

    "Noch keine Spielerstatistiken verfügbar.":
    "No player statistics available yet.",

    "🛡️ Clubübersicht":
    "🛡️ Club overview",

    "Noch keine Clubs veröffentlicht.":
    "No clubs published yet.",

    "Land nicht angegeben":
    "Country not specified",

    "Clublogo":
    "Club logo",

    "Unbenannter Club":
    "Unnamed club",

    "Offiziell bestätigt":
    "Officially confirmed",

    "Angemeldet":
    "Registered",

    "Offizielle Liga-News werden hier veröffentlicht.":
    "Official league news will be published here.",

    "Noch keine offiziellen News.":
    "No official news yet.",

    "Über die Swiss NHL League":
    "About the Swiss NHL League",

    "Die Swiss NHL League wurde 2022 gegründet und organisiert Online-Eishockeywettbewerbe in NHL 27 mit 1vs1, 3vs3 und 6vs6.":
    "The Swiss NHL League was founded in 2022 and organizes online ice hockey competitions in NHL 27 with 1vs1, 3vs3 and 6vs6.",

    "Live-Streams & Replays":
    "Live streams & replays",

    "Zurück zur Startseite":
    "Back to homepage",

    "Kein Twitch-Kanal hinterlegt.":
    "No Twitch channel configured.",

    "Twitch benötigt eine veröffentlichte Website.":
    "Twitch requires a published website.",

    "Aktuell keine offiziellen Twitch-Streams oder Replays verfügbar.":
    "No official Twitch streams or replays currently available.",

    "Gross ansehen":
    "Watch in large view",

    "Heim": "Home",
    "Gast": "Away",
    "GEPLANT": "SCHEDULED",

    "{count} aktive Spieler":
    "{count} active players"

  };

  const supportedLanguages = new Set([

    "de",
    "en",
    "fr",
    "it",
    "rm",
    "es",
    "pt",
    "fi",
    "sv",
    "no",
    "da",
    "cs",
    "sk",
    "pl",
    "nl",
    "lv",
    "lt",
    "et",
    "uk",
    "ru",
    "hu",
    "sl",
    "hr",
    "sr",
    "bs",
    "sq",
    "ro",
    "bg",
    "el",
    "tr",
    "ar",
    "ja",
    "ko",
    "zh-Hans",
    "zh-Hant",
    "is"

  ]);

  window.SNHL_TRANSLATIONS =
    window.SNHL_TRANSLATIONS ||
    Object.create(null);

  const originals = new WeakMap();

  const attributeOriginals =
    new WeakMap();

  let currentLanguage = "de";
  let observer;
  let scheduled = false;

  function normalize(text){

    return String(text)
      .replace(/\s+/g," ")
      .trim();

  }

  function getDictionary(){

    if(currentLanguage === "de"){
      return null;
    }

    if(currentLanguage === "en"){
      return dictionary;
    }

    const translations =
      window.SNHL_TRANSLATIONS[
        currentLanguage
      ];

    if(
      translations &&
      typeof translations === "object"
    ){
      return translations;
    }

    return null;

  }

  function translate(text){

    if(typeof text !== "string"){
      return text;
    }

    const activeDictionary =
      getDictionary();

    if(!activeDictionary){
      return text;
    }

    const key = normalize(text);

    if(
      Object.prototype.hasOwnProperty.call(
        activeDictionary,key
      ) &&
      typeof activeDictionary[key] === "string"
    ){

      return activeDictionary[key];

    }

    const players = key.match(
      /^(\d+) aktive Spieler$/
    );

    if(players){

      const template =
        activeDictionary[
          "{count} aktive Spieler"
        ];

      if(typeof template === "string"){

        return template.replace(
          "{count}",
          players[1]
        );

      }

    }

    return text;

  }

  function excluded(element){

    return !element || Boolean(

      element.closest(

        "script," +
        "style," +
        "textarea," +
        "input," +
        "[contenteditable]," +
        "[data-no-translate]," +
        "[translate='no']," +
        "#snhlLanguageDialog," +
        "#snhlLanguageChange"

      )

    );

  }

  function translatePage(){

    if(!document.body){
      return;
    }

    if(observer){
      observer.disconnect();
    }

    try{

      const walker =
        document.createTreeWalker(

          document.body,
          NodeFilter.SHOW_TEXT

        );

      let textNode;

      while(
        textNode = walker.nextNode()
      ){

        if(
          excluded(textNode.parentElement)
        ){
          continue;
        }

        if(!textNode.nodeValue.trim()){
          continue;
        }

        const previous =
          originals.get(textNode);

        const original =

          previous &&
          textNode.nodeValue ===
            previous.rendered

            ? previous.original
            : textNode.nodeValue;

        const rendered =
          translate(original);

        originals.set(textNode,{

          original,
          rendered

        });

        if(
          textNode.nodeValue !== rendered
        ){

          textNode.nodeValue = rendered;

        }

      }

      document.querySelectorAll(

        "[aria-label],[alt],[title]"

      ).forEach(element=>{

        if(excluded(element)){
          return;
        }

        let saved =
          attributeOriginals.get(element);

        if(!saved){

          saved = Object.create(null);

          attributeOriginals.set(
            element,saved
          );

        }

        for(const attribute of [

          "aria-label",
          "alt",
          "title"

        ]){

          if(
            !element.hasAttribute(attribute)
          ){
            continue;
          }

          const value =
            element.getAttribute(attribute);

          const previous =
            saved[attribute];

          const original =

            previous &&
            value === previous.rendered

              ? previous.original
              : value;

          const rendered =
            translate(original);

          saved[attribute] = {

            original,
            rendered

          };

          if(value !== rendered){

            element.setAttribute(
              attribute,
              rendered
            );

          }

        }

      });

    }finally{

      if(observer){

        observer.observe(document.body,{

          childList:true,
          subtree:true,
          characterData:true

        });

      }

    }

  }

  function scheduleTranslation(){

    if(scheduled){
      return;
    }

    scheduled = true;

    queueMicrotask(()=>{

      scheduled = false;

      translatePage();

    });

  }

  function setLanguage(code){

    currentLanguage =

      typeof code === "string" &&
      supportedLanguages.has(code)

        ? code
        : "de";

    translatePage();

  }

  function registerLanguage(
    code,
    translations
  ){

    if(
      !supportedLanguages.has(code) ||
      code === "de" ||
      code === "en"
    ){

      return false;

    }

    if(
      !translations ||
      typeof translations !== "object" ||
      Array.isArray(translations)
    ){

      return false;

    }

    const safeDictionary =
      Object.create(null);

    for(const [key,value] of
      Object.entries(translations)
    ){

      if(
        typeof value === "string" &&
        key.trim() &&
        value.trim()
      ){

        safeDictionary[
          normalize(key)
        ] = value;

      }

    }

    if(
      Object.keys(safeDictionary).length === 0
    ){

      return false;

    }

    window.SNHL_TRANSLATIONS[code] =
      safeDictionary;

    if(currentLanguage === code){

      scheduleTranslation();

    }

    return true;

  }

  function getStatus(){

    const activeDictionary =
      getDictionary();

    return {

      selectedLanguage:
        currentLanguage,

      supportedLanguages:
        supportedLanguages.size,

      installedLanguages:[

        "de",
        "en",

        ...Object.keys(
          window.SNHL_TRANSLATIONS
        ).filter(code=>

          supportedLanguages.has(code) &&
          code !== "de" &&
          code !== "en"

        )

      ],

      activeTranslations:

        activeDictionary

          ? Object.keys(
              activeDictionary
            ).length

          : 0,

      dictionaryAvailable:

        currentLanguage === "de" ||
        Boolean(activeDictionary)

    };

  }

  window.SNHL_I18N = Object.freeze({

    registerLanguage,

    getStatus,

    translate,

    refresh:scheduleTranslation

  });

  function initialize(){

    observer = new MutationObserver(
      scheduleTranslation
    );

    window.addEventListener(

      "snhl:language-changed",

      event=>{

        setLanguage(

          event.detail?.language ||
          "de"

        );

      }

    );

    window.addEventListener(

      "snhl:translations-updated",

      scheduleTranslation

    );

    setLanguage(

      document.documentElement.lang ||
      "de"

    );

  }

  if(
    document.readyState === "loading"
  ){

    document.addEventListener(

      "DOMContentLoaded",

      initialize,

      {once:true}

    );

  }else{

    initialize();

  }

})();
