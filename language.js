
/* SWISS NHL LEAGUE - 20ZF.16E */
(()=>{
"use strict";

const STORAGE_KEY="snhl_language";

const SUPABASE_URL=
"https://avvsnfgdmamhabcyngds.supabase.co";

const SUPABASE_KEY=
"sb_publishable_xqTS7nztFKXTeyD7W-96QA_-7OCZ7Nt";

const germanNames={
de:"Deutsch",
en:"Englisch",
fr:"Französisch",
it:"Italienisch",
es:"Spanisch",
pt:"Portugiesisch",
fi:"Finnisch",
sv:"Schwedisch",
no:"Norwegisch",
da:"Dänisch",
cs:"Tschechisch",
sk:"Slowakisch",
pl:"Polnisch",
nl:"Niederländisch",
lv:"Lettisch",
lt:"Litauisch",
et:"Estnisch",
uk:"Ukrainisch",
ru:"Russisch",
hu:"Ungarisch",
sl:"Slowenisch",
sq:"Albanisch",
ro:"Rumänisch",
bg:"Bulgarisch",
el:"Griechisch",
tr:"Türkisch",
ar:"Arabisch",
ja:"Japanisch",
ko:"Koreanisch",
"zh-Hans":"Chinesisch vereinfacht",
"zh-Hant":"Chinesisch traditionell"
};

const allowedLanguages=new Set(
Object.keys(germanNames)
);

let client;
let languages=[];
let selected="";
let activeLanguage="";
let busy=false;
let actor=null;
let requiredSelection=false;
let dialog;
let searchInput;
let languageList;
let saveButton;
let cancelButton;
let closeButton;
let changeButton;
let notice;
let savedScrollX=0;
let savedScrollY=0;
let initialized=false;

function languageLabel(language){

if(!language){
return "Sprache / Language";
}

const german=
germanNames[language.language_code]||
language.german_name||
language.language_code;

const native=
language.native_name||german;

if(german.toLowerCase()===native.toLowerCase()){
return german;
}

return german+" ("+native+")";
}

function normalize(value){

return String(value??"")
.toLowerCase()
.normalize("NFD")
.replace(/[\u0300-\u036f]/g,"")
.trim();

}

function readLocal(){

try{
return localStorage.getItem(STORAGE_KEY)||"";
}catch(error){
return "";
}

}

function writeLocal(code){

localStorage.setItem(
STORAGE_KEY,
code
);

}

function valid(code){

return languages.some(
item=>item.language_code===code
);

}

function node(tag,text){

const element=document.createElement(tag);

if(text!==undefined){
element.textContent=text;
}

return element;

}

function setNotice(text){

notice.textContent=text;

}

function saveScroll(){

savedScrollX=window.scrollX||0;
savedScrollY=window.scrollY||0;

}

function restoreScroll(){

const x=savedScrollX;
const y=savedScrollY;

function restore(){

const root=document.documentElement;
const previous=root.style.scrollBehavior;

root.style.scrollBehavior="auto";

window.scrollTo(x,y);

root.style.scrollBehavior=previous;

}

restore();

requestAnimationFrame(()=>{
restore();
requestAnimationFrame(restore);
});

}

function focusWithoutScroll(element){

if(!element)return;

try{

element.focus({
preventScroll:true
});

}catch(error){

element.focus();

}

}

function setBusy(value){

busy=value;

searchInput.disabled=value;

saveButton.disabled=
value||!valid(selected);

cancelButton.disabled=value;
closeButton.disabled=value;
changeButton.disabled=value;

languageList.querySelectorAll(
"button"
).forEach(button=>{

button.disabled=value;

});

}

function applyLanguage(code){

activeLanguage=code;

document.documentElement.lang=code;

const rtl=[
"ar","he","fa","ur",
"ps","dv","yi","sd",
"ug","ckb"
];

document.documentElement.dir=
rtl.includes(code.split("-")[0])
?"rtl":"ltr";

const language=languages.find(
item=>item.language_code===code
);

changeButton.textContent=
"🌎 "+languageLabel(language);

changeButton.dir="ltr";

window.dispatchEvent(
new CustomEvent(
"snhl:language-changed",
{
detail:{language:code}
}
)
);

}

function updateSelection(){

languageList.querySelectorAll(
".snhl-language-option"
).forEach(button=>{

const active=
button.dataset.language===selected;

button.classList.toggle(
"snhl-selected",
active
);

button.setAttribute(
"aria-pressed",
String(active)
);

const check=button.querySelector(
".snhl-language-check"
);

if(check){

check.textContent=active?"✓":"";

}

});

saveButton.disabled=
busy||!valid(selected);

}

function renderLanguages(){

const query=normalize(
searchInput.value
);

const filtered=languages.filter(
language=>{

const searchable=normalize(
languageLabel(language)+" "+
language.language_code+" "+
(language.native_name||"")+" "+
(language.german_name||"")
);

return searchable.includes(query);

}
);

languageList.replaceChildren();

if(!filtered.length){

const empty=node(
"div",
"Keine Sprache gefunden / No language found"
);

empty.className=
"snhl-language-empty";

languageList.appendChild(empty);

return;

}

for(const language of filtered){

const code=language.language_code;

const button=node("button");

button.type="button";

button.className=
"snhl-language-option";

button.dataset.language=code;

button.dir="ltr";

button.disabled=busy;

const label=node(
"span",
languageLabel(language)
);

label.className=
"snhl-language-label";

const check=node(
"span",
""
);

check.className=
"snhl-language-check";

check.setAttribute(
"aria-hidden",
"true"
);

button.append(label,check);

button.addEventListener(
"click",
event=>{

event.preventDefault();

if(busy)return;

selected=code;

updateSelection();

setNotice("");

}
);

languageList.appendChild(button);

}

updateSelection();

}

function openSelection(required){

if(busy||dialog.open)return;

requiredSelection=Boolean(required);

saveScroll();

selected=valid(activeLanguage)
?activeLanguage
:valid(readLocal())
?readLocal()
:"";

searchInput.value="";

cancelButton.hidden=
requiredSelection;

closeButton.hidden=
requiredSelection;

dialog.classList.toggle(
"snhl-required",
requiredSelection
);

dialog.classList.toggle(
"snhl-optional",
!requiredSelection
);

setNotice("");

renderLanguages();

setBusy(false);

changeButton.setAttribute(
"aria-expanded",
"true"
);

if(requiredSelection){

dialog.showModal();

}else{

dialog.show();

restoreScroll();

}

focusWithoutScroll(dialog);

if(!requiredSelection){

restoreScroll();

}

const active=languageList.querySelector(
".snhl-selected"
);

if(active){

languageList.scrollTop=
Math.max(
0,
active.offsetTop-
languageList.offsetTop-
languageList.clientHeight/2+
active.offsetHeight/2
);

}else{

languageList.scrollTop=0;

}

}

function closeSelection(){

const wasRequired=
requiredSelection;

if(dialog.open){

dialog.close();

}

changeButton.setAttribute(
"aria-expanded",
"false"
);

requiredSelection=false;

if(!wasRequired){

focusWithoutScroll(changeButton);

restoreScroll();

}

}

async function loadLanguages(){

const {data,error}=await client.rpc(
"snhl_list_supported_languages"
);

if(error)throw error;

if(!Array.isArray(data)||!data.length){

throw new Error(
"Keine Sprachen verfügbar."
);

}

const seen=new Set();

languages=data.filter(language=>{

const code=language?.language_code;

if(
typeof code!=="string"||
!code||
seen.has(code)||
!allowedLanguages.has(code)
){

return false;

}

seen.add(code);

return true;

});

languages.sort((a,b)=>

languageLabel(a).localeCompare(
languageLabel(b),
"de",
{
sensitivity:"base"
}
)

);

if(!languages.length){

throw new Error(
"Keine gültigen Sprachen verfügbar."
);

}

renderLanguages();

}

async function getActor(){

const {data,error}=
await client.auth.getSession();

if(error)throw error;

if(!data.session){

return null;

}

const result=
await client.auth.getUser();

if(result.error){

throw result.error;

}

return result.data.user?.id||null;

}

async function saveLanguage(){

if(busy||!valid(selected))return;

const code=selected;

setBusy(true);

setNotice(
"Bitte warten / Please wait ..."
);

try{

const currentActor=
await getActor();

if(currentActor!==actor){

throw new Error(
"Sitzung geändert. Bitte Seite neu laden."
);

}

if(currentActor){

const {data,error}=
await client.rpc(
"snhl_set_my_language",
{
p_language_code:code
}
);

if(error)throw error;

if(data!==code){

throw new Error(
"Sprache konnte nicht gespeichert werden."
);

}

if(await getActor()!==currentActor){

throw new Error(
"Sitzung geändert. Bitte Seite neu laden."
);

}

}

writeLocal(code);

applyLanguage(code);

setBusy(false);

closeSelection();

}catch(error){

setNotice(
"Speichern fehlgeschlagen / Save failed. "+
"Bitte erneut versuchen."
);

console.error(
"SNHL language:",
error
);

}finally{

setBusy(false);

}

}

function installDesign(){

const style=node("style");

style.id="snhlLanguageStyle";

style.textContent=`

#snhlLanguageDialog{
box-sizing:border-box;
width:calc(100% - 28px);
max-width:480px;
max-height:85dvh;
overflow:auto;
background:#10233a;
color:#f5f9ff;
border:1px solid #40658c;
border-radius:16px;
padding:20px;
text-align:left;
box-shadow:0 15px 60px #0009;
direction:ltr;
font-family:inherit;
}

#snhlLanguageDialog:not([open]){
display:none;
}

#snhlLanguageDialog.snhl-required{
position:fixed;
inset:0;
margin:auto;
}

#snhlLanguageDialog.snhl-required::backdrop{
background:#07101d;
}

#snhlLanguageDialog.snhl-optional{
position:fixed;
top:50%;
left:50%;
right:auto;
bottom:auto;
margin:0;
transform:translate(-50%,-50%);
z-index:10000;
max-height:85dvh;
}

#snhlLanguageDialog.snhl-optional::backdrop{
background:transparent;
}

#snhlLanguageDialog img{
display:block;
width:120px;
max-width:100%;
height:auto;
margin:0 auto 15px;
}

#snhlLanguageDialog.snhl-optional img{
display:none;
}

#snhlLanguageDialog .snhl-language-heading{
display:flex;
align-items:center;
justify-content:space-between;
gap:10px;
margin-bottom:5px;
}

#snhlLanguageDialog h2{
margin:0;
font-size:22px;
font-weight:800;
line-height:1.3;
color:#f5f9ff;
}

#snhlLanguageDialog p{
margin:6px 0 16px;
color:#a2b8d1;
font-size:14px;
line-height:1.5;
}

#snhlLanguageClose{
display:flex;
align-items:center;
justify-content:center;
width:34px;
height:34px;
flex:0 0 34px;
background:#193552;
color:#f5f9ff;
border:1px solid #40658c;
border-radius:8px;
font-size:24px;
line-height:1;
cursor:pointer;
padding:0;
}

#snhlLanguageSearch{
box-sizing:border-box;
width:100%;
height:46px;
padding:12px;
margin:0 0 12px;
background:#071321;
color:#f5f9ff;
border:1px solid #40658c;
border-radius:9px;
font-size:16px;
outline:none;
direction:ltr;
text-align:left;
}

#snhlLanguageSearch:focus{
border-color:#1685ff;
box-shadow:0 0 0 2px #1685ff33;
}

#snhlLanguageSearch::placeholder{
color:#a2b8d1;
}

#snhlLanguageList{
position:relative;
display:flex;
flex-direction:column;
gap:6px;
max-height:300px;
max-height:min(300px,38dvh);
overflow-y:auto;
overscroll-behavior:contain;
-webkit-overflow-scrolling:touch;
padding:2px 4px 2px 0;
margin:0 0 14px;
scrollbar-width:thin;
scrollbar-color:#40658c #10233a;
}

#snhlLanguageList .snhl-language-option{
box-sizing:border-box;
display:flex;
align-items:center;
justify-content:space-between;
flex-shrink:0;
gap:10px;
width:100%;
min-height:48px;
padding:12px;
margin:0;
background:#193552;
border:1px solid #294767;
border-radius:8px;
color:#f5f9ff;
font-size:15px;
font-weight:600;
line-height:1.4;
text-align:left;
cursor:pointer;
white-space:normal;
direction:ltr;
}

#snhlLanguageList .snhl-language-option.snhl-selected{
background:#086fe0;
border-color:#419aff;
color:#fff;
}

#snhlLanguageList .snhl-language-option:focus-visible{
outline:2px solid #80bfff;
outline-offset:1px;
}

#snhlLanguageList .snhl-language-label{
flex:1;
min-width:0;
overflow-wrap:anywhere;
unicode-bidi:isolate;
}

#snhlLanguageList .snhl-language-check{
width:20px;
flex:0 0 20px;
text-align:center;
font-size:18px;
font-weight:bold;
}

#snhlLanguageList .snhl-language-empty{
padding:20px 10px;
color:#a2b8d1;
font-size:14px;
text-align:center;
}

#snhlLanguageSave,
#snhlLanguageCancel,
#snhlLanguageReload{
box-sizing:border-box;
width:100%;
min-height:46px;
padding:12px;
margin-top:8px;
border-radius:8px;
border:1px solid #419aff;
background:#086fe0;
color:#fff;
font-weight:bold;
font-size:16px;
cursor:pointer;
}

#snhlLanguageCancel{
background:#193552;
border-color:#40658c;
}

#snhlLanguageDialog button:disabled{
opacity:.45;
cursor:not-allowed;
}

#snhlLanguageDialog button[hidden]{
display:none!important;
}

#snhlLanguageNotice{
margin-top:10px;
color:#ffb7b7;
font-size:14px;
line-height:1.5;
overflow-wrap:anywhere;
}

#snhlLanguageNotice:empty{
display:none;
}

#snhlLanguageChange{
background:#142b47;
border:1px solid #40658c;
border-radius:7px;
color:#fff;
padding:11px 15px;
font-weight:bold;
cursor:pointer;
max-width:100%;
white-space:normal;
overflow-wrap:anywhere;
direction:ltr;
unicode-bidi:isolate;
text-align:center;
}

#snhlLanguageChange:disabled{
opacity:.65;
cursor:not-allowed;
}

header .actions{
flex-wrap:wrap;
max-width:100%;
}

@media(max-height:500px){

#snhlLanguageDialog{
padding:14px;
max-height:90dvh;
}

#snhlLanguageList{
max-height:30dvh;
}

#snhlLanguageDialog img{
width:75px;
}

}

`;

document.head.appendChild(style);

dialog=node("dialog");

dialog.id="snhlLanguageDialog";
dialog.dir="ltr";
dialog.tabIndex=-1;

dialog.setAttribute(
"aria-labelledby",
"snhlLanguageTitle"
);

dialog.setAttribute(
"data-no-translate",
""
);

const logo=node("img");

logo.src=
"Photoroom_20261020_001711.png";

logo.alt="Swiss NHL League";

const headingRow=node("div");

headingRow.className=
"snhl-language-heading";

const heading=node(
"h2",
"Sprache auswählen"
);

heading.id=
"snhlLanguageTitle";

closeButton=node(
"button",
"×"
);

closeButton.id=
"snhlLanguageClose";

closeButton.type="button";

closeButton.setAttribute(
"aria-label",
"Schliessen / Close"
);

headingRow.append(
heading,
closeButton
);

const subtitle=node(
"p",
"Select your language"
);

searchInput=node("input");

searchInput.id=
"snhlLanguageSearch";

searchInput.type="search";

searchInput.placeholder=
"Sprache suchen / Search";

searchInput.autocomplete="off";

searchInput.spellcheck=false;

searchInput.setAttribute(
"aria-label",
"Sprache suchen / Search language"
);

languageList=node("div");

languageList.id=
"snhlLanguageList";

languageList.setAttribute(
"role",
"group"
);

languageList.setAttribute(
"aria-label",
"Verfügbare Sprachen / Available languages"
);

saveButton=node(
"button",
"Weiter / Continue"
);

saveButton.id=
"snhlLanguageSave";

saveButton.type="button";
saveButton.disabled=true;

cancelButton=node(
"button",
"Abbrechen / Cancel"
);

cancelButton.id=
"snhlLanguageCancel";

cancelButton.type="button";

notice=node("div");

notice.id=
"snhlLanguageNotice";

notice.setAttribute(
"role",
"status"
);

notice.setAttribute(
"aria-live",
"polite"
);

dialog.append(
logo,
headingRow,
subtitle,
searchInput,
languageList,
saveButton,
cancelButton,
notice
);

document.body.appendChild(dialog);

changeButton=node(
"button",
"🌎 Sprache / Language"
);

changeButton.id=
"snhlLanguageChange";

changeButton.type="button";
changeButton.disabled=true;
changeButton.dir="ltr";

changeButton.setAttribute(
"data-no-translate",
""
);

changeButton.setAttribute(
"aria-controls",
"snhlLanguageDialog"
);

changeButton.setAttribute(
"aria-expanded",
"false"
);

const actions=
document.querySelector(
"header .actions"
);

if(actions){

actions.appendChild(changeButton);

}else{

const header=
document.querySelector("header");

if(header){

header.appendChild(changeButton);

}else{

document.body.prepend(changeButton);

}

}

searchInput.addEventListener(
"input",
()=>{

if(busy)return;

renderLanguages();

languageList.scrollTop=0;

}
);

saveButton.onclick=event=>{

event.preventDefault();

saveLanguage();

};

function cancelSelection(event){

event.preventDefault();

if(!busy&&!requiredSelection){

closeSelection();

}

}

cancelButton.onclick=
cancelSelection;

closeButton.onclick=
cancelSelection;

changeButton.onclick=event=>{

event.preventDefault();

event.stopPropagation();

if(busy)return;

if(dialog.open){

if(!requiredSelection){

closeSelection();

}

}else{

openSelection(false);

}

};

dialog.addEventListener(
"cancel",
event=>{

event.preventDefault();

if(!busy&&!requiredSelection){

closeSelection();

}

}
);

document.addEventListener(
"keydown",
event=>{

if(
event.key==="Escape"&&
dialog.open&&
!requiredSelection&&
!busy
){

event.preventDefault();

closeSelection();

}

}
);

document.addEventListener(
"click",
event=>{

if(
!dialog.open||
requiredSelection||
busy
){

return;

}

if(
dialog.contains(event.target)||
changeButton.contains(event.target)
){

return;

}

closeSelection();

},
true
);

}

function runLanguageTest(){

const results=languages.map(language=>{

const code=language.language_code;

const label=languageLabel(language);

const passed=
typeof label==="string"&&
label.length>0&&
Boolean(
germanNames[code]||
language.german_name
)&&
!label.includes("🌎")&&
!label.includes("🌐");

return {
language:code,
label,
result:passed?"PASS":"FAIL"
};

});

const pass=results.filter(
item=>item.result==="PASS"
).length;

const fail=results.length-pass;

window.SNHL_LANGUAGE_LABEL_TEST={

version:"20ZF.16E",

languages:results.length,

pass,

fail,

percent:results.length
?Math.round(
pass/results.length*100
)
:0,

customLanguageList:true,

searchEnabled:true,

nativeSelectRemoved:
!dialog.querySelector("select"),

optionalDialogMode:"non-modal",

scrollRestorationEnabled:true,

results

};

console.table(results);

console.log(
"SNHL Language Test:",
window.SNHL_LANGUAGE_LABEL_TEST
);

}

async function initialize(){

if(initialized)return;

initialized=true;

installDesign();

try{

if(!window.supabase){

throw new Error(
"Supabase nicht geladen."
);

}

client=window.supabase.createClient(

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

runLanguageTest();

actor=await getActor();

let code=readLocal();

if(actor){

const {data,error}=
await client.rpc(
"snhl_get_my_language"
);

if(error)throw error;

if(await getActor()!==actor){

throw new Error(
"Sitzung geändert."
);

}

if(valid(data)){

code=data;

writeLocal(code);

}else{

code="";

}

}

changeButton.disabled=false;

if(valid(code)){

applyLanguage(code);

}else{

openSelection(true);

}

}catch(error){

requiredSelection=true;

cancelButton.hidden=true;
closeButton.hidden=true;

dialog.classList.remove(
"snhl-optional"
);

dialog.classList.add(
"snhl-required"
);

if(!dialog.open){

dialog.showModal();

}

setBusy(true);

setNotice(
"Sprachauswahl konnte nicht geladen werden. "+
"Please reload the page."
);

const retry=node(
"button",
"Neu laden / Reload"
);

retry.id=
"snhlLanguageReload";

retry.type="button";

retry.onclick=()=>{

window.location.reload();

};

dialog.appendChild(retry);

console.error(
"SNHL language:",
error
);

}

}

if(document.readyState==="loading"){

document.addEventListener(
"DOMContentLoaded",
initialize,
{once:true}
);

}else{

initialize();

}

})();
