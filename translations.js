/* SWISS NHL LEAGUE
   Schritt 20ZF.11A
   Website-Uebersetzung Deutsch / Englisch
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

    "Ligen entdecken": "Explore leagues",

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

    "Clublogo": "Club logo",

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
    "GEPLANT": "SCHEDULED"
  };

  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();

  let currentLanguage = "de";
  let observer;
  let scheduled = false;

  function normalize(text){
    return text.replace(/\s+/g," ").trim();
  }

  function translate(text){

    if(currentLanguage !== "en"){
      return text;
    }

    const key = normalize(text);

    if(Object.prototype.hasOwnProperty.call(
      dictionary,key
    )){
      return dictionary[key];
    }

    const players = key.match(
      /^(\d+) aktive Spieler$/
    );

    if(players){
      return players[1] + " active players";
    }

    return text;
  }

  function excluded(element){

    return !element || Boolean(
      element.closest(
        "script,style,textarea,input," +
        "[contenteditable]," +
        "#snhlLanguageDialog," +
        "#snhlLanguageChange"
      )
    );
  }

  function translatePage(){

    if(observer){
      observer.disconnect();
    }

    try{

      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
      );

      let textNode;

      while(textNode = walker.nextNode()){

        if(excluded(textNode.parentElement)){
          continue;
        }

        if(!textNode.nodeValue.trim()){
          continue;
        }

        const previous = originals.get(textNode);

        const original =
          previous &&
          textNode.nodeValue === previous.rendered
            ? previous.original
            : textNode.nodeValue;

        const rendered = translate(original);

        originals.set(textNode,{
          original,
          rendered
        });

        if(textNode.nodeValue !== rendered){
          textNode.nodeValue = rendered;
        }
      }

      document.querySelectorAll(
        "[aria-label],[alt],[title]"
      ).forEach(element=>{

        if(excluded(element)){
          return;
        }

        let saved = attributeOriginals.get(element);

        if(!saved){
          saved = {};
          attributeOriginals.set(element,saved);
        }

        for(const attribute of [
          "aria-label","alt","title"
        ]){

          if(!element.hasAttribute(attribute)){
            continue;
          }

          const value = element.getAttribute(
            attribute
          );

          const previous = saved[attribute];

          const original =
            previous && value === previous.rendered
              ? previous.original
              : value;

          const rendered = translate(original);

          saved[attribute] = {
            original,
            rendered
          };

          if(value !== rendered){
            element.setAttribute(
              attribute,rendered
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

    if(scheduled)return;

    scheduled = true;

    queueMicrotask(()=>{

      scheduled = false;
      translatePage();

    });
  }

  function setLanguage(code){

    currentLanguage = code === "en"
      ? "en"
      : "de";

    translatePage();
  }

  function initialize(){

    observer = new MutationObserver(
      scheduleTranslation
    );

    window.addEventListener(
      "snhl:language-changed",
      event=>{

        setLanguage(
          event.detail?.language || "de"
        );

      }
    );

    setLanguage(
      document.documentElement.lang || "de"
    );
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
