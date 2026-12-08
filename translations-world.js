/* SWISS NHL LEAGUE
   Schritt 20ZF.14
   Zentrales Sprachsystem
   36 Sprachen
*/

(() => {
  "use strict";

  const keys = [
    "Login",
    "Registrieren",
    "Home",
    "Live Center",
    "Ligen",
    "Spielplan",
    "Tabellen",
    "Clubs",
    "Statistiken",
    "News",
    "Über uns",
    "Ligen entdecken",
    "Alle Spiele ansehen",
    "Unsere Ligen",
    "Einzelwettbewerb",
    "Dreier-Teams",
    "Club-Wettbewerb",
    "Liga auswählen",
    "Spieler",
    "Punkte",
    "Spielerstatistiken",
    "Clubübersicht",
    "Zurück zur Startseite",
    "Heim",
    "Gast",
    "GEPLANT"
  ];

  const languages = {

    de: keys.join("|"),

    en: "Login|Register|Home|Live Center|Leagues|Schedule|Standings|Clubs|Statistics|News|About us|Explore leagues|View all games|Our leagues|Individual competition|Three-player teams|Club competition|Select league|Player|Points|Player statistics|Club overview|Back to homepage|Home|Away|SCHEDULED",

    fr: "Connexion|S’inscrire|Accueil|Centre en direct|Ligues|Calendrier|Classements|Clubs|Statistiques|Actualités|À propos|Découvrir les ligues|Voir tous les matchs|Nos ligues|Compétition individuelle|Équipes de trois joueurs|Compétition de clubs|Choisir une ligue|Joueur|Points|Statistiques des joueurs|Liste des clubs|Retour à l’accueil|Domicile|Extérieur|PLANIFIÉ",

    it: "Accedi|Registrati|Home|Centro live|Leghe|Calendario|Classifiche|Club|Statistiche|Notizie|Chi siamo|Scopri le leghe|Guarda tutte le partite|Le nostre leghe|Competizione individuale|Squadre di tre giocatori|Competizione tra club|Seleziona la lega|Giocatore|Punti|Statistiche dei giocatori|Elenco dei club|Torna alla pagina iniziale|Casa|Ospite|PROGRAMMATO",

    rm: "S'annunziar|Sa registrar|Pagina iniziala|Center live|Ligas|Plan da gieus|Tabellas|Clubs|Statisticas|Novitads|Davart nus|Scuvrir las ligas|Guardar tut ils gieus|Nossas ligas|Concurrenza individuala|Equipas da trais giugaders|Concurrenza da clubs|Tscherner ina liga|Giugader|Puncts|Statisticas dals giugaders|Survista dals clubs|Enavos a la pagina iniziala|Da chasa|Hosp|PLANISÀ",

    es: "Iniciar sesión|Registrarse|Inicio|Centro en directo|Ligas|Calendario|Clasificaciones|Clubes|Estadísticas|Noticias|Sobre nosotros|Explorar las ligas|Ver todos los partidos|Nuestras ligas|Competición individual|Equipos de tres jugadores|Competición de clubes|Seleccionar liga|Jugador|Puntos|Estadísticas de jugadores|Lista de clubes|Volver al inicio|Local|Visitante|PROGRAMADO",

    pt: "Entrar|Registar|Início|Centro ao vivo|Ligas|Calendário|Classificações|Clubes|Estatísticas|Notícias|Sobre nós|Explorar ligas|Ver todos os jogos|As nossas ligas|Competição individual|Equipas de três jogadores|Competição de clubes|Selecionar liga|Jogador|Pontos|Estatísticas dos jogadores|Lista de clubes|Voltar à página inicial|Casa|Visitante|AGENDADO",

    fi: "Kirjaudu|Rekisteröidy|Etusivu|Live-keskus|Liigat|Otteluohjelma|Sarjataulukot|Seurat|Tilastot|Uutiset|Tietoa meistä|Tutustu liigoihin|Katso kaikki ottelut|Liigamme|Yksilökilpailu|Kolmen pelaajan joukkueet|Seurakilpailu|Valitse liiga|Pelaaja|Pisteet|Pelaajatilastot|Seurat|Takaisin etusivulle|Koti|Vieras|SUUNNITELTU",

    sv: "Logga in|Registrera|Startsida|Livecenter|Ligor|Spelschema|Tabeller|Klubbar|Statistik|Nyheter|Om oss|Utforska ligorna|Se alla matcher|Våra ligor|Individuell tävling|Tremannalag|Klubbtävling|Välj liga|Spelare|Poäng|Spelarstatistik|Klubböversikt|Tillbaka till startsidan|Hemma|Borta|PLANERAD",

    no: "Logg inn|Registrer deg|Hjem|Livesenter|Ligaer|Kampoppsett|Tabeller|Klubber|Statistikk|Nyheter|Om oss|Utforsk ligaene|Se alle kamper|Våre ligaer|Individuell konkurranse|Tremannslag|Klubbkonkurranse|Velg liga|Spiller|Poeng|Spillerstatistikk|Klubboversikt|Tilbake til forsiden|Hjemme|Borte|PLANLAGT",

    da: "Log ind|Registrer dig|Forside|Livecenter|Ligaer|Kampprogram|Stillinger|Klubber|Statistik|Nyheder|Om os|Udforsk ligaerne|Se alle kampe|Vores ligaer|Individuel konkurrence|Tremandshold|Klubkonkurrence|Vælg liga|Spiller|Point|Spillerstatistik|Kluboversigt|Tilbage til forsiden|Hjemme|Ude|PLANLAGT",

    cs: "Přihlásit se|Registrovat se|Úvod|Živé centrum|Ligy|Rozpis zápasů|Tabulky|Kluby|Statistiky|Novinky|O nás|Prozkoumat ligy|Zobrazit všechny zápasy|Naše ligy|Individuální soutěž|Tříčlenné týmy|Klubová soutěž|Vybrat ligu|Hráč|Body|Statistiky hráčů|Přehled klubů|Zpět na úvodní stránku|Domácí|Hosté|NAPLÁNOVÁNO",

    sk: "Prihlásiť sa|Registrovať sa|Domov|Live centrum|Ligy|Rozpis zápasov|Tabuľky|Kluby|Štatistiky|Novinky|O nás|Preskúmať ligy|Zobraziť všetky zápasy|Naše ligy|Individuálna súťaž|Trojčlenné tímy|Klubová súťaž|Vybrať ligu|Hráč|Body|Štatistiky hráčov|Prehľad klubov|Späť na úvodnú stránku|Domáci|Hostia|NAPLÁNOVANÉ",

    pl: "Zaloguj się|Zarejestruj się|Strona główna|Centrum na żywo|Ligi|Terminarz|Tabele|Kluby|Statystyki|Aktualności|O nas|Odkryj ligi|Zobacz wszystkie mecze|Nasze ligi|Rozgrywki indywidualne|Drużyny trzyosobowe|Rozgrywki klubowe|Wybierz ligę|Zawodnik|Punkty|Statystyki zawodników|Lista klubów|Powrót do strony głównej|Gospodarze|Goście|ZAPLANOWANO",

    nl: "Inloggen|Registreren|Home|Livecentrum|Competities|Wedstrijdschema|Standen|Clubs|Statistieken|Nieuws|Over ons|Ontdek de competities|Bekijk alle wedstrijden|Onze competities|Individuele competitie|Teams van drie spelers|Clubcompetitie|Selecteer competitie|Speler|Punten|Spelersstatistieken|Cluboverzicht|Terug naar de startpagina|Thuis|Uit|GEPLAND",

    lv: "Pieteikties|Reģistrēties|Sākums|Tiešraides centrs|Līgas|Spēļu grafiks|Tabulas|Klubi|Statistika|Jaunumi|Par mums|Iepazīt līgas|Skatīt visas spēles|Mūsu līgas|Individuālās sacensības|Trīs spēlētāju komandas|Klubu sacensības|Izvēlēties līgu|Spēlētājs|Punkti|Spēlētāju statistika|Klubu pārskats|Atgriezties sākumlapā|Mājinieki|Viesi|PLĀNOTS",

    lt: "Prisijungti|Registruotis|Pradžia|Tiesioginių transliacijų centras|Lygos|Tvarkaraštis|Turnyrinės lentelės|Klubai|Statistika|Naujienos|Apie mus|Atrasti lygas|Žiūrėti visas rungtynes|Mūsų lygos|Individualios varžybos|Trijų žaidėjų komandos|Klubų varžybos|Pasirinkti lygą|Žaidėjas|Taškai|Žaidėjų statistika|Klubų apžvalga|Grįžti į pradžią|Namai|Svečiai|SUPLANUOTA",

    et: "Logi sisse|Registreeru|Avaleht|Otseülekannete keskus|Liigad|Mängukava|Tabelid|Klubid|Statistika|Uudised|Meist|Avasta liigad|Vaata kõiki mänge|Meie liigad|Individuaalvõistlus|Kolmeliikmelised võistkonnad|Klubivõistlus|Vali liiga|Mängija|Punktid|Mängijate statistika|Klubide ülevaade|Tagasi avalehele|Kodu|Võõrsil|PLANEERITUD",

    uk: "Увійти|Зареєструватися|Головна|Центр трансляцій|Ліги|Розклад|Турнірні таблиці|Клуби|Статистика|Новини|Про нас|Переглянути ліги|Дивитися всі матчі|Наші ліги|Індивідуальні змагання|Команди з трьох гравців|Клубні змагання|Вибрати лігу|Гравець|Очки|Статистика гравців|Огляд клубів|Повернутися на головну|Господарі|Гості|ЗАПЛАНОВАНО",

    ru: "Войти|Регистрация|Главная|Центр трансляций|Лиги|Расписание|Турнирные таблицы|Клубы|Статистика|Новости|О нас|Посмотреть лиги|Смотреть все матчи|Наши лиги|Индивидуальное соревнование|Команды из трёх игроков|Клубные соревнования|Выбрать лигу|Игрок|Очки|Статистика игроков|Обзор клубов|Вернуться на главную|Хозяева|Гости|ЗАПЛАНИРОВАНО",

    hu: "Bejelentkezés|Regisztráció|Kezdőlap|Élő központ|Ligák|Mérkőzésprogram|Tabellák|Klubok|Statisztikák|Hírek|Rólunk|Ligák felfedezése|Összes mérkőzés megtekintése|Ligáink|Egyéni verseny|Háromfős csapatok|Klubverseny|Liga kiválasztása|Játékos|Pontok|Játékosstatisztikák|Klubok áttekintése|Vissza a kezdőlapra|Hazai|Vendég|TERVEZETT",

    sl: "Prijava|Registracija|Domov|Center v živo|Lige|Razpored tekem|Lestvice|Klubi|Statistika|Novice|O nas|Razišči lige|Oglej si vse tekme|Naše lige|Posamično tekmovanje|Tričlanske ekipe|Klubsko tekmovanje|Izberi ligo|Igralec|Točke|Statistika igralcev|Pregled klubov|Nazaj na začetno stran|Domači|Gostje|NAČRTOVANO",

    hr: "Prijava|Registracija|Početna|Centar uživo|Lige|Raspored utakmica|Ljestvice|Klubovi|Statistika|Novosti|O nama|Istraži lige|Pogledaj sve utakmice|Naše lige|Pojedinačno natjecanje|Tročlane ekipe|Klupsko natjecanje|Odaberi ligu|Igrač|Bodovi|Statistika igrača|Pregled klubova|Povratak na početnu|Domaćin|Gost|PLANIRANO",

    sr: "Пријава|Регистрација|Почетна|Центар уживо|Лиге|Распоред утакмица|Табеле|Клубови|Статистика|Вести|О нама|Истражи лиге|Погледај све утакмице|Наше лиге|Појединачно такмичење|Трочлане екипе|Клупско такмичење|Изабери лигу|Играч|Бодови|Статистика играча|Преглед клубова|Повратак на почетну|Домаћин|Гост|ПЛАНИРАНО",

    bs: "Prijava|Registracija|Početna|Centar uživo|Lige|Raspored utakmica|Tabele|Klubovi|Statistika|Vijesti|O nama|Istraži lige|Pogledaj sve utakmice|Naše lige|Pojedinačno takmičenje|Tročlane ekipe|Klupsko takmičenje|Odaberi ligu|Igrač|Bodovi|Statistika igrača|Pregled klubova|Povratak na početnu|Domaćin|Gost|PLANIRANO",

    sq: "Hyr|Regjistrohu|Kryefaqja|Qendra drejtpërdrejt|Ligat|Orari i ndeshjeve|Renditjet|Klubet|Statistikat|Lajmet|Rreth nesh|Zbulo ligat|Shiko të gjitha ndeshjet|Ligat tona|Gara individuale|Ekipe me tre lojtarë|Gara e klubeve|Zgjidh ligën|Lojtari|Pikët|Statistikat e lojtarëve|Lista e klubeve|Kthehu në kryefaqe|Vendas|Mysafir|PLANIFIKUAR",

    ro: "Autentificare|Înregistrare|Acasă|Centru live|Ligi|Programul meciurilor|Clasamente|Cluburi|Statistici|Știri|Despre noi|Explorează ligile|Vezi toate meciurile|Ligile noastre|Competiție individuală|Echipe de trei jucători|Competiție între cluburi|Selectează liga|Jucător|Puncte|Statisticile jucătorilor|Lista cluburilor|Înapoi la pagina principală|Gazde|Oaspeți|PROGRAMAT",

    bg: "Вход|Регистрация|Начало|Център на живо|Лиги|График на мачовете|Класирания|Клубове|Статистика|Новини|За нас|Разгледай лигите|Гледай всички мачове|Нашите лиги|Индивидуално състезание|Отбори от трима играчи|Клубно състезание|Избери лига|Играч|Точки|Статистика на играчите|Преглед на клубовете|Обратно към началото|Домакин|Гост|ПЛАНИРАНО",

    el: "Σύνδεση|Εγγραφή|Αρχική|Κέντρο ζωντανών μεταδόσεων|Λίγκες|Πρόγραμμα αγώνων|Βαθμολογίες|Σύλλογοι|Στατιστικά|Νέα|Σχετικά με εμάς|Ανακάλυψε τις λίγκες|Δες όλους τους αγώνες|Οι λίγκες μας|Ατομικός διαγωνισμός|Ομάδες τριών παικτών|Διαγωνισμός συλλόγων|Επιλογή λίγκας|Παίκτης|Πόντοι|Στατιστικά παικτών|Επισκόπηση συλλόγων|Επιστροφή στην αρχική|Γηπεδούχος|Φιλοξενούμενος|ΠΡΟΓΡΑΜΜΑΤΙΣΜΕΝΟ",

    tr: "Giriş yap|Kayıt ol|Ana sayfa|Canlı yayın merkezi|Ligler|Maç programı|Puan durumları|Kulüpler|İstatistikler|Haberler|Hakkımızda|Ligleri keşfet|Tüm maçları izle|Liglerimiz|Bireysel yarışma|Üç kişilik takımlar|Kulüp yarışması|Lig seç|Oyuncu|Puanlar|Oyuncu istatistikleri|Kulüp listesi|Ana sayfaya dön|Ev sahibi|Deplasman|PLANLANDI",

    ar: "تسجيل الدخول|إنشاء حساب|الرئيسية|مركز البث المباشر|الدوريات|جدول المباريات|الترتيب|الأندية|الإحصائيات|الأخبار|من نحن|استكشف الدوريات|شاهد جميع المباريات|دورياتنا|منافسة فردية|فرق من ثلاثة لاعبين|منافسة الأندية|اختر الدوري|اللاعب|النقاط|إحصائيات اللاعبين|قائمة الأندية|العودة إلى الصفحة الرئيسية|المضيف|الضيف|مجدول",

    ja: "ログイン|新規登録|ホーム|ライブセンター|リーグ|試合日程|順位表|クラブ|統計|ニュース|私たちについて|リーグを見る|すべての試合を見る|私たちのリーグ|個人競技|3人チーム|クラブ対抗戦|リーグを選択|選手|ポイント|選手統計|クラブ一覧|ホームに戻る|ホーム|アウェイ|予定",

    ko: "로그인|회원가입|홈|라이브 센터|리그|경기 일정|순위표|클럽|통계|뉴스|소개|리그 둘러보기|모든 경기 보기|우리 리그|개인 경기|3인 팀|클럽 대항전|리그 선택|선수|포인트|선수 통계|클럽 목록|홈으로 돌아가기|홈|원정|예정",

    "zh-Hans": "登录|注册|首页|直播中心|联赛|赛程|积分榜|俱乐部|统计|新闻|关于我们|探索联赛|观看所有比赛|我们的联赛|个人比赛|三人队伍|俱乐部比赛|选择联赛|球员|积分|球员统计|俱乐部列表|返回首页|主场|客场|已安排",

    "zh-Hant": "登入|註冊|首頁|直播中心|聯賽|賽程|積分榜|俱樂部|統計|新聞|關於我們|探索聯賽|觀看所有比賽|我們的聯賽|個人比賽|三人隊伍|俱樂部比賽|選擇聯賽|球員|積分|球員統計|俱樂部列表|返回首頁|主場|客場|已安排",

    is: "Innskráning|Nýskráning|Forsíða|Beinar útsendingar|Deildir|Leikjadagskrá|Stöðutöflur|Félög|Tölfræði|Fréttir|Um okkur|Skoða deildir|Horfa á alla leiki|Deildirnar okkar|Einstaklingskeppni|Þriggja manna lið|Félagakeppni|Velja deild|Leikmaður|Stig|Tölfræði leikmanna|Yfirlit félaga|Til baka á forsíðu|Heima|Úti|ÁÆTLAÐ"

  };

  const englishExtra = {

    "Die E-Sport-Liga für NHL 27. Spiele in 1vs1, 3vs3 und 6vs6. Verfolge Ergebnisse, Clubs, Spielpläne und offizielle Twitch-Übertragungen.":
      "The esports league for NHL 27. Play 1vs1, 3vs3 and 6vs6. Follow results, clubs, schedules and official Twitch broadcasts.",

    "Spielstände werden geladen":
      "Loading scores",

    "Aktuell keine Spielstände verfügbar.":
      "No scores currently available.",

    "📺 Live-Streams & Replays":
      "📺 Live streams & replays",

    "Alle offiziellen Liga-Streams und verfügbaren Match-Replays.":
      "All official league streams and available match replays.",

    "Der offizielle Spielplan wird hier angezeigt.":
      "The official schedule will be displayed here.",

    "Noch kein offizieller Spielplan verfügbar.":
      "No official schedule available yet.",

    "Club":"Club",

    "Sp.":"GP",

    "Pts.":"Pts.",

    "Noch keine Tabelle verfügbar.":
      "No standings available yet.",

    "Noch keine Spielerstatistiken verfügbar.":
      "No player statistics available yet.",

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
      "Founded in 2022, the Swiss NHL League organizes online ice hockey competitions in NHL 27 with 1vs1, 3vs3 and 6vs6.",

    "Live-Streams & Replays":
      "Live streams & replays",

    "Kein Twitch-Kanal hinterlegt.":
      "No Twitch channel configured.",

    "Twitch benötigt eine veröffentlichte Website.":
      "Twitch requires a published website.",

    "Aktuell keine offiziellen Twitch-Streams oder Replays verfügbar.":
      "No official Twitch streams or replays currently available.",

    "Gross ansehen":
      "View larger",

    "{count} aktive Spieler":
      "{count} active players"

  };

  const icons = {

    "Unsere Ligen":"🏆 ",
    "Spielplan":"📅 ",
    "Tabellen":"📊 ",
    "Spielerstatistiken":"🥅 ",
    "Clubübersicht":"🛡️ "

  };

  const dictionaries =
    Object.create(null);

  const results = [];

  function normalize(value){

    return String(value ?? "")
      .replace(/\s+/g," ")
      .trim();

  }

  for(const [code,source] of
    Object.entries(languages)){

    const values =
      source.split("|").map(
        value => value.trim()
      );

    const valid =
      values.length === keys.length &&
      values.every(value =>
        value.length > 0
      );

    if(!valid){

      results.push({

        language:code,
        result:"FAIL",
        expected:keys.length,
        actual:values.length

      });

      continue;

    }

    const dictionary =
      Object.create(null);

    keys.forEach((key,index)=>{

      dictionary[key] =
        values[index];

      if(icons[key]){

        dictionary[icons[key]+key] =
          icons[key]+values[index];

      }

    });

    dictionaries[code] =
      dictionary;

    results.push({

      language:code,
      result:"PASS"

    });

  }

  if(

    Object.keys(dictionaries).length !== 36 ||

    results.some(
      item => item.result === "FAIL"
    )

  ){

    console.table(results);

    console.error(
      "SNHL: Sprachpaket unvollstaendig."
    );

    return;

  }

  Object.assign(
    dictionaries.en,
    englishExtra
  );

  for(const key of
    Object.keys(englishExtra)){

    dictionaries.de[key] = key;

  }

  window.SNHL_TRANSLATIONS =
    dictionaries;

  const supportedLanguages =
    new Set(
      Object.keys(dictionaries)
    );

  const originals =
    new WeakMap();

  const attributeOriginals =
    new WeakMap();

  let selectedLanguage = "de";

  let scheduled = false;

  let observer = null;

  function getDictionary(){

    return dictionaries[
      selectedLanguage
    ] || dictionaries.de;

  }

  function translate(value){

    const original =
      String(value ?? "");

    if(selectedLanguage === "de"){

      return original;

    }

    const key =
      normalize(original);

    const dictionary =
      getDictionary();

    if(

      Object.prototype.hasOwnProperty.call(
        dictionary,
        key
      )

    ){

      return dictionary[key];

    }

    const playerCount =
      key.match(
        /^(\d+) aktive Spieler$/
      );

    if(

      playerCount &&
      dictionary[
        "{count} aktive Spieler"
      ]

    ){

      return dictionary[
        "{count} aktive Spieler"
      ].replace(
        "{count}",
        playerCount[1]
      );

    }

    return original;

  }

  function excluded(element){

    if(!element){

      return true;

    }

    return Boolean(

      element.closest(

        "script,style,textarea,input,"+

        "[contenteditable]," +

        "[data-no-translate]," +

        '[translate="no"],' +

        "#snhlLanguageDialog," +

        "#snhlLanguageChange," +

        "#clubList .club strong," +

        "#playerStats tbody tr td:nth-child(2)," +

        "#standings tbody tr td:nth-child(2)," +

        "#scoreboard .teams span," +

        "#newsList article," +

        "#videoList article h3"

      )

    );

  }

  function translateTextNode(node){

    if(

      !node ||
      excluded(node.parentElement)

    ){

      return;

    }

    const current =
      node.nodeValue || "";

    if(!normalize(current)){

      return;

    }

    const previous =
      originals.get(node);

    const source =

      previous &&
      current === previous.rendered

        ? previous.original

        : current;

    let rendered = source;

    if(selectedLanguage !== "de"){

      const translated =
        translate(source);

      if(translated !== source){

        const leading =
          source.match(/^\s*/)?.[0] || "";

        const trailing =
          source.match(/\s*$/)?.[0] || "";

        rendered =
          leading +
          translated.trim() +
          trailing;

      }

    }

    originals.set(node,{

      original:source,
      rendered:rendered

    });

    if(current !== rendered){

      node.nodeValue = rendered;

    }

  }

  function translateAttributes(element){

    if(excluded(element)){

      return;

    }

    const attributes = [

      "aria-label",
      "alt",
      "title"

    ];

    let records =
      attributeOriginals.get(
        element
      );

    if(!records){

      records =
        Object.create(null);

      attributeOriginals.set(
        element,
        records
      );

    }

    for(const attribute of
      attributes){

      if(

        !element.hasAttribute(
          attribute
        )

      ){

        continue;

      }

      const current =
        element.getAttribute(
          attribute
        );

      const previous =
        records[attribute];

      const source =

        previous &&
        current === previous.rendered

          ? previous.original

          : current;

      const rendered =
        translate(source);

      records[attribute] = {

        original:source,
        rendered:rendered

      };

      if(current !== rendered){

        element.setAttribute(
          attribute,
          rendered
        );

      }

    }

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

      let node;

      while(

        (node = walker.nextNode())

      ){

        translateTextNode(node);

      }

      document.querySelectorAll(

        "[aria-label],[alt],[title]"

      ).forEach(

        translateAttributes

      );

    }finally{

      if(observer){

        observer.observe(

          document.body,

          {

            childList:true,

            subtree:true,

            characterData:true,

            attributes:true,

            attributeFilter:[

              "aria-label",

              "alt",

              "title"

            ]

          }

        );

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

    selectedLanguage =

      supportedLanguages.has(code)

        ? code

        : "de";

    scheduleTranslation();

  }

  function registerLanguage(
    code,
    translations
  ){

    if(

      code === "de" ||

      !supportedLanguages.has(code) ||

      !translations ||

      typeof translations !== "object" ||

      Array.isArray(translations)

    ){

      return false;

    }

    const dictionary =
      Object.create(null);

    Object.assign(

      dictionary,

      dictionaries[code]

    );

    for(const [key,value] of
      Object.entries(translations)){

      if(

        typeof value === "string" &&

        value.trim()

      ){

        dictionary[
          normalize(key)
        ] = value.trim();

      }

    }

    dictionaries[code] =
      dictionary;

    if(selectedLanguage === code){

      scheduleTranslation();

    }

    return true;

  }

  function getStatus(){

    return {

      selectedLanguage,

      supportedLanguages:
        supportedLanguages.size,

      installedLanguages:
        Object.keys(dictionaries),

      activeTranslations:
        Object.keys(
          getDictionary()
        ).length,

      dictionaryAvailable:
        Boolean(
          dictionaries[selectedLanguage]
        ),

      completeWebsiteTranslation:
        false

    };

  }

  function installDirectionFix(){

    if(

      document.getElementById(
        "snhlInternationalStyle"
      )

    ){

      return;

    }

    const style =
      document.createElement(
        "style"
      );

    style.id =
      "snhlInternationalStyle";

    style.textContent = `

      html[dir="rtl"] .hero h1,

      html[dir="rtl"] .eyebrow,

      html[dir="rtl"] .tag,

      html[dir="rtl"] footer {

        direction:ltr;

        unicode-bidi:isolate;

      }

      html[dir="rtl"] th,

      html[dir="rtl"] td {

        text-align:right;

      }

      header .actions {

        flex-wrap:wrap;

      }

    `;

    document.head.appendChild(
      style
    );

  }

  window.SNHL_I18N =
    Object.freeze({

      registerLanguage,

      getStatus,

      translate,

      refresh:
        scheduleTranslation

    });

  function initialize(){

    installDirectionFix();

    observer =
      new MutationObserver(

        scheduleTranslation

      );

    setLanguage(

      document.documentElement.lang

      || "de"

    );

    window.addEventListener(

      "snhl:language-changed",

      ()=>{

        setLanguage(

          document.documentElement.lang

          || "de"

        );

      }

    );

    window.addEventListener(

      "snhl:translations-updated",

      scheduleTranslation

    );

    window.SNHL_WORLD_TEST = {

      expectedLanguages:36,

      languages:
        Object.keys(
          dictionaries
        ).length,

      pass:
        results.filter(

          item =>
            item.result === "PASS"

        ).length,

      fail:
        results.filter(

          item =>
            item.result === "FAIL"

        ).length,

      translations:

        Object.values(dictionaries)

          .reduce(

            (sum,dictionary)=>

              sum +
              Object.keys(
                dictionary
              ).length,

            0

          ),

      percent:

        Math.round(

          100 *

          results.filter(

            item =>
              item.result === "PASS"

          ).length / 36

        ),

      completeWebsiteTranslation:
        false,

      results

    };

    console.table(results);

    console.log(

      "SNHL Sprachsystem:",

      window.SNHL_WORLD_TEST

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
