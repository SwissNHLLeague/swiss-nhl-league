
/* SWISS NHL LEAGUE - 20ZF.15 */
(()=>{
"use strict";

const keys=[
"Login","Registrieren","Home","Live Center",
"Ligen","Spielplan","Tabellen","Clubs",
"Statistiken","News","Über uns",
"Ligen entdecken","Alle Spiele ansehen",
"Unsere Ligen","Einzelwettbewerb",
"Dreier-Teams","Club-Wettbewerb",
"Liga auswählen","Spieler","Punkte",
"Spielerstatistiken","Clubübersicht",
"Zurück zur Startseite","Heim","Gast","GEPLANT",
"Aktuell keine Spielstände verfügbar.",
"Noch kein offizieller Spielplan verfügbar.",
"Noch keine Tabelle verfügbar.",
"Noch keine Spielerstatistiken verfügbar.",
"Noch keine Clubs veröffentlicht.",
"Noch keine offiziellen News.",
"Live-Streams & Replays",
"Über die Swiss NHL League",
"Alle offiziellen Liga-Streams und verfügbaren Match-Replays.",
"Die E-Sport-Liga für NHL 27. Spiele in 1vs1, 3vs3 und 6vs6. Verfolge Ergebnisse, Clubs, Spielpläne und offizielle Twitch-Übertragungen.",
"Die Swiss NHL League wurde 2022 gegründet und organisiert Online-Eishockeywettbewerbe in NHL 27 mit 1vs1, 3vs3 und 6vs6.",
"Aktuell keine offiziellen Twitch-Streams oder Replays verfügbar.",
"Club","Sp.","Pts.","{count} aktive Spieler",
"Spielstände werden geladen",
"Land nicht angegeben","Clublogo",
"Unbenannter Club","Offiziell bestätigt",
"Angemeldet","Kein Twitch-Kanal hinterlegt.",
"Gross ansehen",
"Der offizielle Spielplan wird hier angezeigt.",
"Offizielle Liga-News werden hier veröffentlicht.",
"Twitch benötigt eine veröffentlichte Website."
];

const packs={

de:keys.join("|"),

en:`Login|Register|Home|Live Center|Leagues|Schedule|Standings|Clubs|Statistics|News|About us|Explore leagues|View all games|Our leagues|Individual competition|Three-player teams|Club competition|Select league|Player|Points|Player statistics|Club overview|Back to homepage|Home|Away|SCHEDULED|No scores available.|No official schedule available.|No standings available.|No player statistics available.|No clubs published yet.|No official news.|Live streams & replays|About the Swiss NHL League|All official league streams and available match replays.|The esports league for NHL 27. Play 1vs1, 3vs3 and 6vs6. Follow results, clubs, schedules and official Twitch broadcasts.|Founded in 2022, the Swiss NHL League organizes online ice hockey competitions in NHL 27 with 1vs1, 3vs3 and 6vs6.|No official Twitch streams or replays available.|Club|GP|Pts.|{count} active players|Loading scores|Country not specified|Club logo|Unnamed club|Officially confirmed|Registered|No Twitch channel configured.|View larger|The official schedule will be displayed here.|Official league news will be published here.|Twitch requires a published website.`,

fr:`Connexion|S’inscrire|Accueil|Centre en direct|Ligues|Calendrier|Classements|Clubs|Statistiques|Actualités|À propos|Découvrir les ligues|Voir tous les matchs|Nos ligues|Compétition individuelle|Équipes de trois joueurs|Compétition de clubs|Choisir une ligue|Joueur|Points|Statistiques des joueurs|Liste des clubs|Retour à l’accueil|Domicile|Extérieur|PLANIFIÉ|Aucun score disponible.|Aucun calendrier officiel disponible.|Aucun classement disponible.|Aucune statistique de joueur disponible.|Aucun club publié.|Aucune actualité officielle.|Directs et rediffusions|À propos de la Swiss NHL League|Toutes les diffusions officielles de la ligue et les rediffusions disponibles.|La ligue esport de NHL 27. Jouez en 1vs1, 3vs3 et 6vs6. Suivez les résultats, les clubs, les calendriers et les diffusions officielles sur Twitch.|Fondée en 2022, la Swiss NHL League organise des compétitions de hockey sur glace en ligne dans NHL 27 en 1vs1, 3vs3 et 6vs6.|Aucune diffusion officielle Twitch ni rediffusion disponible.|Club|MJ|Pts|{count} joueurs actifs|Chargement des scores|Pays non indiqué|Logo du club|Club sans nom|Officiellement confirmé|Inscrit|Aucune chaîne Twitch configurée.|Afficher en grand|Le calendrier officiel sera affiché ici.|Les actualités officielles seront publiées ici.|Twitch nécessite un site web publié.`,

it:`Accedi|Registrati|Home|Centro live|Leghe|Calendario|Classifiche|Club|Statistiche|Notizie|Chi siamo|Scopri le leghe|Guarda tutte le partite|Le nostre leghe|Competizione individuale|Squadre di tre giocatori|Competizione tra club|Seleziona la lega|Giocatore|Punti|Statistiche dei giocatori|Elenco dei club|Torna alla pagina iniziale|Casa|Ospite|PROGRAMMATO|Nessun risultato disponibile.|Nessun calendario ufficiale disponibile.|Nessuna classifica disponibile.|Nessuna statistica disponibile.|Nessun club pubblicato.|Nessuna notizia ufficiale.|Dirette e replay|Informazioni sulla Swiss NHL League|Tutte le dirette ufficiali della lega e i replay disponibili.|La lega esport di NHL 27. Gioca in 1vs1, 3vs3 e 6vs6. Segui risultati, club, calendari e trasmissioni ufficiali su Twitch.|Fondata nel 2022, la Swiss NHL League organizza competizioni online di hockey su ghiaccio in NHL 27 nelle modalità 1vs1, 3vs3 e 6vs6.|Nessuna diretta ufficiale Twitch o replay disponibile.|Club|PG|Pt.|{count} giocatori attivi|Caricamento dei risultati|Paese non specificato|Logo del club|Club senza nome|Confermato ufficialmente|Registrato|Nessun canale Twitch configurato.|Visualizza in grande|Il calendario ufficiale sarà visualizzato qui.|Le notizie ufficiali saranno pubblicate qui.|Twitch richiede un sito web pubblicato.`,

rm:`S'annunziar|Sa registrar|Pagina iniziala|Center live|Ligas|Plan da gieus|Tabellas|Clubs|Statisticas|Novitads|Davart nus|Scuvrir las ligas|Guardar tut ils gieus|Nossas ligas|Concurrenza individuala|Equipas da trais giugaders|Concurrenza da clubs|Tscherner ina liga|Giugader|Puncts|Statisticas dals giugaders|Survista dals clubs|Enavos a la pagina iniziala|Da chasa|Hosp|PLANISÀ|Nagins resultats disponibels.|Nagin plan da gieus uffizial disponibel.|Naginas tabellas disponiblas.|Naginas statisticas disponiblas.|Nagins clubs publitgads.|Naginas novitads uffizialas.|Transmissiuns live e repetiziuns|Davart la Swiss NHL League|Tut las transmissiuns uffizialas da la liga e las repetiziuns disponiblas.|La liga dad e-sport per NHL 27. Gioga en 1vs1, 3vs3 e 6vs6. Suonda ils resultats, ils clubs, ils plans da gieus e las transmissiuns uffizialas sin Twitch.|La Swiss NHL League è vegnida fundada il 2022 ed organisescha concurrenzas da hockey sin glatsch online en NHL 27 cun 1vs1, 3vs3 e 6vs6.|Naginas transmissiuns uffizialas sin Twitch u repetiziuns disponiblas.|Club|G|Pts|{count} giugaders activs|Chargiar ils resultats|Pajais betg inditgà|Logo dal club|Club senza num|Confirmà uffizialmain|Registrà|Nagin chanal Twitch configurà.|Mussar en format grond|Il plan da gieus uffizial vegn mussà qua.|Las novitads uffizialas vegnan publitgadas qua.|Twitch dovra ina website publitgada.`,

es:`Iniciar sesión|Registrarse|Inicio|Centro en directo|Ligas|Calendario|Clasificaciones|Clubes|Estadísticas|Noticias|Sobre nosotros|Explorar las ligas|Ver todos los partidos|Nuestras ligas|Competición individual|Equipos de tres jugadores|Competición de clubes|Seleccionar liga|Jugador|Puntos|Estadísticas de jugadores|Lista de clubes|Volver al inicio|Local|Visitante|PROGRAMADO|No hay resultados disponibles.|No hay calendario oficial disponible.|No hay clasificaciones disponibles.|No hay estadísticas de jugadores.|No hay clubes publicados.|No hay noticias oficiales.|Directos y repeticiones|Sobre la Swiss NHL League|Todas las retransmisiones oficiales de la liga y las repeticiones disponibles.|La liga de esports de NHL 27. Juega en 1vs1, 3vs3 y 6vs6. Sigue los resultados, clubes, calendarios y retransmisiones oficiales de Twitch.|Fundada en 2022, la Swiss NHL League organiza competiciones de hockey sobre hielo en línea en NHL 27 en 1vs1, 3vs3 y 6vs6.|No hay retransmisiones oficiales de Twitch ni repeticiones disponibles.|Club|PJ|Pts.|{count} jugadores activos|Cargando resultados|País no especificado|Logotipo del club|Club sin nombre|Confirmado oficialmente|Inscrito|No hay canal de Twitch configurado.|Ver en grande|El calendario oficial se mostrará aquí.|Las noticias oficiales se publicarán aquí.|Twitch requiere un sitio web publicado.`,

pt:`Entrar|Registar|Início|Centro ao vivo|Ligas|Calendário|Classificações|Clubes|Estatísticas|Notícias|Sobre nós|Explorar ligas|Ver todos os jogos|As nossas ligas|Competição individual|Equipas de três jogadores|Competição de clubes|Selecionar liga|Jogador|Pontos|Estatísticas dos jogadores|Lista de clubes|Voltar à página inicial|Casa|Visitante|AGENDADO|Sem resultados disponíveis.|Sem calendário oficial disponível.|Sem classificações disponíveis.|Sem estatísticas de jogadores.|Sem clubes publicados.|Sem notícias oficiais.|Transmissões e repetições|Sobre a Swiss NHL League|Todas as transmissões oficiais da liga e repetições disponíveis.|A liga de esports de NHL 27. Joga em 1vs1, 3vs3 e 6vs6. Acompanha resultados, clubes, calendários e transmissões oficiais na Twitch.|Fundada em 2022, a Swiss NHL League organiza competições online de hóquei no gelo em NHL 27 nos formatos 1vs1, 3vs3 e 6vs6.|Sem transmissões oficiais na Twitch ou repetições disponíveis.|Clube|J|Pts|{count} jogadores ativos|A carregar resultados|País não indicado|Logótipo do clube|Clube sem nome|Confirmado oficialmente|Registado|Nenhum canal Twitch configurado.|Ver em tamanho grande|O calendário oficial será apresentado aqui.|As notícias oficiais serão publicadas aqui.|A Twitch requer um site publicado.`,

fi:`Kirjaudu|Rekisteröidy|Etusivu|Live-keskus|Liigat|Otteluohjelma|Sarjataulukot|Seurat|Tilastot|Uutiset|Tietoa meistä|Tutustu liigoihin|Katso kaikki ottelut|Liigamme|Yksilökilpailu|Kolmen pelaajan joukkueet|Seurakilpailu|Valitse liiga|Pelaaja|Pisteet|Pelaajatilastot|Seurojen yleiskatsaus|Takaisin etusivulle|Koti|Vieras|SUUNNITELTU|Tuloksia ei ole saatavilla.|Virallista otteluohjelmaa ei ole saatavilla.|Sarjataulukoita ei ole saatavilla.|Pelaajatilastoja ei ole saatavilla.|Seuroja ei ole julkaistu.|Ei virallisia uutisia.|Suorat lähetykset ja tallenteet|Tietoa Swiss NHL Leaguesta|Kaikki liigan viralliset lähetykset ja saatavilla olevat ottelutallenteet.|NHL 27:n esports-liiga. Pelaa 1vs1-, 3vs3- ja 6vs6-otteluita. Seuraa tuloksia, seuroja, otteluohjelmia ja virallisia Twitch-lähetyksiä.|Vuonna 2022 perustettu Swiss NHL League järjestää NHL 27:n verkkojääkiekkokilpailuja pelimuodoissa 1vs1, 3vs3 ja 6vs6.|Virallisia Twitch-lähetyksiä tai tallenteita ei ole saatavilla.|Seura|O|P|{count} aktiivista pelaajaa|Ladataan tuloksia|Maata ei ilmoitettu|Seuran logo|Nimetön seura|Virallisesti vahvistettu|Rekisteröity|Twitch-kanavaa ei ole määritetty.|Näytä suurempana|Virallinen otteluohjelma näytetään täällä.|Viralliset uutiset julkaistaan täällä.|Twitch edellyttää julkaistua verkkosivustoa.`,

sv:`Logga in|Registrera|Startsida|Livecenter|Ligor|Spelschema|Tabeller|Klubbar|Statistik|Nyheter|Om oss|Utforska ligorna|Se alla matcher|Våra ligor|Individuell tävling|Tremannalag|Klubbtävling|Välj liga|Spelare|Poäng|Spelarstatistik|Klubböversikt|Tillbaka till startsidan|Hemma|Borta|PLANERAD|Inga resultat tillgängliga.|Inget officiellt spelschema tillgängligt.|Inga tabeller tillgängliga.|Ingen spelarstatistik tillgänglig.|Inga klubbar publicerade.|Inga officiella nyheter.|Livesändningar och repriser|Om Swiss NHL League|Alla officiella ligasändningar och tillgängliga matchrepriser.|Esportligan för NHL 27. Spela 1vs1, 3vs3 och 6vs6. Följ resultat, klubbar, spelscheman och officiella Twitch-sändningar.|Swiss NHL League grundades 2022 och arrangerar ishockeytävlingar online i NHL 27 med 1vs1, 3vs3 och 6vs6.|Inga officiella Twitch-sändningar eller repriser tillgängliga.|Klubb|M|P|{count} aktiva spelare|Laddar resultat|Land ej angivet|Klubblogotyp|Namnlös klubb|Officiellt bekräftad|Registrerad|Ingen Twitch-kanal angiven.|Visa större|Det officiella spelschemat visas här.|Officiella nyheter publiceras här.|Twitch kräver en publicerad webbplats.`,

no:`Logg inn|Registrer deg|Hjem|Livesenter|Ligaer|Kampoppsett|Tabeller|Klubber|Statistikk|Nyheter|Om oss|Utforsk ligaene|Se alle kamper|Våre ligaer|Individuell konkurranse|Tremannslag|Klubbkonkurranse|Velg liga|Spiller|Poeng|Spillerstatistikk|Klubboversikt|Tilbake til forsiden|Hjemme|Borte|PLANLAGT|Ingen resultater tilgjengelig.|Ingen offisielle kampoppsett tilgjengelig.|Ingen tabeller tilgjengelig.|Ingen spillerstatistikk tilgjengelig.|Ingen klubber publisert.|Ingen offisielle nyheter.|Direktesendinger og repriser|Om Swiss NHL League|Alle offisielle ligasendinger og tilgjengelige kamprepriser.|Esportligaen for NHL 27. Spill 1vs1, 3vs3 og 6vs6. Følg resultater, klubber, kampoppsett og offisielle Twitch-sendinger.|Swiss NHL League ble grunnlagt i 2022 og arrangerer ishockeykonkurranser på nett i NHL 27 med 1vs1, 3vs3 og 6vs6.|Ingen offisielle Twitch-sendinger eller repriser tilgjengelig.|Klubb|K|P|{count} aktive spillere|Laster resultater|Land ikke oppgitt|Klubblogo|Klubb uten navn|Offisielt bekreftet|Registrert|Ingen Twitch-kanal angitt.|Vis større|Det offisielle kampoppsettet vises her.|Offisielle nyheter publiseres her.|Twitch krever et publisert nettsted.`,

da:`Log ind|Registrer dig|Forside|Livecenter|Ligaer|Kampprogram|Stillinger|Klubber|Statistik|Nyheder|Om os|Udforsk ligaerne|Se alle kampe|Vores ligaer|Individuel konkurrence|Tremandshold|Klubkonkurrence|Vælg liga|Spiller|Point|Spillerstatistik|Kluboversigt|Tilbage til forsiden|Hjemme|Ude|PLANLAGT|Ingen resultater tilgængelige.|Intet officielt kampprogram tilgængeligt.|Ingen stillinger tilgængelige.|Ingen spillerstatistik tilgængelig.|Ingen klubber offentliggjort.|Ingen officielle nyheder.|Liveudsendelser og genudsendelser|Om Swiss NHL League|Alle officielle ligaudsendelser og tilgængelige kampgenudsendelser.|Esportligaen for NHL 27. Spil 1vs1, 3vs3 og 6vs6. Følg resultater, klubber, kampprogrammer og officielle Twitch-udsendelser.|Swiss NHL League blev grundlagt i 2022 og arrangerer online ishockeykonkurrencer i NHL 27 med 1vs1, 3vs3 og 6vs6.|Ingen officielle Twitch-udsendelser eller genudsendelser tilgængelige.|Klub|K|P|{count} aktive spillere|Indlæser resultater|Land ikke angivet|Klublogo|Klub uden navn|Officielt bekræftet|Registreret|Ingen Twitch-kanal angivet.|Vis større|Det officielle kampprogram vises her.|Officielle nyheder offentliggøres her.|Twitch kræver et offentliggjort websted.`,

cs:`Přihlásit se|Registrovat se|Úvod|Živé centrum|Ligy|Rozpis zápasů|Tabulky|Kluby|Statistiky|Novinky|O nás|Prozkoumat ligy|Zobrazit všechny zápasy|Naše ligy|Individuální soutěž|Tříčlenné týmy|Klubová soutěž|Vybrat ligu|Hráč|Body|Statistiky hráčů|Přehled klubů|Zpět na úvodní stránku|Domácí|Hosté|NAPLÁNOVÁNO|Žádné dostupné výsledky.|Oficiální rozpis zápasů není dostupný.|Tabulky nejsou dostupné.|Statistiky hráčů nejsou dostupné.|Žádné zveřejněné kluby.|Žádné oficiální novinky.|Živé přenosy a záznamy|O Swiss NHL League|Všechny oficiální přenosy ligy a dostupné záznamy zápasů.|Esportová liga pro NHL 27. Hrajte 1vs1, 3vs3 a 6vs6. Sledujte výsledky, kluby, rozpisy zápasů a oficiální přenosy na Twitchi.|Swiss NHL League byla založena v roce 2022 a pořádá online hokejové soutěže v NHL 27 ve formátech 1vs1, 3vs3 a 6vs6.|Žádné dostupné oficiální přenosy Twitch ani záznamy.|Klub|Z|B|{count} aktivních hráčů|Načítání výsledků|Země neuvedena|Logo klubu|Klub bez názvu|Oficiálně potvrzeno|Registrováno|Kanál Twitch není nastaven.|Zvětšit zobrazení|Oficiální rozpis zápasů bude zobrazen zde.|Oficiální novinky budou zveřejněny zde.|Twitch vyžaduje zveřejněný web.`,

sk:`Prihlásiť sa|Registrovať sa|Domov|Live centrum|Ligy|Rozpis zápasov|Tabuľky|Kluby|Štatistiky|Novinky|O nás|Preskúmať ligy|Zobraziť všetky zápasy|Naše ligy|Individuálna súťaž|Trojčlenné tímy|Klubová súťaž|Vybrať ligu|Hráč|Body|Štatistiky hráčov|Prehľad klubov|Späť na úvodnú stránku|Domáci|Hostia|NAPLÁNOVANÉ|Žiadne dostupné výsledky.|Oficiálny rozpis zápasov nie je dostupný.|Tabuľky nie sú dostupné.|Štatistiky hráčov nie sú dostupné.|Žiadne zverejnené kluby.|Žiadne oficiálne novinky.|Živé prenosy a záznamy|O Swiss NHL League|Všetky oficiálne prenosy ligy a dostupné záznamy zápasov.|Esportová liga pre NHL 27. Hrajte 1vs1, 3vs3 a 6vs6. Sledujte výsledky, kluby, rozpisy zápasov a oficiálne prenosy na Twitchi.|Swiss NHL League bola založená v roku 2022 a organizuje online hokejové súťaže v NHL 27 vo formátoch 1vs1, 3vs3 a 6vs6.|Žiadne dostupné oficiálne prenosy Twitch ani záznamy.|Klub|Z|B|{count} aktívnych hráčov|Načítavanie výsledkov|Krajina neuvedená|Logo klubu|Klub bez názvu|Oficiálne potvrdené|Registrované|Kanál Twitch nie je nastavený.|Zväčšiť zobrazenie|Oficiálny rozpis zápasov bude zobrazený tu.|Oficiálne novinky budú zverejnené tu.|Twitch vyžaduje zverejnenú webovú stránku.`,

pl:`Zaloguj się|Zarejestruj się|Strona główna|Centrum na żywo|Ligi|Terminarz|Tabele|Kluby|Statystyki|Aktualności|O nas|Odkryj ligi|Zobacz wszystkie mecze|Nasze ligi|Rozgrywki indywidualne|Drużyny trzyosobowe|Rozgrywki klubowe|Wybierz ligę|Zawodnik|Punkty|Statystyki zawodników|Lista klubów|Powrót do strony głównej|Gospodarze|Goście|ZAPLANOWANO|Brak dostępnych wyników.|Brak oficjalnego terminarza.|Brak dostępnych tabel.|Brak statystyk zawodników.|Nie opublikowano jeszcze klubów.|Brak oficjalnych aktualności.|Transmisje na żywo i powtórki|O Swiss NHL League|Wszystkie oficjalne transmisje ligi i dostępne powtórki meczów.|Liga esportowa NHL 27. Graj w trybach 1vs1, 3vs3 i 6vs6. Śledź wyniki, kluby, terminarze i oficjalne transmisje na Twitchu.|Swiss NHL League powstała w 2022 roku i organizuje internetowe rozgrywki hokejowe w NHL 27 w trybach 1vs1, 3vs3 i 6vs6.|Brak oficjalnych transmisji Twitch i powtórek.|Klub|M|Pkt|{count} aktywnych zawodników|Wczytywanie wyników|Nie podano kraju|Logo klubu|Klub bez nazwy|Oficjalnie potwierdzony|Zarejestrowany|Nie skonfigurowano kanału Twitch.|Powiększ|Tutaj zostanie wyświetlony oficjalny terminarz.|Tutaj będą publikowane oficjalne aktualności.|Twitch wymaga opublikowanej strony internetowej.`,

nl:`Inloggen|Registreren|Home|Livecentrum|Competities|Wedstrijdschema|Standen|Clubs|Statistieken|Nieuws|Over ons|Ontdek de competities|Bekijk alle wedstrijden|Onze competities|Individuele competitie|Teams van drie spelers|Clubcompetitie|Selecteer competitie|Speler|Punten|Spelersstatistieken|Cluboverzicht|Terug naar de startpagina|Thuis|Uit|GEPLAND|Geen uitslagen beschikbaar.|Geen officieel wedstrijdschema beschikbaar.|Geen standen beschikbaar.|Geen spelersstatistieken beschikbaar.|Nog geen clubs gepubliceerd.|Geen officieel nieuws.|Livestreams en herhalingen|Over de Swiss NHL League|Alle officiële competitie-uitzendingen en beschikbare wedstrijdherhalingen.|De esportscompetitie voor NHL 27. Speel 1vs1, 3vs3 en 6vs6. Volg uitslagen, clubs, wedstrijdschema’s en officiële Twitch-uitzendingen.|De Swiss NHL League is opgericht in 2022 en organiseert online ijshockeycompetities in NHL 27 met 1vs1, 3vs3 en 6vs6.|Geen officiële Twitch-uitzendingen of herhalingen beschikbaar.|Club|W|Ptn|{count} actieve spelers|Uitslagen laden|Land niet opgegeven|Clublogo|Naamloze club|Officieel bevestigd|Geregistreerd|Geen Twitch-kanaal ingesteld.|Vergroot weergeven|Het officiële wedstrijdschema wordt hier weergegeven.|Officieel nieuws wordt hier gepubliceerd.|Twitch vereist een gepubliceerde website.`,

lv:`Pieteikties|Reģistrēties|Sākums|Tiešraides centrs|Līgas|Spēļu grafiks|Tabulas|Klubi|Statistika|Jaunumi|Par mums|Iepazīt līgas|Skatīt visas spēles|Mūsu līgas|Individuālās sacensības|Trīs spēlētāju komandas|Klubu sacensības|Izvēlēties līgu|Spēlētājs|Punkti|Spēlētāju statistika|Klubu pārskats|Atgriezties sākumlapā|Mājinieki|Viesi|PLĀNOTS|Nav pieejamu rezultātu.|Oficiālais spēļu grafiks vēl nav pieejams.|Tabulas nav pieejamas.|Spēlētāju statistika nav pieejama.|Klubi vēl nav publicēti.|Nav oficiālu jaunumu.|Tiešraides un atkārtojumi|Par Swiss NHL League|Visas oficiālās līgas tiešraides un pieejamie spēļu atkārtojumi.|NHL 27 esporta līga. Spēlē 1vs1, 3vs3 un 6vs6. Seko rezultātiem, klubiem, spēļu grafikiem un oficiālajām Twitch tiešraidēm.|Swiss NHL League dibināta 2022. gadā un organizē tiešsaistes hokeja sacensības NHL 27 formātos 1vs1, 3vs3 un 6vs6.|Nav pieejamu oficiālu Twitch tiešraižu vai atkārtojumu.|Klubs|S|P|{count} aktīvi spēlētāji|Notiek rezultātu ielāde|Valsts nav norādīta|Kluba logotips|Klubs bez nosaukuma|Oficiāli apstiprināts|Reģistrēts|Twitch kanāls nav norādīts.|Skatīt palielinājumā|Šeit tiks parādīts oficiālais spēļu grafiks.|Šeit tiks publicēti oficiālie jaunumi.|Twitch nepieciešama publicēta tīmekļa vietne.`,

lt:`Prisijungti|Registruotis|Pradžia|Tiesioginių transliacijų centras|Lygos|Tvarkaraštis|Turnyrinės lentelės|Klubai|Statistika|Naujienos|Apie mus|Atrasti lygas|Žiūrėti visas rungtynes|Mūsų lygos|Individualios varžybos|Trijų žaidėjų komandos|Klubų varžybos|Pasirinkti lygą|Žaidėjas|Taškai|Žaidėjų statistika|Klubų apžvalga|Grįžti į pradžią|Šeimininkai|Svečiai|SUPLANUOTA|Rezultatų nėra.|Oficialus tvarkaraštis dar nepaskelbtas.|Turnyrinių lentelių nėra.|Žaidėjų statistikos nėra.|Klubai dar nepaskelbti.|Oficialių naujienų nėra.|Tiesioginės transliacijos ir įrašai|Apie Swiss NHL League|Visos oficialios lygos transliacijos ir prieinami rungtynių įrašai.|NHL 27 elektroninio sporto lyga. Žaiskite 1vs1, 3vs3 ir 6vs6. Sekite rezultatus, klubus, tvarkaraščius ir oficialias Twitch transliacijas.|Swiss NHL League įkurta 2022 m. ir organizuoja internetines ledo ritulio varžybas NHL 27 formatais 1vs1, 3vs3 ir 6vs6.|Nėra oficialių Twitch transliacijų ar įrašų.|Klubas|R|Tšk.|{count} aktyvių žaidėjų|Įkeliami rezultatai|Šalis nenurodyta|Klubo logotipas|Klubas be pavadinimo|Oficialiai patvirtinta|Registruota|Twitch kanalas nenustatytas.|Rodyti didesniu formatu|Čia bus rodomas oficialus tvarkaraštis.|Čia bus skelbiamos oficialios naujienos.|Twitch reikalinga paskelbta svetainė.`,

et:`Logi sisse|Registreeru|Avaleht|Otseülekannete keskus|Liigad|Mängukava|Tabelid|Klubid|Statistika|Uudised|Meist|Avasta liigad|Vaata kõiki mänge|Meie liigad|Individuaalvõistlus|Kolmeliikmelised võistkonnad|Klubivõistlus|Vali liiga|Mängija|Punktid|Mängijate statistika|Klubide ülevaade|Tagasi avalehele|Kodu|Võõrsil|PLANEERITUD|Tulemusi pole saadaval.|Ametlik mängukava pole saadaval.|Tabeleid pole saadaval.|Mängijate statistikat pole saadaval.|Klubisid pole veel avaldatud.|Ametlikke uudiseid pole.|Otseülekanded ja kordused|Swiss NHL League'ist|Kõik ametlikud liigaülekanded ja saadaolevad mängukordused.|NHL 27 e-spordiliiga. Mängi 1vs1, 3vs3 ja 6vs6. Jälgi tulemusi, klubisid, mängukavasid ja ametlikke Twitchi ülekandeid.|Swiss NHL League asutati 2022. aastal ja korraldab NHL 27 veebipõhiseid jäähokivõistlusi formaatides 1vs1, 3vs3 ja 6vs6.|Ametlikke Twitchi ülekandeid ega kordusi pole saadaval.|Klubi|M|P|{count} aktiivset mängijat|Tulemuste laadimine|Riik märkimata|Klubi logo|Nimetu klubi|Ametlikult kinnitatud|Registreeritud|Twitchi kanal pole määratud.|Kuva suuremalt|Ametlik mängukava kuvatakse siin.|Ametlikud uudised avaldatakse siin.|Twitch nõuab avaldatud veebisaiti.`,

uk:`Увійти|Зареєструватися|Головна|Центр трансляцій|Ліги|Розклад|Турнірні таблиці|Клуби|Статистика|Новини|Про нас|Переглянути ліги|Дивитися всі матчі|Наші ліги|Індивідуальні змагання|Команди з трьох гравців|Клубні змагання|Вибрати лігу|Гравець|Очки|Статистика гравців|Огляд клубів|Повернутися на головну|Господарі|Гості|ЗАПЛАНОВАНО|Результати недоступні.|Офіційний розклад недоступний.|Турнірні таблиці недоступні.|Статистика гравців недоступна.|Клуби ще не опубліковані.|Офіційних новин немає.|Прямі трансляції та повтори|Про Swiss NHL League|Усі офіційні трансляції ліги та доступні повтори матчів.|Кіберспортивна ліга NHL 27. Грайте 1vs1, 3vs3 і 6vs6. Стежте за результатами, клубами, розкладом та офіційними трансляціями Twitch.|Swiss NHL League заснована у 2022 році та організовує онлайн-змагання з хокею в NHL 27 у форматах 1vs1, 3vs3 і 6vs6.|Офіційні трансляції Twitch та повтори недоступні.|Клуб|І|О|{count} активних гравців|Завантаження результатів|Країну не вказано|Логотип клубу|Клуб без назви|Офіційно підтверджено|Зареєстровано|Канал Twitch не налаштовано.|Збільшити|Офіційний розклад буде показано тут.|Офіційні новини публікуватимуться тут.|Twitch потребує опублікованого вебсайту.`,

ru:`Войти|Регистрация|Главная|Центр трансляций|Лиги|Расписание|Турнирные таблицы|Клубы|Статистика|Новости|О нас|Посмотреть лиги|Смотреть все матчи|Наши лиги|Индивидуальное соревнование|Команды из трёх игроков|Клубные соревнования|Выбрать лигу|Игрок|Очки|Статистика игроков|Обзор клубов|Вернуться на главную|Хозяева|Гости|ЗАПЛАНИРОВАНО|Результаты недоступны.|Официальное расписание недоступно.|Турнирные таблицы недоступны.|Статистика игроков недоступна.|Клубы пока не опубликованы.|Официальных новостей нет.|Прямые трансляции и повторы|О Swiss NHL League|Все официальные трансляции лиги и доступные повторы матчей.|Киберспортивная лига NHL 27. Играйте 1vs1, 3vs3 и 6vs6. Следите за результатами, клубами, расписанием и официальными трансляциями Twitch.|Swiss NHL League основана в 2022 году и организует онлайн-соревнования по хоккею в NHL 27 в форматах 1vs1, 3vs3 и 6vs6.|Официальные трансляции Twitch и повторы недоступны.|Клуб|И|О|{count} активных игроков|Загрузка результатов|Страна не указана|Логотип клуба|Клуб без названия|Официально подтверждено|Зарегистрировано|Канал Twitch не настроен.|Увеличить|Официальное расписание будет показано здесь.|Официальные новости будут публиковаться здесь.|Twitch требует опубликованный веб-сайт.`,

hu:`Bejelentkezés|Regisztráció|Kezdőlap|Élő központ|Ligák|Mérkőzésprogram|Tabellák|Klubok|Statisztikák|Hírek|Rólunk|Ligák felfedezése|Összes mérkőzés megtekintése|Ligáink|Egyéni verseny|Háromfős csapatok|Klubverseny|Liga kiválasztása|Játékos|Pontok|Játékosstatisztikák|Klubok áttekintése|Vissza a kezdőlapra|Hazai|Vendég|TERVEZETT|Nincs elérhető eredmény.|Nincs hivatalos mérkőzésprogram.|Nincs elérhető tabella.|Nincs játékosstatisztika.|Nincs közzétett klub.|Nincsenek hivatalos hírek.|Élő közvetítések és visszajátszások|A Swiss NHL League-ről|A liga összes hivatalos közvetítése és elérhető mérkőzésfelvétele.|Az NHL 27 esportligája. Játssz 1vs1, 3vs3 és 6vs6 módban. Kövesd az eredményeket, klubokat, mérkőzésprogramokat és hivatalos Twitch-közvetítéseket.|A 2022-ben alapított Swiss NHL League online jégkorongversenyeket szervez az NHL 27-ben 1vs1, 3vs3 és 6vs6 formátumban.|Nincs elérhető hivatalos Twitch-közvetítés vagy visszajátszás.|Klub|M|P|{count} aktív játékos|Eredmények betöltése|Ország nincs megadva|Klublogó|Névtelen klub|Hivatalosan megerősítve|Regisztrálva|Nincs beállított Twitch-csatorna.|Nagyított nézet|A hivatalos mérkőzésprogram itt jelenik meg.|A hivatalos hírek itt jelennek meg.|A Twitch közzétett weboldalt igényel.`,

sl:`Prijava|Registracija|Domov|Center v živo|Lige|Razpored tekem|Lestvice|Klubi|Statistika|Novice|O nas|Razišči lige|Oglej si vse tekme|Naše lige|Posamično tekmovanje|Tričlanske ekipe|Klubsko tekmovanje|Izberi ligo|Igralec|Točke|Statistika igralcev|Pregled klubov|Nazaj na začetno stran|Domači|Gostje|NAČRTOVANO|Trenutno ni rezultatov.|Uradni razpored tekem ni na voljo.|Lestvice niso na voljo.|Statistika igralcev ni na voljo.|Klubi še niso objavljeni.|Ni uradnih novic.|Prenosi v živo in posnetki|O Swiss NHL League|Vsi uradni prenosi lige in razpoložljivi posnetki tekem.|Esportna liga za NHL 27. Igraj 1vs1, 3vs3 in 6vs6. Spremljaj rezultate, klube, razporede tekem in uradne prenose na Twitchu.|Swiss NHL League je bila ustanovljena leta 2022 in organizira spletna hokejska tekmovanja v NHL 27 v formatih 1vs1, 3vs3 in 6vs6.|Ni uradnih prenosov Twitch ali posnetkov.|Klub|T|Toč.|{count} aktivnih igralcev|Nalaganje rezultatov|Država ni navedena|Logotip kluba|Klub brez imena|Uradno potrjeno|Registrirano|Kanal Twitch ni nastavljen.|Povečaj prikaz|Uradni razpored tekem bo prikazan tukaj.|Uradne novice bodo objavljene tukaj.|Twitch zahteva objavljeno spletno stran.`,

hr:`Prijava|Registracija|Početna|Centar uživo|Lige|Raspored utakmica|Ljestvice|Klubovi|Statistika|Novosti|O nama|Istraži lige|Pogledaj sve utakmice|Naše lige|Pojedinačno natjecanje|Tročlane ekipe|Klupsko natjecanje|Odaberi ligu|Igrač|Bodovi|Statistika igrača|Pregled klubova|Povratak na početnu|Domaćin|Gost|PLANIRANO|Nema dostupnih rezultata.|Službeni raspored nije dostupan.|Ljestvice nisu dostupne.|Statistika igrača nije dostupna.|Klubovi još nisu objavljeni.|Nema službenih novosti.|Prijenosi uživo i snimke|O Swiss NHL League|Svi službeni prijenosi lige i dostupne snimke utakmica.|Esport liga za NHL 27. Igraj 1vs1, 3vs3 i 6vs6. Prati rezultate, klubove, rasporede i službene Twitch prijenose.|Swiss NHL League osnovana je 2022. godine i organizira internetska natjecanja u hokeju na ledu u NHL 27 u formatima 1vs1, 3vs3 i 6vs6.|Nema službenih Twitch prijenosa ili snimki.|Klub|U|B|{count} aktivnih igrača|Učitavanje rezultata|Država nije navedena|Logotip kluba|Klub bez imena|Službeno potvrđeno|Registrirano|Twitch kanal nije postavljen.|Povećaj prikaz|Službeni raspored bit će prikazan ovdje.|Službene novosti bit će objavljene ovdje.|Twitch zahtijeva objavljenu web-stranicu.`,

sr:`Пријава|Регистрација|Почетна|Центар уживо|Лиге|Распоред утакмица|Табеле|Клубови|Статистика|Вести|О нама|Истражи лиге|Погледај све утакмице|Наше лиге|Појединачно такмичење|Трочлане екипе|Клупско такмичење|Изабери лигу|Играч|Бодови|Статистика играча|Преглед клубова|Повратак на почетну|Домаћин|Гост|ПЛАНИРАНО|Нема доступних резултата.|Званични распоред није доступан.|Табеле нису доступне.|Статистика играча није доступна.|Клубови још нису објављени.|Нема званичних вести.|Преноси уживо и снимци|О Swiss NHL League|Сви званични преноси лиге и доступни снимци утакмица.|Еспорт лига за NHL 27. Играј 1vs1, 3vs3 и 6vs6. Прати резултате, клубове, распореде и званичне Twitch преносе.|Swiss NHL League основана је 2022. године и организује онлајн такмичења у хокеју на леду у NHL 27 у форматима 1vs1, 3vs3 и 6vs6.|Нема званичних Twitch преноса или снимака.|Клуб|У|Б|{count} активних играча|Учитавање резултата|Држава није наведена|Логотип клуба|Клуб без имена|Званично потврђено|Регистровано|Twitch канал није подешен.|Увећај приказ|Званични распоред биће приказан овде.|Званичне вести биће објављене овде.|Twitch захтева објављен веб-сајт.`,

bs:`Prijava|Registracija|Početna|Centar uživo|Lige|Raspored utakmica|Tabele|Klubovi|Statistika|Vijesti|O nama|Istraži lige|Pogledaj sve utakmice|Naše lige|Pojedinačno takmičenje|Tročlane ekipe|Klupsko takmičenje|Odaberi ligu|Igrač|Bodovi|Statistika igrača|Pregled klubova|Povratak na početnu|Domaćin|Gost|PLANIRANO|Nema dostupnih rezultata.|Službeni raspored nije dostupan.|Tabele nisu dostupne.|Statistika igrača nije dostupna.|Klubovi još nisu objavljeni.|Nema službenih vijesti.|Prijenosi uživo i snimci|O Swiss NHL League|Svi službeni prijenosi lige i dostupni snimci utakmica.|Esport liga za NHL 27. Igraj 1vs1, 3vs3 i 6vs6. Prati rezultate, klubove, rasporede i službene Twitch prijenose.|Swiss NHL League osnovana je 2022. godine i organizuje online takmičenja u hokeju na ledu u NHL 27 u formatima 1vs1, 3vs3 i 6vs6.|Nema službenih Twitch prijenosa ili snimaka.|Klub|U|B|{count} aktivnih igrača|Učitavanje rezultata|Država nije navedena|Logotip kluba|Klub bez imena|Službeno potvrđeno|Registrovano|Twitch kanal nije postavljen.|Povećaj prikaz|Službeni raspored bit će prikazan ovdje.|Službene vijesti bit će objavljene ovdje.|Twitch zahtijeva objavljenu web-stranicu.`,

sq:`Hyr|Regjistrohu|Kryefaqja|Qendra drejtpërdrejt|Ligat|Orari i ndeshjeve|Renditjet|Klubet|Statistikat|Lajmet|Rreth nesh|Zbulo ligat|Shiko të gjitha ndeshjet|Ligat tona|Gara individuale|Ekipe me tre lojtarë|Gara e klubeve|Zgjidh ligën|Lojtari|Pikët|Statistikat e lojtarëve|Lista e klubeve|Kthehu në kryefaqe|Vendas|Mysafir|PLANIFIKUAR|Nuk ka rezultate.|Orari zyrtar nuk është i disponueshëm.|Nuk ka renditje.|Nuk ka statistika të lojtarëve.|Nuk janë publikuar ende klube.|Nuk ka lajme zyrtare.|Transmetime drejtpërdrejt dhe përsëritje|Rreth Swiss NHL League|Të gjitha transmetimet zyrtare të ligës dhe përsëritjet e disponueshme.|Liga e esports për NHL 27. Luaj 1vs1, 3vs3 dhe 6vs6. Ndiq rezultatet, klubet, oraret dhe transmetimet zyrtare në Twitch.|Swiss NHL League u themelua në vitin 2022 dhe organizon gara online të hokejit mbi akull në NHL 27 në formatet 1vs1, 3vs3 dhe 6vs6.|Nuk ka transmetime zyrtare Twitch ose përsëritje.|Klub|N|P|{count} lojtarë aktivë|Duke ngarkuar rezultatet|Shteti nuk është specifikuar|Logoja e klubit|Klub pa emër|Konfirmuar zyrtarisht|Regjistruar|Nuk është konfiguruar kanali Twitch.|Shiko më të madhe|Orari zyrtar do të shfaqet këtu.|Lajmet zyrtare do të publikohen këtu.|Twitch kërkon një faqe interneti të publikuar.`,

ro:`Autentificare|Înregistrare|Acasă|Centru live|Ligi|Programul meciurilor|Clasamente|Cluburi|Statistici|Știri|Despre noi|Explorează ligile|Vezi toate meciurile|Ligile noastre|Competiție individuală|Echipe de trei jucători|Competiție între cluburi|Selectează liga|Jucător|Puncte|Statisticile jucătorilor|Lista cluburilor|Înapoi la pagina principală|Gazde|Oaspeți|PROGRAMAT|Nu există rezultate disponibile.|Programul oficial nu este disponibil.|Clasamentele nu sunt disponibile.|Statisticile jucătorilor nu sunt disponibile.|Nu au fost publicate încă cluburi.|Nu există știri oficiale.|Transmisiuni live și reluări|Despre Swiss NHL League|Toate transmisiunile oficiale ale ligii și reluările disponibile.|Liga de esports pentru NHL 27. Joacă 1vs1, 3vs3 și 6vs6. Urmărește rezultatele, cluburile, programele și transmisiunile oficiale pe Twitch.|Swiss NHL League a fost fondată în 2022 și organizează competiții online de hochei pe gheață în NHL 27 în formatele 1vs1, 3vs3 și 6vs6.|Nu există transmisiuni oficiale Twitch sau reluări disponibile.|Club|M|Pct|{count} jucători activi|Se încarcă rezultatele|Țară nespecificată|Sigla clubului|Club fără nume|Confirmat oficial|Înregistrat|Niciun canal Twitch configurat.|Mărește imaginea|Programul oficial va fi afișat aici.|Știrile oficiale vor fi publicate aici.|Twitch necesită un site web publicat.`,

bg:`Вход|Регистрация|Начало|Център на живо|Лиги|График на мачовете|Класирания|Клубове|Статистика|Новини|За нас|Разгледай лигите|Гледай всички мачове|Нашите лиги|Индивидуално състезание|Отбори от трима играчи|Клубно състезание|Избери лига|Играч|Точки|Статистика на играчите|Преглед на клубовете|Обратно към началото|Домакин|Гост|ПЛАНИРАНО|Няма налични резултати.|Официалният график не е наличен.|Класиранията не са налични.|Статистиката на играчите не е налична.|Все още няма публикувани клубове.|Няма официални новини.|Предавания на живо и записи|За Swiss NHL League|Всички официални предавания на лигата и налични записи на мачове.|Еспорт лигата за NHL 27. Играй 1vs1, 3vs3 и 6vs6. Следи резултатите, клубовете, графиците и официалните Twitch предавания.|Swiss NHL League е основана през 2022 г. и организира онлайн състезания по хокей на лед в NHL 27 във формати 1vs1, 3vs3 и 6vs6.|Няма официални Twitch предавания или записи.|Клуб|М|Т|{count} активни играчи|Зареждане на резултатите|Държавата не е посочена|Лого на клуба|Клуб без име|Официално потвърден|Регистриран|Няма настроен Twitch канал.|Увеличи изгледа|Официалният график ще бъде показан тук.|Официалните новини ще бъдат публикувани тук.|Twitch изисква публикуван уебсайт.`,

el:`Σύνδεση|Εγγραφή|Αρχική|Κέντρο ζωντανών μεταδόσεων|Λίγκες|Πρόγραμμα αγώνων|Βαθμολογίες|Σύλλογοι|Στατιστικά|Νέα|Σχετικά με εμάς|Ανακάλυψε τις λίγκες|Δες όλους τους αγώνες|Οι λίγκες μας|Ατομικός διαγωνισμός|Ομάδες τριών παικτών|Διαγωνισμός συλλόγων|Επιλογή λίγκας|Παίκτης|Πόντοι|Στατιστικά παικτών|Επισκόπηση συλλόγων|Επιστροφή στην αρχική|Γηπεδούχος|Φιλοξενούμενος|ΠΡΟΓΡΑΜΜΑΤΙΣΜΕΝΟ|Δεν υπάρχουν διαθέσιμα αποτελέσματα.|Δεν υπάρχει επίσημο πρόγραμμα αγώνων.|Δεν υπάρχουν διαθέσιμες βαθμολογίες.|Δεν υπάρχουν διαθέσιμα στατιστικά παικτών.|Δεν έχουν δημοσιευτεί ακόμη σύλλογοι.|Δεν υπάρχουν επίσημα νέα.|Ζωντανές μεταδόσεις και επαναλήψεις|Σχετικά με τη Swiss NHL League|Όλες οι επίσημες μεταδόσεις της λίγκας και οι διαθέσιμες επαναλήψεις αγώνων.|Η λίγκα esports για το NHL 27. Παίξε 1vs1, 3vs3 και 6vs6. Παρακολούθησε αποτελέσματα, συλλόγους, προγράμματα και επίσημες μεταδόσεις στο Twitch.|Η Swiss NHL League ιδρύθηκε το 2022 και διοργανώνει διαδικτυακούς αγώνες χόκεϊ επί πάγου στο NHL 27 σε μορφές 1vs1, 3vs3 και 6vs6.|Δεν υπάρχουν διαθέσιμες επίσημες μεταδόσεις Twitch ή επαναλήψεις.|Σύλλογος|ΑΓ|Β|{count} ενεργοί παίκτες|Φόρτωση αποτελεσμάτων|Δεν έχει δηλωθεί χώρα|Λογότυπο συλλόγου|Σύλλογος χωρίς όνομα|Επίσημα επιβεβαιωμένο|Εγγεγραμμένο|Δεν έχει οριστεί κανάλι Twitch.|Μεγέθυνση|Το επίσημο πρόγραμμα αγώνων θα εμφανίζεται εδώ.|Τα επίσημα νέα θα δημοσιεύονται εδώ.|Το Twitch απαιτεί δημοσιευμένο ιστότοπο.`,

tr:`Giriş yap|Kayıt ol|Ana sayfa|Canlı yayın merkezi|Ligler|Maç programı|Puan durumları|Kulüpler|İstatistikler|Haberler|Hakkımızda|Ligleri keşfet|Tüm maçları izle|Liglerimiz|Bireysel yarışma|Üç kişilik takımlar|Kulüp yarışması|Lig seç|Oyuncu|Puanlar|Oyuncu istatistikleri|Kulüp listesi|Ana sayfaya dön|Ev sahibi|Deplasman|PLANLANDI|Sonuç bulunmuyor.|Resmî maç programı bulunmuyor.|Puan durumu bulunmuyor.|Oyuncu istatistiği bulunmuyor.|Henüz kulüp yayımlanmadı.|Resmî haber bulunmuyor.|Canlı yayınlar ve tekrarlar|Swiss NHL League hakkında|Tüm resmî lig yayınları ve mevcut maç tekrarları.|NHL 27 espor ligi. 1vs1, 3vs3 ve 6vs6 oyna. Sonuçları, kulüpleri, maç programlarını ve resmî Twitch yayınlarını takip et.|2022 yılında kurulan Swiss NHL League, NHL 27 oyununda 1vs1, 3vs3 ve 6vs6 formatlarında çevrimiçi buz hokeyi müsabakaları düzenler.|Resmî Twitch yayını veya tekrar bulunmuyor.|Kulüp|OM|P|{count} aktif oyuncu|Sonuçlar yükleniyor|Ülke belirtilmemiş|Kulüp logosu|İsimsiz kulüp|Resmen onaylandı|Kayıtlı|Twitch kanalı ayarlanmamış.|Büyük görüntüle|Resmî maç programı burada gösterilecektir.|Resmî haberler burada yayımlanacaktır.|Twitch yayımlanmış bir web sitesi gerektirir.`,

ar:`تسجيل الدخول|إنشاء حساب|الرئيسية|مركز البث المباشر|الدوريات|جدول المباريات|الترتيب|الأندية|الإحصائيات|الأخبار|من نحن|استكشف الدوريات|شاهد جميع المباريات|دورياتنا|منافسة فردية|فرق من ثلاثة لاعبين|منافسة الأندية|اختر الدوري|اللاعب|النقاط|إحصائيات اللاعبين|قائمة الأندية|العودة إلى الصفحة الرئيسية|المضيف|الضيف|مجدول|لا توجد نتائج متاحة حالياً.|لا يوجد جدول مباريات رسمي.|لا توجد جداول ترتيب متاحة.|لا توجد إحصائيات للاعبين.|لم تُنشر أي أندية بعد.|لا توجد أخبار رسمية.|البث المباشر والإعادات|حول Swiss NHL League|جميع عمليات البث الرسمية للدوري وإعادات المباريات المتاحة.|دوري الرياضات الإلكترونية للعبة NHL 27. العب بنظام 1vs1 و3vs3 و6vs6. تابع النتائج والأندية وجداول المباريات والبث الرسمي على Twitch.|تأسس دوري Swiss NHL League عام 2022 وينظم مسابقات هوكي الجليد عبر الإنترنت في NHL 27 بنظام 1vs1 و3vs3 و6vs6.|لا توجد عمليات بث رسمية على Twitch أو إعادات متاحة.|النادي|م|ن|عدد اللاعبين النشطين: {count}|جارٍ تحميل النتائج|الدولة غير محددة|شعار النادي|نادٍ بلا اسم|تم التأكيد رسمياً|مسجل|لم يتم إعداد قناة Twitch.|عرض بحجم أكبر|سيتم عرض جدول المباريات الرسمي هنا.|سيتم نشر الأخبار الرسمية هنا.|يتطلب Twitch موقعاً إلكترونياً منشوراً.`,

ja:`ログイン|新規登録|ホーム|ライブセンター|リーグ|試合日程|順位表|クラブ|統計|ニュース|私たちについて|リーグを見る|すべての試合を見る|私たちのリーグ|個人競技|3人チーム|クラブ対抗戦|リーグを選択|選手|ポイント|選手統計|クラブ一覧|ホームに戻る|ホーム|アウェイ|予定|現在利用可能な試合結果はありません。|公式試合日程はまだありません。|順位表はまだありません。|選手統計はまだありません。|公開されたクラブはまだありません。|公式ニュースはまだありません。|ライブ配信とリプレイ|Swiss NHL Leagueについて|リーグの公式配信と視聴可能な試合リプレイ。|NHL 27のeスポーツリーグ。1vs1、3vs3、6vs6でプレイし、試合結果、クラブ、試合日程、公式Twitch配信をチェックしましょう。|Swiss NHL Leagueは2022年に設立され、NHL 27で1vs1、3vs3、6vs6のオンラインアイスホッケー大会を開催しています。|利用可能な公式Twitch配信やリプレイはありません。|クラブ|試合数|勝点|アクティブ選手：{count}人|試合結果を読み込み中|国未指定|クラブロゴ|名称未設定のクラブ|公式承認済み|登録済み|Twitchチャンネルが設定されていません。|拡大表示|公式試合日程はここに表示されます。|公式ニュースはここに掲載されます。|Twitchには公開済みのウェブサイトが必要です。`,

ko:`로그인|회원가입|홈|라이브 센터|리그|경기 일정|순위표|클럽|통계|뉴스|소개|리그 둘러보기|모든 경기 보기|우리 리그|개인 경기|3인 팀|클럽 대항전|리그 선택|선수|포인트|선수 통계|클럽 목록|홈으로 돌아가기|홈|원정|예정|현재 이용 가능한 경기 결과가 없습니다.|공식 경기 일정이 아직 없습니다.|순위표가 아직 없습니다.|선수 통계가 아직 없습니다.|공개된 클럽이 아직 없습니다.|공식 뉴스가 없습니다.|라이브 방송 및 다시보기|Swiss NHL League 소개|모든 공식 리그 방송 및 이용 가능한 경기 다시보기.|NHL 27 e스포츠 리그입니다. 1vs1, 3vs3, 6vs6으로 플레이하고 경기 결과, 클럽, 일정 및 공식 Twitch 방송을 확인하세요.|Swiss NHL League는 2022년에 설립되었으며 NHL 27에서 1vs1, 3vs3, 6vs6 온라인 아이스하키 대회를 개최합니다.|이용 가능한 공식 Twitch 방송이나 다시보기가 없습니다.|클럽|경기|승점|활동 선수 {count}명|경기 결과 불러오는 중|국가 미지정|클럽 로고|이름 없는 클럽|공식 승인됨|등록됨|Twitch 채널이 설정되지 않았습니다.|크게 보기|공식 경기 일정이 여기에 표시됩니다.|공식 뉴스가 여기에 게시됩니다.|Twitch에는 공개된 웹사이트가 필요합니다.`,

"zh-Hans":`登录|注册|首页|直播中心|联赛|赛程|积分榜|俱乐部|统计|新闻|关于我们|探索联赛|观看所有比赛|我们的联赛|个人比赛|三人队伍|俱乐部比赛|选择联赛|球员|积分|球员统计|俱乐部列表|返回首页|主场|客场|已安排|目前没有可用的比赛结果。|暂无官方赛程。|暂无积分榜。|暂无球员统计。|尚未发布任何俱乐部。|暂无官方新闻。|直播与回放|关于 Swiss NHL League|所有官方联赛直播和可用的比赛回放。|NHL 27 电子竞技联赛。参加 1vs1、3vs3 和 6vs6 比赛，关注比赛结果、俱乐部、赛程及官方 Twitch 直播。|Swiss NHL League 成立于 2022 年，在 NHL 27 中组织 1vs1、3vs3 和 6vs6 在线冰球比赛。|目前没有可用的官方 Twitch 直播或回放。|俱乐部|场次|积分|{count} 名活跃球员|正在加载比赛结果|未指定国家|俱乐部标志|未命名俱乐部|官方确认|已注册|尚未设置 Twitch 频道。|放大查看|官方赛程将在此显示。|官方新闻将在此发布。|Twitch 需要已发布的网站。`,

"zh-Hant":`登入|註冊|首頁|直播中心|聯賽|賽程|積分榜|俱樂部|統計|新聞|關於我們|探索聯賽|觀看所有比賽|我們的聯賽|個人比賽|三人隊伍|俱樂部比賽|選擇聯賽|球員|積分|球員統計|俱樂部列表|返回首頁|主場|客場|已安排|目前沒有可用的比賽結果。|暫無官方賽程。|暫無積分榜。|暫無球員統計。|尚未發布任何俱樂部。|暫無官方新聞。|直播與重播|關於 Swiss NHL League|所有官方聯賽直播和可用的比賽重播。|NHL 27 電子競技聯賽。參加 1vs1、3vs3 和 6vs6 比賽，關注比賽結果、俱樂部、賽程及官方 Twitch 直播。|Swiss NHL League 成立於 2022 年，在 NHL 27 中舉辦 1vs1、3vs3 和 6vs6 線上冰球比賽。|目前沒有可用的官方 Twitch 直播或重播。|俱樂部|場次|積分|{count} 名活躍球員|正在載入比賽結果|未指定國家|俱樂部標誌|未命名俱樂部|官方確認|已註冊|尚未設定 Twitch 頻道。|放大檢視|官方賽程將在此顯示。|官方新聞將在此發布。|Twitch 需要已發布的網站。`,

is:`Innskráning|Nýskráning|Forsíða|Beinar útsendingar|Deildir|Leikjadagskrá|Stöðutöflur|Félög|Tölfræði|Fréttir|Um okkur|Skoða deildir|Horfa á alla leiki|Deildirnar okkar|Einstaklingskeppni|Þriggja manna lið|Félagakeppni|Velja deild|Leikmaður|Stig|Tölfræði leikmanna|Yfirlit félaga|Til baka á forsíðu|Heima|Úti|ÁÆTLAÐ|Engin úrslit tiltæk.|Engin opinber leikjadagskrá tiltæk.|Engar stöðutöflur tiltækar.|Engin leikmannatölfræði tiltæk.|Engin félög birt enn.|Engar opinberar fréttir.|Beinar útsendingar og endursýningar|Um Swiss NHL League|Allar opinberar útsendingar deildarinnar og tiltækar endursýningar leikja.|Rafíþróttadeildin fyrir NHL 27. Spilaðu 1vs1, 3vs3 og 6vs6. Fylgstu með úrslitum, félögum, leikjadagskrám og opinberum Twitch-útsendingum.|Swiss NHL League var stofnuð árið 2022 og skipuleggur íshokkíkeppnir á netinu í NHL 27 í leikformunum 1vs1, 3vs3 og 6vs6.|Engar opinberar Twitch-útsendingar eða endursýningar tiltækar.|Félag|L|S|{count} virkir leikmenn|Hleð úrslitum|Land ekki tilgreint|Merki félags|Nafnlaust félag|Opinberlega staðfest|Skráð|Engin Twitch-rás stillt.|Stækka mynd|Opinber leikjadagskrá verður birt hér.|Opinberar fréttir verða birtar hér.|Twitch krefst birtrar vefsíðu.`
};

const expected=[
"de","en","fr","it","rm","es",
"pt","fi","sv","no","da","cs",
"sk","pl","nl","lv","lt","et",
"uk","ru","hu","sl","hr","sr",
"bs","sq","ro","bg","el","tr",
"ar","ja","ko","zh-Hans","zh-Hant","is"
];

const icons={
"Unsere Ligen":"🏆 ",
"Spielplan":"📅 ",
"Tabellen":"📊 ",
"Spielerstatistiken":"🥅 ",
"Clubübersicht":"🛡️ ",
"Live-Streams & Replays":"📺 "
};

const dictionaries=Object.create(null);
const results=[];
const normalize=v=>String(v??"").replace(/\s+/g," ").trim();
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);

for(const code of expected){
const values=(packs[code]||"").split("|").map(v=>v.trim());
const valid=values.length===keys.length&&values.every(Boolean);

if(!valid){
results.push({language:code,result:"FAIL",expected:keys.length,actual:values.length});
continue;
}

const d=Object.create(null);

keys.forEach((key,i)=>{
d[key]=values[i];
if(icons[key])d[icons[key]+key]=icons[key]+values[i];
});

if(!d["{count} aktive Spieler"].includes("{count}")){
results.push({language:code,result:"FAIL"});
continue;
}

dictionaries[code]=d;
results.push({language:code,result:"PASS",entries:Object.keys(d).length});
}

const pass=results.filter(r=>r.result==="PASS").length;
const fail=results.length-pass;

window.SNHL_WORLD_TEST={
version:"20ZF.15",
expectedLanguages:36,
languages:pass,
baseTranslationsPerLanguage:keys.length,
translations:Object.values(dictionaries).reduce((s,d)=>s+Object.keys(d).length,0),
pass,
fail,
percent:Math.round(pass/36*100),
structureValid:pass===36&&fail===0,
completeWebsiteTranslation:false,
results
};

console.table(results);
console.log(window.SNHL_WORLD_TEST);

if(!dictionaries.de)throw new Error("German dictionary missing");

window.SNHL_TRANSLATIONS=dictionaries;

const originals=new WeakMap();
const attributeOriginals=new WeakMap();

let selectedLanguage="de";
let observer=null;
let scheduled=false;

function getDictionary(){
return dictionaries[selectedLanguage]||dictionaries.de;
}

function translate(value){
const original=String(value??"");
if(selectedLanguage==="de")return original;

const key=normalize(original);
const d=getDictionary();

if(has(d,key))return d[key];

const count=key.match(/^(\d+) aktive Spieler$/);

if(count&&d["{count} aktive Spieler"]){
return d["{count} aktive Spieler"].replace("{count}",count[1]);
}

return original;
}

function excluded(element){
return !element||Boolean(element.closest(
"script,style,textarea,input,"+
"[contenteditable],[data-no-translate],"+
'[translate="no"],'+
"#snhlLanguageDialog,#snhlLanguageChange,"+
"#clubList .club strong,"+
"#playerStats td:nth-child(2),"+
"#standings td:nth-child(2),"+
"#scoreboard .teams span,"+
"#newsList article,#videoList article h3"
));
}

function translateNode(node){
if(excluded(node.parentElement))return;

const current=node.nodeValue||"";
if(!normalize(current))return;

const previous=originals.get(node);
const source=previous&&current===previous.rendered
?previous.original:current;

let rendered=source;

if(selectedLanguage!=="de"){
const translated=translate(source);

if(translated!==source){
rendered=(source.match(/^\s*/)?.[0]||"")
+translated.trim()
+(source.match(/\s*$/)?.[0]||"");
}
}

originals.set(node,{original:source,rendered});

if(current!==rendered)node.nodeValue=rendered;
}

function translateAttributes(element){
if(excluded(element))return;

let records=attributeOriginals.get(element);

if(!records){
records=Object.create(null);
attributeOriginals.set(element,records);
}

for(const name of ["aria-label","alt","title"]){

if(!element.hasAttribute(name)){
delete records[name];
continue;
}

const current=element.getAttribute(name);
const previous=records[name];

const source=previous&&current===previous.rendered
?previous.original:current;

const rendered=translate(source);

records[name]={original:source,rendered};

if(current!==rendered)element.setAttribute(name,rendered);
}
}

function translatePage(){
if(!document.body)return;

observer?.disconnect();

try{
const walker=document.createTreeWalker(
document.body,NodeFilter.SHOW_TEXT
);

let node;

while((node=walker.nextNode())){
translateNode(node);
}

document.querySelectorAll(
"[aria-label],[alt],[title]"
).forEach(translateAttributes);

}finally{
observer?.observe(document.body,{
childList:true,
subtree:true,
characterData:true,
attributes:true,
attributeFilter:["aria-label","alt","title"]
});
}
}

function refresh(){
if(scheduled)return;
scheduled=true;

queueMicrotask(()=>{
scheduled=false;
translatePage();
});
}

function setLanguage(code){
selectedLanguage=has(dictionaries,code)?code:"de";
refresh();
}

function registerLanguage(code,translations){
if(code==="de"||
!expected.includes(code)||
!translations||
typeof translations!=="object"||
Array.isArray(translations))return false;

const d=Object.assign(Object.create(null),dictionaries[code]);

for(const [key,value] of Object.entries(translations)){
if(typeof value==="string"&&value.trim()){
d[normalize(key)]=value.trim();
}
}

dictionaries[code]=d;

if(selectedLanguage===code)refresh();

return true;
}

function getStatus(){
return {
version:"20ZF.15",
selectedLanguage,
supportedLanguages:expected.length,
installedLanguages:Object.keys(dictionaries),
activeTranslations:Object.keys(getDictionary()).length,
dictionaryAvailable:has(dictionaries,selectedLanguage),
completeWebsiteTranslation:false
};
}

function installStyle(){
if(document.getElementById("snhlInternationalStyle"))return;

const style=document.createElement("style");
style.id="snhlInternationalStyle";

style.textContent=`
html[dir="rtl"] .hero h1,
html[dir="rtl"] .eyebrow,
html[dir="rtl"] .tag,
html[dir="rtl"] footer,
html[dir="rtl"] #live .heading h2,
html[dir="rtl"] .stream-preview strong{
direction:ltr;
unicode-bidi:isolate;
}
html[dir="rtl"] th,
html[dir="rtl"] td{
text-align:right;
}
header .actions{
flex-wrap:wrap;
}
.hero p,.empty,.muted,.video-item{
overflow-wrap:anywhere;
}
.btn{
white-space:normal;
}
`;

document.head.appendChild(style);
}

window.SNHL_I18N=Object.freeze({
registerLanguage,
getStatus,
translate,
refresh
});

function initialize(){
installStyle();

observer=new MutationObserver(refresh);

setLanguage(document.documentElement.lang||"de");

window.addEventListener(
"snhl:language-changed",
()=>setLanguage(document.documentElement.lang||"de")
);

window.addEventListener(
"snhl:translations-updated",
refresh
);
}

if(document.readyState==="loading"){
document.addEventListener(
"DOMContentLoaded",initialize,{once:true}
);
}else{
initialize();
}

})();

