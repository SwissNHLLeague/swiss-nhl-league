/* SWISS NHL LEAGUE - 20ZF.16C */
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
rm:"Rätoromanisch",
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
hr:"Kroatisch",
sr:"Serbisch",
bs:"Bosnisch",
sq:"Albanisch",
ro:"Rumänisch",
bg:"Bulgarisch",
el:"Griechisch",
tr:"Türkisch",
ar:"Arabisch",
ja:"Japanisch",
ko:"Koreanisch",
"zh-Hans":"Chinesisch vereinfacht",
"zh-Hant":"Chinesisch traditionell",
is:"Isländisch"
};

let client;
let languages=[];
let selected="";
let activeLanguage="";
let busy=false;
let actor=null;
let requiredSelection=false;
let dialog;
let select;
let saveButton;
let notice;
let cancelButton;
let changeButton;
let savedScrollX=0;
let savedScrollY=0;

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

function readLocal(){
try{
return localStorage.getItem(STORAGE_KEY)||"";
}catch(error){
return "";
}
}

function writeLocal(code){
localStorage.setItem(STORAGE_KEY,code);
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

function setBusy(value){

busy=value;

select.disabled=value;

saveButton.disabled=
value||!valid(selected);

cancelButton.disabled=value;

changeButton.disabled=value;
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

const previous=
root.style.scrollBehavior;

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

function applyLanguage(code){

activeLanguage=code;

document.documentElement.lang=code;

document.documentElement.dir=
["ar","he","fa","ur","ps","dv","yi"]
.includes(code)
?"rtl":"ltr";

const language=languages.find(
item=>item.language_code===code
);

changeButton.textContent=
"🌎 "+languageLabel(language);

changeButton.dir="ltr";

window.dispatchEvent(
new CustomEvent("snhl:language-changed",{
detail:{language:code}
})
);
}

function openSelection(required){

if(busy||dialog.open){
return;
}

requiredSelection=Boolean(required);

saveScroll();

selected=valid(activeLanguage)
?activeLanguage
:valid(readLocal())
?readLocal()
:"";

select.value=selected;

cancelButton.hidden=requiredSelection;

dialog.classList.toggle(
"snhl-required",
requiredSelection
);

dialog.classList.toggle(
"snhl-optional",
!requiredSelection
);

setNotice("");

setBusy(false);

changeButton.setAttribute(
"aria-expanded","true"
);

if(requiredSelection){

dialog.showModal();

}else{

dialog.show();

restoreScroll();

}

focusWithoutScroll(select);

if(!requiredSelection){
restoreScroll();
}

}

function closeSelection(){

const wasRequired=requiredSelection;

if(dialog.open){
dialog.close();
}

changeButton.setAttribute(
"aria-expanded","false"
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

languages=data;

select.replaceChildren();

const placeholder=node(
"option",
"Sprache auswählen / Select language"
);

placeholder.value="";
placeholder.disabled=true;
placeholder.selected=true;

select.appendChild(placeholder);

for(const language of languages){

const option=node(
"option",
languageLabel(language)
);

option.value=language.language_code;
option.dir="ltr";

select.appendChild(option);
}
}

async function getActor(){

const {data,error}=
await client.auth.getSession();

if(error)throw error;

if(!data.session){
return null;
}

const result=await client.auth.getUser();

if(result.error){
throw result.error;
}

return result.data.user?.id||null;
}

async function saveLanguage(){

if(busy||!valid(selected)){
return;
}

const code=selected;

setBusy(true);

setNotice(
"Bitte warten / Please wait ..."
);

try{

const currentActor=await getActor();

if(currentActor!==actor){
throw new Error(
"Sitzung geändert. Bitte Seite neu laden."
);
}

if(currentActor){

const {data,error}=await client.rpc(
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
width:calc(100% - 32px);
max-width:480px;
max-height:85dvh;
overflow:auto;
background:#10233a;
color:#f5f9ff;
border:1px solid #40658c;
border-radius:16px;
padding:24px;
text-align:center;
box-shadow:0 15px 60px #0009;
direction:ltr;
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
width:calc(100% - 32px);
max-width:420px;
max-height:80dvh;
padding:20px;
}

#snhlLanguageDialog.snhl-optional::backdrop{
background:transparent;
}

#snhlLanguageDialog img{
width:150px;
max-width:100%;
height:auto;
margin-bottom:18px;
}

#snhlLanguageDialog.snhl-optional img{
display:none;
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
max-width:100%;
padding:15px;
margin:15px 0;
background:#071321;
color:white;
border:1px solid #47719b;
border-radius:8px;
font-size:16px;
direction:ltr;
text-align:left;
}

#snhlLanguageDialog option{
direction:ltr;
text-align:left;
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

`;

document.head.appendChild(style);

dialog=node("dialog");

dialog.id="snhlLanguageDialog";
dialog.dir="ltr";

dialog.setAttribute(
"aria-labelledby",
"snhlLanguageTitle"
);

const logo=node("img");

logo.src=
"Photoroom_20261020_001711.png";

logo.alt="Swiss NHL League";

const heading=node(
"h2",
"Sprache auswählen"
);

heading.id="snhlLanguageTitle";

const subtitle=node(
"p",
"Select your language"
);

select=node("select");

select.dir="ltr";

select.setAttribute(
"aria-label",
"Sprache / Language"
);

saveButton=node(
"button",
"Weiter / Continue"
);

saveButton.type="button";
saveButton.disabled=true;

cancelButton=node(
"button",
"Abbrechen / Cancel"
);

cancelButton.id="snhlLanguageCancel";
cancelButton.type="button";

notice=node("div");

notice.id="snhlLanguageNotice";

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
heading,
subtitle,
select,
saveButton,
cancelButton,
notice
);

document.body.appendChild(dialog);

changeButton=node(
"button",
"🌎 Sprache / Language"
);

changeButton.id="snhlLanguageChange";
changeButton.type="button";
changeButton.disabled=true;
changeButton.dir="ltr";

changeButton.setAttribute(
"aria-controls",
"snhlLanguageDialog"
);

changeButton.setAttribute(
"aria-expanded",
"false"
);

const actions=
document.querySelector("header .actions");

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

select.addEventListener(
"change",
()=>{

selected=select.value;

saveButton.disabled=
busy||!valid(selected);

}
);

saveButton.onclick=event=>{

event.preventDefault();

saveLanguage();

};

cancelButton.onclick=event=>{

event.preventDefault();

if(!busy&&!requiredSelection){
closeSelection();
}

};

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

version:"20ZF.16C",

languages:results.length,

pass,

fail,

percent:results.length
?Math.round(pass/results.length*100)
:0,

optionalDialogMode:"non-modal",

scrollRestorationEnabled:true,

results

};

console.table(results);

console.log(
"SNHL Language Labels:",
window.SNHL_LANGUAGE_LABEL_TEST
);
}

async function initialize(){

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

const {data,error}=await client.rpc(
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
