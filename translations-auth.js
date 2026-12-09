/* SWISS NHL LEAGUE - 20ZF.18B */
(()=>{
"use strict";

const keys=[
"Mein Konto",
"Du bist angemeldet als:",
"Abmelden",
"Vorname *",
"Nachname *",
"E-Mail-Adresse *",
"Passwort *",
"Trikotnummer *",
"Spielerposition *",
"Position auswählen",
"Torhüter",
"Verteidiger",
"Stürmer",
"Gaming-Plattform *",
"PSN-Online-ID *",
"Xbox-Gamertag *",
"Deine PSN-ID",
"Dein Xbox-Gamertag",
"1 bis 99",
"Die Spielerkennung deiner gewählten Plattform ist Pflicht. Die andere Plattform musst du nicht angeben.",
"Einloggen",
"Konto erstellen",
"Passwort vergessen?",
"Sitzung konnte nicht geprüft werden.",
"Bitte zuerst deine E-Mail-Adresse eingeben.",
"Wiederherstellungs-E-Mail wird angefordert ...",
"Falls ein Konto existiert, erhältst du eine E-Mail. Bitte auch Spam prüfen.",
"Passwort-Zurücksetzen konnte nicht gestartet werden.",
"Bitte warten ...",
"Bitte alle Pflichtfelder ausfüllen.",
"Bitte eine gültige Plattform auswählen.",
"Bitte eine gültige Position auswählen.",
"Trikotnummer muss zwischen 1 und 99 liegen.",
"Registrierung eingereicht. Bitte bestätige deine E-Mail-Adresse.",
"Keine gültige Sitzung erhalten.",
"Erfolgreich eingeloggt!",
"Ein Fehler ist aufgetreten.",
"Erfolgreich abgemeldet.",
"Abmeldung fehlgeschlagen. Bitte erneut versuchen.",
"Ungültige Anmeldedaten.",
"Bitte bestätige deine E-Mail-Adresse.",
"Dieses Konto ist bereits registriert.",
"Zu viele Anfragen. Bitte später erneut versuchen.",
"Das Passwort muss mindestens 12 Zeichen enthalten."
];

const packs={

de:keys.join("|"),

en:`My account|You are signed in as:|Sign out|First name *|Last name *|Email address *|Password *|Jersey number *|Player position *|Select position|Goaltender|Defender|Forward|Gaming platform *|PSN Online ID *|Xbox Gamertag *|Your PSN ID|Your Xbox Gamertag|1 to 99|The player ID for your selected platform is required. You do not need to specify the other platform.|Sign in|Create account|Forgot password?|Could not verify your session.|Please enter your email address first.|Requesting recovery email ...|If an account exists, you will receive an email. Please also check your spam folder.|Could not initiate password reset.|Please wait ...|Please complete all required fields.|Please select a valid platform.|Please select a valid position.|Jersey number must be between 1 and 99.|Registration submitted. Please confirm your email address.|No valid session received.|Successfully signed in!|An error occurred.|Successfully signed out.|Sign-out failed. Please try again.|Invalid login credentials.|Please confirm your email address.|This account is already registered.|Too many requests. Please try again later.|The password must contain at least 12 characters.`,

fr:`Mon compte|Vous êtes connecté en tant que :|Se déconnecter|Prénom *|Nom *|Adresse e-mail *|Mot de passe *|Numéro de maillot *|Position du joueur *|Choisir une position|Gardien|Défenseur|Attaquant|Plateforme de jeu *|ID en ligne PSN *|Gamertag Xbox *|Votre ID PSN|Votre Gamertag Xbox|1 à 99|L'identifiant de joueur de votre plateforme est obligatoire. Vous ne devez pas indiquer l'autre plateforme.|Se connecter|Créer un compte|Mot de passe oublié ?|Impossible de vérifier votre session.|Veuillez d'abord saisir votre adresse e-mail.|Demande de l'e-mail de récupération ...|Si un compte existe, vous recevrez un e-mail. Vérifiez également vos courriers indésirables.|Impossible de lancer la réinitialisation du mot de passe.|Veuillez patienter ...|Veuillez remplir tous les champs obligatoires.|Veuillez choisir une plateforme valide.|Veuillez choisir une position valide.|Le numéro de maillot doit être compris entre 1 et 99.|Inscription envoyée. Veuillez confirmer votre adresse e-mail.|Aucune session valide reçue.|Connexion réussie !|Une erreur est survenue.|Déconnexion réussie.|Échec de la déconnexion. Veuillez réessayer.|Identifiants de connexion invalides.|Veuillez confirmer votre adresse e-mail.|Ce compte est déjà enregistré.|Trop de demandes. Veuillez réessayer plus tard.|Le mot de passe doit contenir au moins 12 caractères.`,

it:`Il mio account|Hai effettuato l'accesso come:|Esci|Nome *|Cognome *|Indirizzo e-mail *|Password *|Numero di maglia *|Posizione del giocatore *|Seleziona posizione|Portiere|Difensore|Attaccante|Piattaforma di gioco *|ID online PSN *|Gamertag Xbox *|Il tuo ID PSN|Il tuo Gamertag Xbox|Da 1 a 99|L'identificativo del giocatore della piattaforma selezionata è obbligatorio. Non è necessario indicare l'altra piattaforma.|Accedi|Crea account|Password dimenticata?|Impossibile verificare la sessione.|Inserisci prima il tuo indirizzo e-mail.|Richiesta e-mail di recupero ...|Se esiste un account, riceverai un'e-mail. Controlla anche la cartella spam.|Impossibile avviare il ripristino della password.|Attendi ...|Compila tutti i campi obbligatori.|Seleziona una piattaforma valida.|Seleziona una posizione valida.|Il numero di maglia deve essere compreso tra 1 e 99.|Registrazione inviata. Conferma il tuo indirizzo e-mail.|Nessuna sessione valida ricevuta.|Accesso riuscito!|Si è verificato un errore.|Disconnessione riuscita.|Disconnessione non riuscita. Riprova.|Credenziali di accesso non valide.|Conferma il tuo indirizzo e-mail.|Questo account è già registrato.|Troppe richieste. Riprova più tardi.|La password deve contenere almeno 12 caratteri.`

};

const dictionaries=Object.create(null);
const results=[];

const normalize=value=>
String(value??"").replace(/\s+/g," ").trim();

const has=(object,key)=>
Object.prototype.hasOwnProperty.call(object,key);

for(const [code,pack] of Object.entries(packs)){

const values=pack.split("|").map(value=>value.trim());

if(
values.length!==keys.length||
!values.every(Boolean)
){
results.push({
language:code,
result:"FAIL",
expected:keys.length,
actual:values.length
});
continue;
}

const dictionary=Object.create(null);

keys.forEach((key,index)=>{
dictionary[normalize(key)]=values[index];
});

dictionaries[code]=Object.freeze(dictionary);

results.push({
language:code,
result:"PASS",
entries:values.length
});

}

function getLanguage(){

const code=document.documentElement.lang||"de";

return has(dictionaries,code)?code:"de";

}

function translate(value,code=getLanguage()){

const original=String(value??"");
const key=normalize(original);

const dictionary=
dictionaries[code]||dictionaries.de;

if(dictionary&&has(dictionary,key)){
return dictionary[key];
}

if(
window.SNHL_TRANSLATIONS&&
window.SNHL_TRANSLATIONS[code]&&
has(window.SNHL_TRANSLATIONS[code],key)
){
return window.SNHL_TRANSLATIONS[code][key];
}

return original;

}

function translateError(error){

const code=String(error?.code||"");
const message=String(error?.message||"");

const known={
invalid_credentials:"Ungültige Anmeldedaten.",
email_not_confirmed:"Bitte bestätige deine E-Mail-Adresse.",
user_already_exists:"Dieses Konto ist bereits registriert.",
email_exists:"Dieses Konto ist bereits registriert.",
over_request_rate_limit:"Zu viele Anfragen. Bitte später erneut versuchen.",
over_email_send_rate_limit:"Zu viele Anfragen. Bitte später erneut versuchen."
};

if(has(known,code)){
return translate(known[code]);
}

if(has(dictionaries.de,message)){
return translate(message);
}

if(message==="Invalid login credentials"){
return translate("Ungültige Anmeldedaten.");
}

if(message==="Email not confirmed"){
return translate("Bitte bestätige deine E-Mail-Adresse.");
}

return translate("Ein Fehler ist aufgetreten.");

}

const pass=results.filter(
result=>result.result==="PASS"
).length;

const fail=results.length-pass;

window.SNHL_AUTH_TRANSLATION_TEST=Object.freeze({
version:"20ZF.18B",
expectedLanguages:Object.keys(packs).length,
languages:pass,
translationsPerLanguage:keys.length,
translations:pass*keys.length,
pass,
fail,
percent:Math.round(
100*pass/Object.keys(packs).length
),
completeWebsiteTranslation:false,
results
});

window.SNHL_AUTH_I18N=Object.freeze({
translate,
translateError,
getLanguage,
getStatus:()=>({
version:"20ZF.18B",
selectedLanguage:getLanguage(),
installedLanguages:Object.keys(dictionaries),
translationsPerLanguage:keys.length,
completeWebsiteTranslation:false
})
});

function connect(){

if(window.SNHL_I18N){

for(const [code,dictionary] of Object.entries(dictionaries)){

if(code!=="de"){
window.SNHL_I18N.registerLanguage(
code,
dictionary
);
}

}

window.dispatchEvent(
new Event("snhl:translations-updated")
);

}

console.table(results);
console.log(window.SNHL_AUTH_TRANSLATION_TEST);

}

if(document.readyState==="loading"){

document.addEventListener(
"DOMContentLoaded",
connect,
{once:true}
);

}else{

connect();

}

})();
