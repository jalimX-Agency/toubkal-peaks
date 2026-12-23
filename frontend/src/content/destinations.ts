import { ourikaMore } from "@/content/ourika-more";
import { fillLocales, type Locale, type PartialLocales } from "@/i18n/config";

export interface PlaceText {
  name: string;
  /** page title (h1) and the meta description */
  title: string;
  description: string;
  lead: string;
  body: string[];
  highlights: string[];
  bestTime: string;
}

/** Longer, practical part of a place page: questions people search for, answered. */
export interface PlaceMore {
  sections: { heading: string; body: string[]; list?: string[] }[];
  faq: { q: string; a: string }[];
}

export interface RawPlace extends Omit<Place, "text"> {
  text: PartialLocales<PlaceText>;
}

export interface Place {
  slug: string;
  /** photo under site/trips/ on the CDN */
  image: string;
  /** which trips go there: matched on the English trip address and title, or the trip's category */
  match: { words?: RegExp; categories?: string[] };
  text: Record<Locale, PlaceText>;
  more?: Record<Locale, PlaceMore>;
}

/** The places our trips go to (/destinations/[slug]), each with the trips that pass through it. */
const destinationsRaw: RawPlace[] = [
  {
    slug: "marrakech",
    image: "mk3-jemaa-el-fna-and-the-koutoubia-minaret-at-dusk.jpg",
    match: { words: /marrakech-private|red-city/, categories: ["day-trips-from-marrakech"] },
    text: {
      en: {
        name: "Marrakech",
        title: "Marrakech, the red city and gateway to the Atlas",
        description: "Discover Marrakech: the medina, Jemaa el-Fna, the Koutoubia, souks and gardens, the best time to visit, and the day trips and tours that start from the red city.",
        lead: "Founded in the 11th century at the foot of the High Atlas, Marrakech is where most journeys in southern Morocco begin, and where every one of our trips picks you up.",
        body: [
          "Its medina, a UNESCO World Heritage site, is a maze of souks, riads and workshops gathered around Jemaa el-Fna, the square of storytellers, musicians and food stalls that comes alive at dusk. Above it rises the Koutoubia minaret, a landmark visible from far away.",
          "Gardens and palaces offer calm between two walks in the souks: the Majorelle garden, the Bahia palace, the Saadian tombs. And within an hour or two you reach the Atlas valleys, the Agafay desert or the road to the Sahara.",
        ],
        highlights: ["Jemaa el-Fna square at dusk", "The souks and craftsmen of the medina", "The Koutoubia minaret", "Day trips to the Atlas, Agafay and Essaouira"],
        bestTime: "March to May and October to November; summer is very hot, winter days are mild and sunny.",
      },
      da: {
        name: "Marrakech",
        title: "Marrakech, den røde by og porten til Atlas",
        description: "Oplev Marrakech: medinaen, Jemaa el-Fna, Koutoubia, souker og haver, den bedste tid at besøge byen, og de dagsture og rundrejser, der starter fra den røde by.",
        lead: "Marrakech blev grundlagt i 1000-tallet ved foden af Høje Atlas. Her begynder de fleste rejser i det sydlige Marokko, og her henter vi dig til alle vores ture.",
        body: [
          "Medinaen, som står på UNESCOs verdensarvsliste, er en labyrint af souker, riader og værksteder omkring Jemaa el-Fna, pladsen med historiefortællere, musikere og madboder, der vågner til live i skumringen. Over den rejser Koutoubia-minareten sig, et vartegn, der kan ses på lang afstand.",
          "Haver og paladser giver ro mellem to ture i soukerne: Majorelle-haven, Bahia-paladset, de saadiske grave. Og på en time eller to når du dalene i Atlas, Agafay-ørkenen eller vejen mod Sahara.",
        ],
        highlights: ["Jemaa el-Fna i skumringen", "Soukerne og håndværkerne i medinaen", "Koutoubia-minareten", "Dagsture til Atlas, Agafay og Essaouira"],
        bestTime: "Marts til maj og oktober til november; sommeren er meget varm, vinterdagene er milde og solrige.",
      },
      no: {
        name: "Marrakech",
        title: "Marrakech, den røde byen og porten til Atlas",
        description: "Oppdag Marrakech: medinaen, Jemaa el-Fna, Koutoubia, souker og hager, den beste tiden å besøke byen, og dagsturene og rundreisene som starter fra den røde byen.",
        lead: "Marrakech ble grunnlagt på 1000-tallet ved foten av Høye Atlas. Her begynner de fleste reiser i det sørlige Marokko, og her henter vi deg på alle turene våre.",
        body: [
          "Medinaen, som står på UNESCOs verdensarvliste, er en labyrint av souker, riader og verksteder rundt Jemaa el-Fna, plassen med historiefortellere, musikere og matboder som våkner til liv i skumringen. Over den reiser Koutoubia-minareten seg, et landemerke som synes på lang avstand.",
          "Hager og palasser gir ro mellom to turer i soukene: Majorelle-hagen, Bahia-palasset, de saadiske gravene. Og på en time eller to når du dalene i Atlas, Agafay-ørkenen eller veien mot Sahara.",
        ],
        highlights: ["Jemaa el-Fna i skumringen", "Soukene og håndverkerne i medinaen", "Koutoubia-minareten", "Dagsturer til Atlas, Agafay og Essaouira"],
        bestTime: "Mars til mai og oktober til november; sommeren er svært varm, vinterdagene er milde og solrike.",
      },
      sv: {
        name: "Marrakech",
        title: "Marrakech, den röda staden och porten till Atlas",
        description: "Upptäck Marrakech: medinan, Jemaa el-Fna, Koutoubia, souker och trädgårdar, bästa tiden att besöka och de dagsutflykter och resor som utgår från den röda staden.",
        lead: "Marrakech grundades på 1000-talet vid foten av Höga Atlas och är platsen där de flesta resor i södra Marocko börjar. Det är också hit vi kommer för att hämta dig inför varje resa.",
        body: [
          "Medinan, som står på Unescos världsarvslista, är ett virrvarr av souker, riads och verkstäder samlade kring Jemaa el-Fna, torget med sagoberättare, musikanter och matstånd som vaknar till liv i skymningen. Över den reser sig Koutoubia-minareten, ett landmärke som syns på långt håll.",
          "Trädgårdar och palats ger ro mellan två promenader i soukerna: Majorelle-trädgården, Bahia-palatset och Saadiergravarna. Och inom en eller två timmar når du dalarna i Atlas, Agafayöknen eller vägen mot Sahara.",
        ],
        highlights: ["Torget Jemaa el-Fna i skymningen", "Soukerna och hantverkarna i medinan", "Koutoubia-minareten", "Dagsutflykter till Atlas, Agafay och Essaouira"],
        bestTime: "Mars till maj samt oktober till november; sommaren är mycket het, medan vinterdagarna är milda och soliga.",
      },
      pl: {
        name: "Marrakesz",
        title: "Marrakesz, czerwone miasto i brama do Atlasu",
        description: "Poznaj Marrakesz: medyna, Jemaa el-Fna, meczet Koutoubia, suki i ogrody, najlepszy czas na wizytę oraz wycieczki jednodniowe i objazdowe z czerwonego miasta.",
        lead: "Założony w XI wieku u stóp Atlasu Wysokiego Marrakesz to miejsce, w którym zaczyna się większość podróży po południowym Maroku i z którego odbieramy cię na każdą naszą wyprawę.",
        body: [
          "Tutejsza medyna, wpisana na listę światowego dziedzictwa UNESCO, to labirynt suków, riadów i warsztatów skupionych wokół Jemaa el-Fna, placu bajarzy, muzyków i straganów z jedzeniem, który ożywa o zmierzchu. Nad nim wznosi się minaret Koutoubia, widoczny z daleka.",
          "Ogrody i pałace dają chwilę spokoju między spacerami po sukach: ogród Majorelle, pałac Bahia, grobowce Saadytów. A w godzinę lub dwie dotrzesz do dolin Atlasu, na pustynię Agafay lub na drogę ku Saharze.",
        ],
        highlights: ["Plac Jemaa el-Fna o zmierzchu", "Suki i rzemieślnicy medyny", "Minaret Koutoubia", "Wycieczki jednodniowe w Atlas, na Agafay i do Essaouiry"],
        bestTime: "Od marca do maja oraz od października do listopada; latem jest bardzo gorąco, a zimowe dni są łagodne i słoneczne.",
      },
      it: {
        name: "Marrakech",
        title: "Marrakech, la città rossa e porta dell'Atlante",
        description: "Scopri Marrakech: la medina, Jemaa el-Fna, la Koutoubia, i suk e i giardini, il periodo migliore per visitarla e le gite e i tour che partono dalla città rossa.",
        lead: "Fondata nell'XI secolo ai piedi dell'Alto Atlante, Marrakech è il punto di partenza della maggior parte dei viaggi nel sud del Marocco, ed è qui che veniamo a prenderti per ogni nostro viaggio.",
        body: [
          "La sua medina, patrimonio mondiale UNESCO, è un labirinto di suk, riad e botteghe raccolti intorno a Jemaa el-Fna, la piazza dei cantastorie, dei musicisti e dei banchi di cibo che si anima al tramonto. Sopra la piazza svetta il minareto della Koutoubia, visibile da lontano.",
          "Giardini e palazzi regalano un momento di calma tra una passeggiata e l'altra nei suk: il giardino Majorelle, il palazzo della Bahia, le tombe saadiane. E in una o due ore si raggiungono le valli dell'Atlante, il deserto di Agafay o la strada per il Sahara.",
        ],
        highlights: ["La piazza Jemaa el-Fna al tramonto", "I suk e gli artigiani della medina", "Il minareto della Koutoubia", "Gite in giornata sull'Atlante, ad Agafay e a Essaouira"],
        bestTime: "Da marzo a maggio e da ottobre a novembre; l'estate è molto calda, le giornate invernali sono miti e soleggiate.",
      },
      fr: {
        name: "Marrakech",
        title: "Marrakech, la ville rouge, porte de l'Atlas",
        description: "Découvrez Marrakech : la médina, Jemaa el-Fna, la Koutoubia, les souks et les jardins, la meilleure saison, et les excursions et circuits au départ de la ville rouge.",
        lead: "Fondée au XIe siècle au pied du Haut Atlas, Marrakech est le point de départ de la plupart des voyages dans le sud du Maroc, et c'est là que nous venons vous chercher pour chacun de nos voyages.",
        body: [
          "Sa médina, inscrite au patrimoine mondial de l'UNESCO, est un dédale de souks, de riads et d'ateliers autour de Jemaa el-Fna, la place des conteurs, des musiciens et des stands de cuisine qui s'anime à la tombée du jour. Au-dessus se dresse le minaret de la Koutoubia, visible de loin.",
          "Jardins et palais offrent un peu de calme entre deux balades dans les souks : le jardin Majorelle, le palais de la Bahia, les tombeaux saadiens. Et en une ou deux heures, vous rejoignez les vallées de l'Atlas, le désert d'Agafay ou la route du Sahara.",
        ],
        highlights: ["La place Jemaa el-Fna au crépuscule", "Les souks et les artisans de la médina", "Le minaret de la Koutoubia", "Excursions vers l'Atlas, Agafay et Essaouira"],
        bestTime: "De mars à mai et d'octobre à novembre ; l'été est très chaud, l'hiver doux et ensoleillé.",
      },
      es: {
        name: "Marrakech",
        title: "Marrakech, la ciudad roja y puerta del Atlas",
        description: "Descubre Marrakech: la medina, Jemaa el-Fna, la Koutoubia, los zocos y jardines, la mejor época y las excursiones y circuitos que salen de la ciudad roja.",
        lead: "Fundada en el siglo XI al pie del Alto Atlas, Marrakech es el punto de partida de la mayoría de los viajes por el sur de Marruecos, y allí te recogemos en todos nuestros viajes.",
        body: [
          "Su medina, Patrimonio de la Humanidad de la UNESCO, es un laberinto de zocos, riads y talleres en torno a Jemaa el-Fna, la plaza de cuentacuentos, músicos y puestos de comida que cobra vida al atardecer. Encima se alza el minarete de la Koutoubia, visible desde lejos.",
          "Jardines y palacios ofrecen calma entre paseo y paseo por los zocos: el jardín Majorelle, el palacio de la Bahía, las tumbas saadíes. Y en una o dos horas llegas a los valles del Atlas, al desierto de Agafay o a la carretera del Sáhara.",
        ],
        highlights: ["La plaza Jemaa el-Fna al atardecer", "Los zocos y artesanos de la medina", "El minarete de la Koutoubia", "Excursiones al Atlas, Agafay y Essaouira"],
        bestTime: "De marzo a mayo y de octubre a noviembre; el verano es muy caluroso, el invierno suave y soleado.",
      },
      de: {
        name: "Marrakesch",
        title: "Marrakesch, die rote Stadt und das Tor zum Atlas",
        description: "Entdecken Sie Marrakesch: Medina, Jemaa el-Fna, Koutoubia, Souks und Gärten, die beste Reisezeit sowie Tagesausflüge und Rundreisen ab der roten Stadt.",
        lead: "Im 11. Jahrhundert am Fuß des Hohen Atlas gegründet, ist Marrakesch der Ausgangspunkt der meisten Reisen in den Süden Marokkos, und hier holen wir Sie für jede unserer Reisen ab.",
        body: [
          "Die Medina, UNESCO-Weltkulturerbe, ist ein Labyrinth aus Souks, Riads und Werkstätten rund um den Jemaa el-Fna, den Platz der Geschichtenerzähler, Musiker und Garküchen, der bei Einbruch der Dunkelheit erwacht. Darüber ragt das weithin sichtbare Minarett der Koutoubia auf.",
          "Gärten und Paläste bieten Ruhe zwischen zwei Streifzügen durch die Souks: der Jardin Majorelle, der Bahia-Palast, die Saadiergräber. Und in ein bis zwei Stunden erreichen Sie die Täler des Atlas, die Agafay-Wüste oder die Straße in die Sahara.",
        ],
        highlights: ["Der Jemaa el-Fna in der Abenddämmerung", "Souks und Handwerker der Medina", "Das Minarett der Koutoubia", "Ausflüge in den Atlas, nach Agafay und Essaouira"],
        bestTime: "März bis Mai und Oktober bis November; der Sommer ist sehr heiß, der Winter mild und sonnig.",
      },
    },
  },
  {
    slug: "imlil",
    image: "im1-imlil-valley-and-the-toubkal-massif-under-clouds-high-atlas.jpg",
    match: { words: /imlil|toubkal|aroumd|sidi-cham/, categories: ["treks.toubkal"] },
    text: {
      en: {
        name: "Imlil & Toubkal National Park",
        title: "Imlil, the village at the foot of Mount Toubkal",
        description: "Imlil (1,740 m), gateway to Toubkal National Park: Berber villages, walnut orchards, mule trails and the ascent of North Africa’s highest summit.",
        lead: "At 1,740 m, about 65 km south of Marrakech, Imlil is the starting point of the Toubkal ascent and of countless walks in the High Atlas. It is also our home valley.",
        body: [
          "The village sits in a green valley of walnut and apple trees, terraced fields and stone houses, surrounded by peaks that stay white until late spring. Mule paths lead to Aroumd, Tamatert and the Imnane valley, or up to the refuges below Toubkal.",
          "You can come for a day from Marrakech, walk for a few days from village to village, or climb Toubkal (4,167 m) in two or three days. Riad Berber Towers, our riad in Imlil, is the perfect base before and after the climb.",
        ],
        highlights: ["The ascent of Mount Toubkal (4,167 m)", "Aroumd and the villages of the Mizane valley", "The Tizi n’Tamatert pass and the Imnane valley", "Nights at Riad Berber Towers"],
        bestTime: "April to October for walking and the summit; December to March for snowy landscapes and winter climbs.",
      },
      da: {
        name: "Imlil og Toubkal Nationalpark",
        title: "Imlil, landsbyen ved foden af Toubkal",
        description: "Imlil (1740 m), porten til Toubkal Nationalpark: berberlandsbyer, valnøddelunde, muldyrstier og bestigningen af Nordafrikas højeste bjerg.",
        lead: "I 1740 meters højde, omkring 65 km syd for Marrakech, er Imlil udgangspunktet for bestigningen af Toubkal og for utallige ture i Høje Atlas. Det er også vores hjemdal.",
        body: [
          "Landsbyen ligger i en grøn dal med valnødde- og æbletræer, terrassemarker og stenhuse, omgivet af toppe, der er hvide til langt hen på foråret. Muldyrstier fører til Aroumd, Tamatert og Imnane-dalen eller op til hytterne under Toubkal.",
          "Du kan komme på dagstur fra Marrakech, gå nogle dage fra landsby til landsby eller bestige Toubkal (4167 m) på to eller tre dage. Riad Berber Towers, vores riad i Imlil, er den perfekte base før og efter turen.",
        ],
        highlights: ["Bestigningen af Toubkal (4167 m)", "Aroumd og landsbyerne i Mizane-dalen", "Passet Tizi n’Tamatert og Imnane-dalen", "Nætter på Riad Berber Towers"],
        bestTime: "April til oktober til vandreture og toppen; december til marts til snedækkede landskaber og vinterbestigninger.",
      },
      no: {
        name: "Imlil og Toubkal nasjonalpark",
        title: "Imlil, landsbyen ved foten av Toubkal",
        description: "Imlil (1740 m), porten til Toubkal nasjonalpark: berberlandsbyer, valnøttlunder, muldyrstier og bestigningen av Nord-Afrikas høyeste fjell.",
        lead: "På 1740 m, omtrent 65 km sør for Marrakech, er Imlil startpunktet for bestigningen av Toubkal og for utallige turer i Høye Atlas. Det er også hjemdalen vår.",
        body: [
          "Landsbyen ligger i en grønn dal med valnøtt- og epletrær, terrasseåkrer og steinhus, omgitt av topper som er hvite til langt ut på våren. Muldyrstier fører til Aroumd, Tamatert og Imnane-dalen, eller opp til hyttene under Toubkal.",
          "Du kan komme på dagstur fra Marrakech, gå noen dager fra landsby til landsby, eller bestige Toubkal (4167 m) på to eller tre dager. Riad Berber Towers, riaden vår i Imlil, er den perfekte basen før og etter turen.",
        ],
        highlights: ["Bestigningen av Toubkal (4167 m)", "Aroumd og landsbyene i Mizane-dalen", "Passet Tizi n’Tamatert og Imnane-dalen", "Netter på Riad Berber Towers"],
        bestTime: "April til oktober for fotturer og toppen; desember til mars for snødekte landskap og vinterbestigninger.",
      },
      sv: {
        name: "Imlil & Toubkals nationalpark",
        title: "Imlil, byn vid foten av Toubkal",
        description: "Imlil (1 740 m), porten till Toubkals nationalpark: berberbyar, valnötsodlingar, mulåsnestigar och bestigningen av Nordafrikas högsta topp.",
        lead: "På 1 740 meters höjd, ungefär 65 km söder om Marrakech, är Imlil startpunkten för bestigningen av Toubkal och för otaliga vandringar i Höga Atlas. Det är också vår hemdal.",
        body: [
          "Byn ligger i en grön dal med valnöts- och äppelträd, terrasserade fält och stenhus, omgiven av toppar som förblir vita till sent på våren. Mulåsnestigar leder till Aroumd, Tamatert och Imnanedalen, eller upp till bergsstugorna under Toubkal.",
          "Du kan komma på en dagstur från Marrakech, vandra i några dagar från by till by eller bestiga Toubkal (4 167 m) på två till tre dagar. Riad Berber Towers, vår riad i Imlil, är den perfekta basen före och efter bestigningen.",
        ],
        highlights: ["Bestigningen av Toubkal (4 167 m)", "Aroumd och byarna i Mizanedalen", "Passet Tizi n’Tamatert och Imnanedalen", "Nätter på Riad Berber Towers"],
        bestTime: "April till oktober för vandring och toppbestigning; december till mars för snöiga landskap och vinterbestigningar.",
      },
      pl: {
        name: "Imlil i Park Narodowy Toubkal",
        title: "Imlil, wioska u stóp góry Toubkal",
        description: "Imlil (1 740 m), brama do Parku Narodowego Toubkal: wioski berberyjskie, sady orzechowe, szlaki mułów i wejście na najwyższy szczyt Afryki Północnej.",
        lead: "Położony na wysokości 1 740 m, około 65 km na południe od Marrakeszu, Imlil jest punktem wyjścia na Toubkal i na niezliczone wędrówki po Atlasie Wysokim. To także nasza rodzinna dolina.",
        body: [
          "Wioska leży w zielonej dolinie pełnej orzechów włoskich i jabłoni, tarasowych pól i kamiennych domów, w otoczeniu szczytów, które pozostają białe do późnej wiosny. Ścieżki dla mułów prowadzą do Aroumd, Tamatert i doliny Imnane lub w górę do schronisk pod Toubkalem.",
          "Możesz przyjechać na jeden dzień z Marrakeszu, wędrować przez kilka dni od wioski do wioski albo w dwa lub trzy dni zdobyć Toubkal (4 167 m). Riad Berber Towers, nasz riad w Imlil, to idealna baza przed wejściem i po nim.",
        ],
        highlights: ["Wejście na Toubkal (4 167 m)", "Aroumd i wioski doliny Mizane", "Przełęcz Tizi n’Tamatert i dolina Imnane", "Noclegi w Riad Berber Towers"],
        bestTime: "Od kwietnia do października na wędrówki i zdobywanie szczytu; od grudnia do marca na śnieżne krajobrazy i zimowe wejścia.",
      },
      it: {
        name: "Imlil e Parco Nazionale del Toubkal",
        title: "Imlil, il villaggio ai piedi del Toubkal",
        description: "Imlil (1.740 m), porta del Parco Nazionale del Toubkal: villaggi berberi, noceti, mulattiere e la salita alla vetta più alta del Nord Africa.",
        lead: "A 1.740 m, circa 65 km a sud di Marrakech, Imlil è il punto di partenza della salita al Toubkal e di innumerevoli camminate nell'Alto Atlante. È anche la nostra valle di casa.",
        body: [
          "Il villaggio si trova in una valle verde di noci e meli, campi a terrazze e case in pietra, circondato da cime che restano bianche fino a primavera inoltrata. Le mulattiere portano ad Aroumd, a Tamatert e nella valle dell'Imnane, oppure su ai rifugi sotto il Toubkal.",
          "Puoi venire in giornata da Marrakech, camminare per qualche giorno di villaggio in villaggio o salire sul Toubkal (4.167 m) in due o tre giorni. Il Riad Berber Towers, il nostro riad a Imlil, è la base perfetta prima e dopo la salita.",
        ],
        highlights: ["La salita al Toubkal (4.167 m)", "Aroumd e i villaggi della valle del Mizane", "Il passo Tizi n'Tamatert e la valle dell'Imnane", "Notti al Riad Berber Towers"],
        bestTime: "Da aprile a ottobre per le camminate e la vetta; da dicembre a marzo per i paesaggi innevati e le salite invernali.",
      },
      fr: {
        name: "Imlil et parc national du Toubkal",
        title: "Imlil, le village au pied du Toubkal",
        description: "Imlil (1 740 m), porte du parc national du Toubkal : villages berbères, noyeraies, sentiers muletiers et ascension du plus haut sommet d'Afrique du Nord.",
        lead: "À 1 740 m, à environ 65 km au sud de Marrakech, Imlil est le point de départ de l'ascension du Toubkal et d'innombrables randonnées dans le Haut Atlas. C'est aussi notre vallée.",
        body: [
          "Le village s'étend dans une vallée verdoyante de noyers et de pommiers, de cultures en terrasses et de maisons de pierre, entourée de sommets qui restent blancs jusqu'à la fin du printemps. Des sentiers muletiers mènent à Aroumd, Tamatert et la vallée d'Imnane, ou vers les refuges au pied du Toubkal.",
          "On peut y venir pour la journée depuis Marrakech, marcher quelques jours de village en village ou gravir le Toubkal (4 167 m) en deux ou trois jours. Le Riad Berber Towers, notre riad à Imlil, est la base idéale avant et après l'ascension.",
        ],
        highlights: ["L'ascension du Toubkal (4 167 m)", "Aroumd et les villages de la vallée de l'Ait Mizane", "Le col du Tizi n'Tamatert et la vallée d'Imnane", "Des nuits au Riad Berber Towers"],
        bestTime: "D'avril à octobre pour la randonnée et le sommet ; de décembre à mars pour les paysages enneigés et les ascensions d'hiver.",
      },
      es: {
        name: "Imlil y Parque Nacional del Toubkal",
        title: "Imlil, el pueblo al pie del Toubkal",
        description: "Imlil (1.740 m), puerta del Parque Nacional del Toubkal: pueblos bereberes, nogales, caminos de mulas y la ascensión a la cumbre más alta del norte de África.",
        lead: "A 1.740 m y a unos 65 km al sur de Marrakech, Imlil es el punto de partida de la ascensión al Toubkal y de innumerables caminatas por el Alto Atlas. También es nuestro valle.",
        body: [
          "El pueblo está en un valle verde de nogales y manzanos, campos en terrazas y casas de piedra, rodeado de cumbres que siguen blancas hasta finales de la primavera. Los caminos de mulas llevan a Aroumd, Tamatert y el valle de Imnane, o suben a los refugios del Toubkal.",
          "Puedes venir a pasar el día desde Marrakech, caminar unos días de pueblo en pueblo o subir al Toubkal (4.167 m) en dos o tres días. El Riad Berber Towers, nuestro riad en Imlil, es la base perfecta antes y después de la ascensión.",
        ],
        highlights: ["La ascensión al Toubkal (4.167 m)", "Aroumd y los pueblos del valle de Mizane", "El puerto de Tizi n'Tamatert y el valle de Imnane", "Noches en el Riad Berber Towers"],
        bestTime: "De abril a octubre para caminar y subir a la cumbre; de diciembre a marzo para paisajes nevados y ascensiones invernales.",
      },
      de: {
        name: "Imlil & Toubkal-Nationalpark",
        title: "Imlil, das Dorf am Fuß des Toubkal",
        description: "Imlil (1.740 m), Tor zum Toubkal-Nationalpark: Berberdörfer, Walnusshaine, Maultierpfade und der Aufstieg zum höchsten Gipfel Nordafrikas.",
        lead: "Auf 1.740 m, rund 65 km südlich von Marrakesch, ist Imlil Ausgangspunkt für die Toubkal-Besteigung und unzählige Wanderungen im Hohen Atlas. Es ist auch unser Heimattal.",
        body: [
          "Das Dorf liegt in einem grünen Tal mit Walnuss- und Apfelbäumen, Terrassenfeldern und Steinhäusern, umgeben von Gipfeln, die bis in den späten Frühling weiß bleiben. Maultierpfade führen nach Aroumd, Tamatert und ins Imnane-Tal oder hinauf zu den Hütten unter dem Toubkal.",
          "Sie können für einen Tag ab Marrakesch kommen, ein paar Tage von Dorf zu Dorf wandern oder den Toubkal (4.167 m) in zwei oder drei Tagen besteigen. Das Riad Berber Towers, unser Riad in Imlil, ist der ideale Ausgangspunkt vor und nach dem Aufstieg.",
        ],
        highlights: ["Die Besteigung des Toubkal (4.167 m)", "Aroumd und die Dörfer des Mizane-Tals", "Der Pass Tizi n'Tamatert und das Imnane-Tal", "Nächte im Riad Berber Towers"],
        bestTime: "April bis Oktober zum Wandern und für den Gipfel; Dezember bis März für Schneelandschaften und Wintertouren.",
      },
    },
  },
  {
    slug: "ourika-valley",
    more: ourikaMore,
    image: "o99-the-ourika-valley.jpg",
    match: { words: /ourika|3-valle/ },
    text: {
      en: {
        name: "Ourika Valley",
        title: "The Ourika Valley, waterfalls and Berber villages near Marrakech",
        description: "The Ourika Valley, an hour from Marrakech: Berber villages, the waterfalls of Setti Fatma, riverside lunches and easy walks in the High Atlas.",
        lead: "Less than an hour from Marrakech, the Ourika river cuts a green valley into the High Atlas: the easiest way to discover the mountains and Berber village life in a day.",
        body: [
          "The road follows the river past earthen villages, terraced gardens and small riverside restaurants. At the end of the valley, Setti Fatma is the starting point of a walk up to a series of waterfalls, with a little scrambling for the higher ones.",
          "Along the way you can stop in a Berber house for mint tea, visit cooperatives of argan oil and local crafts, and have lunch with your feet almost in the river.",
        ],
        highlights: ["The waterfalls above Setti Fatma", "Mint tea in a Berber home", "Lunch by the river", "Crafts and argan cooperatives"],
        bestTime: "All year; spring for the greenest landscapes and summer for a cool escape from Marrakech. Avoid stormy days, when the river can rise quickly.",
      },
      da: {
        name: "Ourika-dalen",
        title: "Ourika-dalen, vandfald og berberlandsbyer nær Marrakech",
        description: "Ourika-dalen, en time fra Marrakech: berberlandsbyer, vandfaldene ved Setti Fatma, frokost ved floden og lette ture i Høje Atlas.",
        lead: "Mindre end en time fra Marrakech skærer Ourika-floden en grøn dal ind i Høje Atlas: den nemmeste måde at opleve bjergene og livet i berberlandsbyerne på én dag.",
        body: [
          "Vejen følger floden forbi lerlandsbyer, terrassehaver og små restauranter ved vandet. Inderst i dalen er Setti Fatma udgangspunktet for en tur op til en række vandfald, hvor du må bruge hænderne lidt for at nå de øverste.",
          "Undervejs kan du gøre stop i et berberhus og drikke myntete, besøge kooperativer for arganolie og lokalt håndværk og spise frokost med fødderne næsten i floden.",
        ],
        highlights: ["Vandfaldene over Setti Fatma", "Myntete hjemme hos en berberfamilie", "Frokost ved floden", "Håndværk og argankooperativer"],
        bestTime: "Hele året; foråret til de grønneste landskaber og sommeren til en sval udflugt fra Marrakech. Undgå dage med uvejr, hvor floden kan stige hurtigt.",
      },
      no: {
        name: "Ourika-dalen",
        title: "Ourika-dalen, fosser og berberlandsbyer nær Marrakech",
        description: "Ourika-dalen, en time fra Marrakech: berberlandsbyer, fossene ved Setti Fatma, lunsj ved elven og lette turer i Høye Atlas.",
        lead: "Mindre enn en time fra Marrakech skjærer Ourika-elven en grønn dal inn i Høye Atlas: den enkleste måten å oppdage fjellene og livet i berberlandsbyene på én dag.",
        body: [
          "Veien følger elven forbi leirlandsbyer, terrassehager og små restauranter ved elven. Innerst i dalen er Setti Fatma startpunktet for en tur opp til en rekke fosser, med litt klyving for å nå de øverste.",
          "Underveis kan du stoppe i et berberhus for å drikke myntete, besøke kooperativer for arganolje og lokalt håndverk, og spise lunsj med føttene nesten i elven.",
        ],
        highlights: ["Fossene ovenfor Setti Fatma", "Myntete hjemme hos en berberfamilie", "Lunsj ved elven", "Håndverk og argankooperativer"],
        bestTime: "Hele året; våren for de grønneste landskapene og sommeren for en sval utflukt fra Marrakech. Unngå dager med uvær, da elven kan stige raskt.",
      },
      sv: {
        name: "Ourikadalen",
        title: "Ourikadalen, vattenfall och berberbyar nära Marrakech",
        description: "Ourikadalen, en timme från Marrakech: berberbyar, vattenfallen vid Setti Fatma, luncher vid floden och enkla vandringar i Höga Atlas.",
        lead: "Mindre än en timme från Marrakech skär floden Ourika en grön dal genom Höga Atlas: det enklaste sättet att upptäcka bergen och livet i berberbyarna på en dag.",
        body: [
          "Vägen följer floden förbi byar av lera, terrasserade trädgårdar och små restauranger vid vattnet. I dalens ände är Setti Fatma utgångspunkten för en vandring upp till en rad vattenfall, med lite klättring för de högsta.",
          "På vägen kan du stanna i ett berberhem för myntate, besöka kooperativ för arganolja och lokalt hantverk och äta lunch med fötterna nästan i floden.",
        ],
        highlights: ["Vattenfallen ovanför Setti Fatma", "Myntate i ett berberhem", "Lunch vid floden", "Hantverk och argankooperativ"],
        bestTime: "Hela året; våren för de grönaste landskapen och sommaren för en sval paus från Marrakech. Undvik stormiga dagar, då floden kan stiga snabbt.",
      },
      pl: {
        name: "Dolina Ourika",
        title: "Dolina Ourika, wodospady i wioski berberyjskie niedaleko Marrakeszu",
        description: "Dolina Ourika, godzinę od Marrakeszu: wioski berberyjskie, wodospady Setti Fatma, obiady nad rzeką i łatwe spacery w Atlasie Wysokim.",
        lead: "Niecałą godzinę od Marrakeszu rzeka Ourika wycina w Atlasie Wysokim zieloną dolinę: to najłatwiejszy sposób, by w jeden dzień poznać góry i życie berberyjskich wiosek.",
        body: [
          "Droga biegnie wzdłuż rzeki, mijając gliniane wioski, tarasowe ogrody i małe restauracje nad wodą. Na końcu doliny, w Setti Fatma, zaczyna się szlak do kaskady wodospadów; do tych wyższych trzeba się trochę powspinać po skałach.",
          "Po drodze możesz wstąpić do berberyjskiego domu na herbatę miętową, odwiedzić spółdzielnie oleju arganowego i lokalnego rękodzieła, a obiad zjeść niemal z nogami w rzece.",
        ],
        highlights: ["Wodospady nad Setti Fatma", "Herbata miętowa w berberyjskim domu", "Obiad nad rzeką", "Spółdzielnie rękodzieła i oleju arganowego"],
        bestTime: "Cały rok; wiosną krajobrazy są najbardziej zielone, a latem to chłodna ucieczka z Marrakeszu. Unikaj dni burzowych, gdy rzeka może szybko wezbrać.",
      },
      it: {
        name: "Valle dell'Ourika",
        title: "La valle dell'Ourika, cascate e villaggi berberi vicino a Marrakech",
        description: "La valle dell'Ourika, a un'ora da Marrakech: villaggi berberi, le cascate di Setti Fatma, pranzi in riva al fiume e facili passeggiate nell'Alto Atlante.",
        lead: "A meno di un'ora da Marrakech, il fiume Ourika scava una valle verde nell'Alto Atlante: il modo più semplice per scoprire in un giorno le montagne e la vita dei villaggi berberi.",
        body: [
          "La strada segue il fiume tra villaggi in terra cruda, orti a terrazze e piccoli ristoranti sulla riva. In fondo alla valle, Setti Fatma è il punto di partenza della camminata verso una serie di cascate, con qualche facile passaggio sulle rocce per quelle più alte.",
          "Lungo il percorso puoi fermarti in una casa berbera per un tè alla menta, visitare cooperative dell'olio di argan e dell'artigianato locale e pranzare con i piedi quasi nel fiume.",
        ],
        highlights: ["Le cascate sopra Setti Fatma", "Tè alla menta in una casa berbera", "Pranzo in riva al fiume", "Cooperative di artigianato e di argan"],
        bestTime: "Tutto l'anno; la primavera per i paesaggi più verdi e l'estate per sfuggire al caldo di Marrakech. Meglio evitare i giorni di temporale, quando il fiume può salire in fretta.",
      },
      fr: {
        name: "Vallée de l'Ourika",
        title: "La vallée de l'Ourika, cascades et villages berbères près de Marrakech",
        description: "La vallée de l'Ourika, à une heure de Marrakech : villages berbères, cascades de Setti Fatma, déjeuners au bord de l'eau et balades faciles dans le Haut Atlas.",
        lead: "À moins d'une heure de Marrakech, l'oued Ourika creuse une vallée verdoyante dans le Haut Atlas : la façon la plus simple de découvrir la montagne et la vie des villages berbères en une journée.",
        body: [
          "La route longe la rivière, entre villages en terre, jardins en terrasses et petits restaurants au bord de l'eau. Au fond de la vallée, Setti Fatma est le point de départ d'une balade vers une série de cascades, avec un peu d'escalade facile pour les plus hautes.",
          "En chemin, vous pouvez prendre le thé à la menthe dans une maison berbère, visiter des coopératives d'huile d'argan et d'artisanat, et déjeuner presque les pieds dans l'eau.",
        ],
        highlights: ["Les cascades au-dessus de Setti Fatma", "Le thé à la menthe chez l'habitant", "Déjeuner au bord de la rivière", "Artisanat et coopératives d'argan"],
        bestTime: "Toute l'année ; le printemps pour la verdure, l'été pour la fraîcheur loin de Marrakech. Évitez les jours d'orage, quand la rivière peut monter vite.",
      },
      es: {
        name: "Valle de Ourika",
        title: "El valle de Ourika, cascadas y pueblos bereberes cerca de Marrakech",
        description: "El valle de Ourika, a una hora de Marrakech: pueblos bereberes, las cascadas de Setti Fatma, almuerzos junto al río y paseos fáciles por el Alto Atlas.",
        lead: "A menos de una hora de Marrakech, el río Ourika abre un valle verde en el Alto Atlas: la forma más sencilla de descubrir la montaña y la vida de los pueblos bereberes en un día.",
        body: [
          "La carretera sigue el río entre pueblos de tierra, huertos en terrazas y pequeños restaurantes junto al agua. Al final del valle, Setti Fatma es el punto de partida de un paseo hasta una serie de cascadas, con algo de trepada fácil para las más altas.",
          "Por el camino puedes tomar té a la menta en una casa bereber, visitar cooperativas de aceite de argán y artesanía, y almorzar casi con los pies en el río.",
        ],
        highlights: ["Las cascadas sobre Setti Fatma", "Té a la menta en una casa bereber", "Almuerzo junto al río", "Artesanía y cooperativas de argán"],
        bestTime: "Todo el año; la primavera para el verde y el verano para escapar del calor de Marrakech. Evita los días de tormenta, cuando el río puede crecer rápido.",
      },
      de: {
        name: "Ourika-Tal",
        title: "Das Ourika-Tal, Wasserfälle und Berberdörfer bei Marrakesch",
        description: "Das Ourika-Tal, eine Stunde von Marrakesch: Berberdörfer, die Wasserfälle von Setti Fatma, Mittagessen am Fluss und leichte Wanderungen im Hohen Atlas.",
        lead: "Keine Stunde von Marrakesch entfernt hat der Ourika-Fluss ein grünes Tal in den Hohen Atlas gegraben: der einfachste Weg, an einem Tag die Berge und das Leben in den Berberdörfern kennenzulernen.",
        body: [
          "Die Straße folgt dem Fluss vorbei an Lehmdörfern, Terrassengärten und kleinen Restaurants am Wasser. Am Ende des Tals ist Setti Fatma Ausgangspunkt einer Wanderung zu einer Reihe von Wasserfällen, zu den höheren mit etwas leichter Kraxelei.",
          "Unterwegs können Sie in einem Berberhaus Minztee trinken, Kooperativen für Arganöl und Kunsthandwerk besuchen und fast mit den Füßen im Fluss zu Mittag essen.",
        ],
        highlights: ["Die Wasserfälle oberhalb von Setti Fatma", "Minztee in einem Berberhaus", "Mittagessen am Fluss", "Kunsthandwerk und Argan-Kooperativen"],
        bestTime: "Ganzjährig; im Frühling am grünsten, im Sommer eine kühle Flucht aus Marrakesch. Meiden Sie Gewittertage, an denen der Fluss schnell steigen kann.",
      },
    },
  },
  {
    slug: "ait-benhaddou",
    image: "oa1-the-ksar-of-ait-ben-haddou-above-the-river.jpg",
    match: { words: /ait-ben|benhaddou|ouarzazate|kasbah|great-south/ },
    text: {
      en: {
        name: "Aït Benhaddou & Ouarzazate",
        title: "Aït Benhaddou, the earthen ksar on the caravan road",
        description: "Aït Benhaddou, UNESCO-listed ksar on the old caravan route between the Sahara and Marrakech, Ouarzazate and the Tizi n’Tichka pass: what to see and the trips that go there.",
        lead: "Beyond the Tizi n’Tichka pass, on the old caravan road between the Sahara and Marrakech, the ksar of Aït Benhaddou rises above the Ounila river: one of the most beautiful earthen villages in Morocco.",
        body: [
          "Its fortified houses of red earth, listed as a UNESCO World Heritage site, climb the hill to an old granary with a view over the valley. The ksar has been the setting of many films and series, and a few families still live there.",
          "Nearby, Ouarzazate is the gateway to the south, with the Taourirt kasbah and its film studios. Aït Benhaddou is a long day trip from Marrakech or the first stop on the road to the Dades valley and the Sahara.",
        ],
        highlights: ["The Tizi n’Tichka pass over the High Atlas", "The ksar of Aït Benhaddou", "The Taourirt kasbah in Ouarzazate", "The road of the kasbahs towards the Sahara"],
        bestTime: "October to May; summer days are very hot, and the Tichka pass can see snow in winter.",
      },
      da: {
        name: "Aït Benhaddou og Ouarzazate",
        title: "Aït Benhaddou, lerbyen på karavanevejen",
        description: "Aït Benhaddou, UNESCO-listet ksar på den gamle karavanerute mellem Sahara og Marrakech, Ouarzazate og passet Tizi n’Tichka: hvad du kan se, og de ture, der går dertil.",
        lead: "På den anden side af passet Tizi n’Tichka, på den gamle karavanevej mellem Sahara og Marrakech, rejser ksaren Aït Benhaddou sig over floden Ounila: en af de smukkeste lerlandsbyer i Marokko.",
        body: [
          "De befæstede huse af rødt ler, som står på UNESCOs verdensarvsliste, kravler op ad højen til et gammelt kornlager med udsigt over dalen. Ksaren har været kulisse for mange film og serier, og nogle få familier bor der stadig.",
          "I nærheden er Ouarzazate porten til syden, med Taourirt-kasbahen og filmstudierne. Aït Benhaddou er en lang dagstur fra Marrakech eller det første stop på vejen mod Dadès-dalen og Sahara.",
        ],
        highlights: ["Passet Tizi n’Tichka over Høje Atlas", "Ksaren Aït Benhaddou", "Taourirt-kasbahen i Ouarzazate", "Kasbahvejen mod Sahara"],
        bestTime: "Oktober til maj; sommerdagene er meget varme, og der kan falde sne på Tichka-passet om vinteren.",
      },
      no: {
        name: "Aït Benhaddou og Ouarzazate",
        title: "Aït Benhaddou, leirbyen på karavaneveien",
        description: "Aït Benhaddou, UNESCO-oppført ksar på den gamle karavaneruten mellom Sahara og Marrakech, Ouarzazate og passet Tizi n’Tichka: hva du kan se, og turene som går dit.",
        lead: "På den andre siden av passet Tizi n’Tichka, på den gamle karavaneveien mellom Sahara og Marrakech, reiser ksaren Aït Benhaddou seg over elven Ounila: en av de vakreste leirlandsbyene i Marokko.",
        body: [
          "De befestede husene av rød leire, som står på UNESCOs verdensarvliste, klatrer oppover høyden til et gammelt kornlager med utsikt over dalen. Ksaren har vært kulisse for mange filmer og serier, og noen få familier bor der fortsatt.",
          "I nærheten er Ouarzazate porten til sør, med Taourirt-kasbaen og filmstudioene. Aït Benhaddou er en lang dagstur fra Marrakech eller det første stoppet på veien mot Dadès-dalen og Sahara.",
        ],
        highlights: ["Passet Tizi n’Tichka over Høye Atlas", "Ksaren Aït Benhaddou", "Taourirt-kasbaen i Ouarzazate", "Kasbaveien mot Sahara"],
        bestTime: "Oktober til mai; sommerdagene er svært varme, og det kan komme snø på Tichka-passet om vinteren.",
      },
      sv: {
        name: "Aït Benhaddou & Ouarzazate",
        title: "Aït Benhaddou, lerbyn längs karavanvägen",
        description: "Aït Benhaddou, en ksar på Unescos världsarvslista längs den gamla karavanleden mellan Sahara och Marrakech, Ouarzazate och passet Tizi n’Tichka: vad du ska se och vilka resor som går dit.",
        lead: "Bortom passet Tizi n’Tichka, längs den gamla karavanvägen mellan Sahara och Marrakech, reser sig ksaren Aït Benhaddou över floden Ounila: en av de vackraste lerbyarna i Marocko.",
        body: [
          "De befästa husen av röd lera, som är upptagna på Unescos världsarvslista, klättrar uppför kullen till ett gammalt spannmålsmagasin med utsikt över dalen. Ksaren har varit inspelningsplats för många filmer och serier, och några familjer bor fortfarande kvar.",
          "I närheten är Ouarzazate porten till söder, med kasban Taourirt och sina filmstudior. Aït Benhaddou är en lång dagsutflykt från Marrakech eller det första stoppet på vägen mot Dadesdalen och Sahara.",
        ],
        highlights: ["Passet Tizi n’Tichka över Höga Atlas", "Ksaren Aït Benhaddou", "Kasban Taourirt i Ouarzazate", "Kasbahvägen mot Sahara"],
        bestTime: "Oktober till maj; sommardagarna är mycket heta, och Tichkapasset kan få snö på vintern.",
      },
      pl: {
        name: "Aït Benhaddou i Ouarzazate",
        title: "Aït Benhaddou, gliniany ksar na szlaku karawan",
        description: "Aït Benhaddou, ksar z listy UNESCO na dawnym szlaku karawan między Saharą a Marrakeszem, Ouarzazate i przełęcz Tizi n’Tichka: co zobaczyć i jakie wyprawy tam prowadzą.",
        lead: "Za przełęczą Tizi n’Tichka, na dawnym szlaku karawan między Saharą a Marrakeszem, nad rzeką Ounila wznosi się ksar Aït Benhaddou: jedna z najpiękniejszych glinianych wiosek Maroka.",
        body: [
          "Jego warowne domy z czerwonej gliny, wpisane na listę światowego dziedzictwa UNESCO, wspinają się po wzgórzu aż do starego spichlerza z widokiem na dolinę. Ksar był scenerią wielu filmów i seriali, a kilka rodzin wciąż tu mieszka.",
          "Niedaleko leży Ouarzazate, brama na południe, z kazbą Taourirt i studiami filmowymi. Aït Benhaddou można odwiedzić podczas długiej wycieczki jednodniowej z Marrakeszu lub jako pierwszy przystanek w drodze do doliny Dadès i na Saharę.",
        ],
        highlights: ["Przełęcz Tizi n’Tichka w Atlasie Wysokim", "Ksar Aït Benhaddou", "Kazba Taourirt w Ouarzazate", "Szlak kazb w stronę Sahary"],
        bestTime: "Od października do maja; letnie dni są bardzo gorące, a zimą na przełęczy Tichka może leżeć śnieg.",
      },
      it: {
        name: "Aït Benhaddou e Ouarzazate",
        title: "Aït Benhaddou, lo ksar di terra sulla via delle carovane",
        description: "Aït Benhaddou, ksar patrimonio UNESCO sull'antica via carovaniera tra il Sahara e Marrakech, Ouarzazate e il passo Tizi n'Tichka: cosa vedere e i viaggi che ci portano.",
        lead: "Oltre il passo Tizi n'Tichka, sull'antica via carovaniera tra il Sahara e Marrakech, lo ksar di Aït Benhaddou si alza sopra il fiume Ounila: uno dei più bei villaggi in terra cruda del Marocco.",
        body: [
          "Le sue case fortificate di terra rossa, patrimonio mondiale UNESCO, risalgono la collina fino a un antico granaio con vista sulla valle. Lo ksar ha fatto da scenario a molti film e serie, e alcune famiglie ci vivono ancora.",
          "Poco lontano, Ouarzazate è la porta del sud, con la kasbah di Taourirt e i suoi studi cinematografici. Aït Benhaddou è una lunga gita in giornata da Marrakech o la prima tappa sulla strada per la valle del Dadès e il Sahara.",
        ],
        highlights: ["Il passo Tizi n'Tichka sull'Alto Atlante", "Lo ksar di Aït Benhaddou", "La kasbah di Taourirt a Ouarzazate", "La strada delle kasbah verso il Sahara"],
        bestTime: "Da ottobre a maggio; le giornate estive sono molto calde e in inverno sul passo Tichka può nevicare.",
      },
      fr: {
        name: "Aït Benhaddou et Ouarzazate",
        title: "Aït Benhaddou, le ksar de terre sur la route des caravanes",
        description: "Aït Benhaddou, ksar classé par l'UNESCO sur l'ancienne route des caravanes entre le Sahara et Marrakech, Ouarzazate et le col du Tizi n'Tichka : que voir, et les voyages qui y passent.",
        lead: "Au-delà du col du Tizi n'Tichka, sur l'ancienne route des caravanes entre le Sahara et Marrakech, le ksar d'Aït Benhaddou domine l'oued Ounila : l'un des plus beaux villages de terre du Maroc.",
        body: [
          "Ses maisons fortifiées en terre rouge, inscrites au patrimoine mondial de l'UNESCO, grimpent la colline jusqu'à un ancien grenier qui domine la vallée. Le ksar a servi de décor à de nombreux films et séries, et quelques familles y vivent encore.",
          "Tout près, Ouarzazate est la porte du Sud, avec la kasbah de Taourirt et ses studios de cinéma. Aït Benhaddou se visite en une longue journée depuis Marrakech, ou comme première étape sur la route de la vallée du Dadès et du Sahara.",
        ],
        highlights: ["Le col du Tizi n'Tichka dans le Haut Atlas", "Le ksar d'Aït Benhaddou", "La kasbah de Taourirt à Ouarzazate", "La route des kasbahs vers le Sahara"],
        bestTime: "D'octobre à mai ; l'été est très chaud et le col du Tichka peut être enneigé en hiver.",
      },
      es: {
        name: "Aït Benhaddou y Ouarzazate",
        title: "Aït Benhaddou, el ksar de tierra en la ruta de las caravanas",
        description: "Aït Benhaddou, ksar Patrimonio de la UNESCO en la antigua ruta de caravanas entre el Sáhara y Marrakech, Ouarzazate y el puerto de Tizi n'Tichka: qué ver y los viajes que pasan por allí.",
        lead: "Pasado el puerto de Tizi n'Tichka, en la antigua ruta de las caravanas entre el Sáhara y Marrakech, el ksar de Aït Benhaddou se alza sobre el río Ounila: uno de los pueblos de tierra más bellos de Marruecos.",
        body: [
          "Sus casas fortificadas de tierra roja, Patrimonio de la Humanidad de la UNESCO, suben por la colina hasta un antiguo granero con vistas al valle. El ksar ha sido escenario de muchas películas y series, y aún viven allí algunas familias.",
          "Muy cerca, Ouarzazate es la puerta del sur, con la kasba de Taourirt y sus estudios de cine. Aït Benhaddou se visita en una excursión larga desde Marrakech o como primera parada camino del valle del Dades y del Sáhara.",
        ],
        highlights: ["El puerto de Tizi n'Tichka en el Alto Atlas", "El ksar de Aït Benhaddou", "La kasba de Taourirt en Ouarzazate", "La ruta de las kasbas hacia el Sáhara"],
        bestTime: "De octubre a mayo; el verano es muy caluroso y el puerto del Tichka puede tener nieve en invierno.",
      },
      de: {
        name: "Aït Benhaddou & Ouarzazate",
        title: "Aït Benhaddou, das Lehmdorf an der Karawanenstraße",
        description: "Aït Benhaddou, UNESCO-geschützter Ksar an der alten Karawanenroute zwischen Sahara und Marrakesch, Ouarzazate und der Pass Tizi n'Tichka: Sehenswertes und die Reisen dorthin.",
        lead: "Jenseits des Passes Tizi n'Tichka, an der alten Karawanenstraße zwischen Sahara und Marrakesch, thront der Ksar Aït Benhaddou über dem Ounila-Fluss: eines der schönsten Lehmdörfer Marokkos.",
        body: [
          "Seine befestigten Häuser aus rotem Lehm, UNESCO-Weltkulturerbe, ziehen sich den Hügel hinauf bis zu einem alten Speicher mit Blick über das Tal. Der Ksar war Kulisse vieler Filme und Serien, und noch immer leben einige Familien dort.",
          "Ganz in der Nähe ist Ouarzazate das Tor zum Süden, mit der Kasbah Taourirt und seinen Filmstudios. Aït Benhaddou ist ein langer Tagesausflug ab Marrakesch oder die erste Etappe auf dem Weg ins Dades-Tal und in die Sahara.",
        ],
        highlights: ["Der Pass Tizi n'Tichka im Hohen Atlas", "Der Ksar Aït Benhaddou", "Die Kasbah Taourirt in Ouarzazate", "Die Straße der Kasbahs Richtung Sahara"],
        bestTime: "Oktober bis Mai; der Sommer ist sehr heiß, und am Tichka-Pass kann im Winter Schnee liegen.",
      },
    },
  },
  {
    slug: "merzouga",
    image: "sa1-the-erg-chebbi-dunes-at-merzouga.jpg",
    match: { words: /merzouga|erg-chebbi/ },
    text: {
      en: {
        name: "Merzouga & Erg Chebbi",
        title: "Merzouga and the dunes of Erg Chebbi",
        description: "Merzouga and Erg Chebbi, Morocco’s most famous Sahara dunes: camel treks, nights in desert camps, sunrise on the dunes and the best season to go.",
        lead: "At the edge of the Sahara, near the Algerian border, the golden dunes of Erg Chebbi rise above the village of Merzouga: the classic image of the Moroccan desert.",
        body: [
          "The sand sea stretches over more than 20 km, with dunes well over 100 m high that change colour from orange to pink through the day. You ride a camel into the dunes at the end of the afternoon, watch the sunset from a crest and sleep in a desert camp under the stars.",
          "Merzouga is far from Marrakech, so it is usually reached on a journey of three days or more through the Atlas, the kasbahs and the Dades and Todra gorges, or on the way between Marrakech and Fès.",
        ],
        highlights: ["Camel trek into the dunes", "Sunset and sunrise from the crests", "A night in a desert camp", "The road through the Dades and Todra gorges"],
        bestTime: "October to April; nights are cold in December and January, and the heat is extreme from June to August.",
      },
      da: {
        name: "Merzouga og Erg Chebbi",
        title: "Merzouga og klitterne i Erg Chebbi",
        description: "Merzouga og Erg Chebbi, Marokkos mest berømte sandklitter i Sahara: kamelture, nætter i ørkenlejr, solopgang over klitterne og bedste rejsetid.",
        lead: "I udkanten af Sahara, nær grænsen til Algeriet, rejser de gyldne klitter i Erg Chebbi sig over landsbyen Merzouga: det klassiske billede af den marokkanske ørken.",
        body: [
          "Sandhavet strækker sig over mere end 20 km, med klitter på et godt stykke over 100 m, der skifter farve fra orange til rosa i løbet af dagen. Du rider på kamel ind i klitterne sidst på eftermiddagen, ser solnedgangen fra en sandkam og sover i en ørkenlejr under stjernerne.",
          "Merzouga ligger langt fra Marrakech, så man rejser normalt dertil på en tur på tre dage eller mere gennem Atlas, forbi kasbaherne og kløfterne Dadès og Todra, eller på vejen mellem Marrakech og Fès.",
        ],
        highlights: ["Kameltur ind i klitterne", "Solnedgang og solopgang fra sandkammene", "En nat i ørkenlejr", "Vejen gennem kløfterne Dadès og Todra"],
        bestTime: "Oktober til april; nætterne er kolde i december og januar, og varmen er ekstrem fra juni til august.",
      },
      no: {
        name: "Merzouga og Erg Chebbi",
        title: "Merzouga og sanddynene i Erg Chebbi",
        description: "Merzouga og Erg Chebbi, Marokkos mest berømte sanddyner i Sahara: kamelturer, netter i ørkenleir, soloppgang over dynene og beste reisetid.",
        lead: "I utkanten av Sahara, nær grensen til Algerie, reiser de gylne sanddynene i Erg Chebbi seg over landsbyen Merzouga: det klassiske bildet av den marokkanske ørkenen.",
        body: [
          "Sandhavet strekker seg over mer enn 20 km, med dyner på godt over 100 m som skifter farge fra oransje til rosa gjennom dagen. Du rir på kamel inn i dynene sent på ettermiddagen, ser solnedgangen fra en sandrygg og sover i en ørkenleir under stjernene.",
          "Merzouga ligger langt fra Marrakech, så dit reiser man vanligvis på en tur på tre dager eller mer gjennom Atlas, forbi kasbaene og kløftene Dadès og Todra, eller på veien mellom Marrakech og Fès.",
        ],
        highlights: ["Kameltur inn i sanddynene", "Solnedgang og soloppgang fra sandryggene", "En natt i ørkenleir", "Veien gjennom kløftene Dadès og Todra"],
        bestTime: "Oktober til april; nettene er kalde i desember og januar, og varmen er ekstrem fra juni til august.",
      },
      sv: {
        name: "Merzouga & Erg Chebbi",
        title: "Merzouga och dynerna i Erg Chebbi",
        description: "Merzouga och Erg Chebbi, Marockos mest berömda Sahara-dyner: kameltrekking, nätter i ökenläger, soluppgång över dynerna och bästa årstiden att åka.",
        lead: "I utkanten av Sahara, nära gränsen till Algeriet, reser sig de gyllene dynerna i Erg Chebbi över byn Merzouga: den klassiska bilden av den marockanska öknen.",
        body: [
          "Sandhavet sträcker sig över mer än 20 km, med dyner som är betydligt högre än 100 m och som skiftar färg från orange till rosa under dagen. Du rider på kamel in bland dynerna sent på eftermiddagen, ser solnedgången från en dynkam och sover i ett ökenläger under stjärnorna.",
          "Merzouga ligger långt från Marrakech, så man kommer dit oftast på en resa på tre dagar eller mer genom Atlas, kasbahorna och Dades- och Todraklyftorna, eller på vägen mellan Marrakech och Fès.",
        ],
        highlights: ["Kameltrekking bland dynerna", "Solnedgång och soluppgång från dynkammarna", "En natt i ett ökenläger", "Vägen genom Dades- och Todraklyftorna"],
        bestTime: "Oktober till april; nätterna är kalla i december och januari, och hettan är extrem från juni till augusti.",
      },
      pl: {
        name: "Merzouga i Erg Chebbi",
        title: "Merzouga i wydmy Erg Chebbi",
        description: "Merzouga i Erg Chebbi, najsłynniejsze saharyjskie wydmy Maroka: przejażdżki na wielbłądach, noce w obozach na pustyni, wschód słońca na wydmach i najlepsza pora na wyjazd.",
        lead: "Na skraju Sahary, niedaleko granicy z Algierią, nad wioską Merzouga wznoszą się złote wydmy Erg Chebbi: klasyczny obraz marokańskiej pustyni.",
        body: [
          "Morze piasku ciągnie się przez ponad 20 km, a wydmy sięgające znacznie powyżej 100 m w ciągu dnia zmieniają barwę z pomarańczowej na różową. Pod koniec popołudnia wjeżdżasz na wielbłądzie między wydmy, oglądasz zachód słońca z grani i śpisz w obozie na pustyni pod gwiazdami.",
          "Merzouga leży daleko od Marrakeszu, dlatego zwykle dociera się tu podczas co najmniej trzydniowej podróży przez Atlas, kazby oraz wąwozy Dadès i Todra albo w drodze między Marrakeszem a Fezem.",
        ],
        highlights: ["Przejażdżka na wielbłądzie wśród wydm", "Zachód i wschód słońca z grani wydm", "Noc w obozie na pustyni", "Droga przez wąwozy Dadès i Todra"],
        bestTime: "Od października do kwietnia; w grudniu i styczniu noce są zimne, a od czerwca do sierpnia panuje skrajny upał.",
      },
      it: {
        name: "Merzouga ed Erg Chebbi",
        title: "Merzouga e le dune dell'Erg Chebbi",
        description: "Merzouga ed Erg Chebbi, le dune sahariane più famose del Marocco: giri in cammello, notti nei campi tendati, alba sulle dune e la stagione migliore per andarci.",
        lead: "Ai margini del Sahara, vicino al confine algerino, le dune dorate dell'Erg Chebbi si alzano sopra il villaggio di Merzouga: l'immagine classica del deserto marocchino.",
        body: [
          "Il mare di sabbia si estende per oltre 20 km, con dune ben più alte di 100 m che durante il giorno passano dall'arancione al rosa. Nel tardo pomeriggio si entra tra le dune in cammello, si guarda il tramonto da una cresta e si dorme in un campo nel deserto sotto le stelle.",
          "Merzouga è lontana da Marrakech, perciò di solito la si raggiunge con un viaggio di tre giorni o più attraverso l'Atlante, le kasbah e le gole del Dadès e del Todra, oppure lungo il tragitto tra Marrakech e Fès.",
        ],
        highlights: ["Giro in cammello tra le dune", "Tramonto e alba dalle creste", "Una notte in un campo nel deserto", "La strada delle gole del Dadès e del Todra"],
        bestTime: "Da ottobre ad aprile; le notti sono fredde a dicembre e gennaio e il caldo è estremo da giugno ad agosto.",
      },
      fr: {
        name: "Merzouga et Erg Chebbi",
        title: "Merzouga et les dunes de l'Erg Chebbi",
        description: "Merzouga et l'Erg Chebbi, les dunes du Sahara les plus célèbres du Maroc : balade à dos de dromadaire, nuit en bivouac, lever du soleil sur les dunes et meilleure saison.",
        lead: "Aux portes du Sahara, près de la frontière algérienne, les dunes dorées de l'Erg Chebbi dominent le village de Merzouga : l'image même du désert marocain.",
        body: [
          "Cette mer de sable s'étend sur plus de 20 km, avec des dunes de bien plus de 100 m qui passent de l'orange au rose au fil de la journée. En fin d'après-midi, vous partez à dos de dromadaire dans les dunes, admirez le coucher du soleil depuis une crête et dormez dans un bivouac sous les étoiles.",
          "Merzouga est loin de Marrakech : on la rejoint en général lors d'un voyage de trois jours ou plus par l'Atlas, les kasbahs et les gorges du Dadès et du Todra, ou entre Marrakech et Fès.",
        ],
        highlights: ["Balade à dos de dromadaire dans les dunes", "Coucher et lever du soleil depuis les crêtes", "Une nuit en bivouac", "La route des gorges du Dadès et du Todra"],
        bestTime: "D'octobre à avril ; nuits froides en décembre et janvier, chaleur extrême de juin à août.",
      },
      es: {
        name: "Merzouga y Erg Chebbi",
        title: "Merzouga y las dunas del Erg Chebbi",
        description: "Merzouga y el Erg Chebbi, las dunas del Sáhara más famosas de Marruecos: paseos en camello, noches en campamentos, amaneceres sobre las dunas y la mejor época.",
        lead: "A las puertas del Sáhara, cerca de la frontera con Argelia, las dunas doradas del Erg Chebbi se alzan sobre el pueblo de Merzouga: la imagen clásica del desierto marroquí.",
        body: [
          "Este mar de arena se extiende más de 20 km, con dunas de bastante más de 100 m que pasan del naranja al rosa a lo largo del día. Al final de la tarde entras en las dunas en camello, ves la puesta de sol desde una cresta y duermes en un campamento bajo las estrellas.",
          "Merzouga está lejos de Marrakech, así que se suele llegar en un viaje de tres días o más por el Atlas, las kasbas y las gargantas del Dades y del Todra, o entre Marrakech y Fez.",
        ],
        highlights: ["Paseo en camello por las dunas", "Puesta de sol y amanecer desde las crestas", "Una noche en un campamento del desierto", "La ruta de las gargantas del Dades y del Todra"],
        bestTime: "De octubre a abril; noches frías en diciembre y enero, y calor extremo de junio a agosto.",
      },
      de: {
        name: "Merzouga & Erg Chebbi",
        title: "Merzouga und die Dünen des Erg Chebbi",
        description: "Merzouga und der Erg Chebbi, die berühmtesten Sahara-Dünen Marokkos: Kamelritte, Nächte im Wüstencamp, Sonnenaufgang über den Dünen und die beste Reisezeit.",
        lead: "Am Rand der Sahara, nahe der algerischen Grenze, erheben sich die goldenen Dünen des Erg Chebbi über dem Dorf Merzouga: das klassische Bild der marokkanischen Wüste.",
        body: [
          "Das Sandmeer erstreckt sich über mehr als 20 km, mit Dünen von weit über 100 m Höhe, die im Laufe des Tages von Orange zu Rosa wechseln. Am späten Nachmittag reiten Sie auf dem Kamel in die Dünen, sehen den Sonnenuntergang von einem Kamm und schlafen in einem Wüstencamp unter den Sternen.",
          "Merzouga liegt weit von Marrakesch entfernt und wird meist auf einer Reise von drei oder mehr Tagen über den Atlas, die Kasbahs und die Dades- und Todra-Schlucht erreicht, oder auf dem Weg zwischen Marrakesch und Fès.",
        ],
        highlights: ["Kamelritt in die Dünen", "Sonnenuntergang und -aufgang von den Dünenkämmen", "Eine Nacht im Wüstencamp", "Die Route durch die Dades- und Todra-Schlucht"],
        bestTime: "Oktober bis April; kalte Nächte im Dezember und Januar, extreme Hitze von Juni bis August.",
      },
    },
  },
  {
    slug: "erg-chegaga",
    image: "dr6-camel-caravan-crossing-the-dunes-near-zagora.jpg",
    match: { words: /chegaga|chigaga|zagora|mhamid|draa/ },
    text: {
      en: {
        name: "Erg Chegaga & Zagora",
        title: "Erg Chegaga, the wild dunes beyond Zagora",
        description: "Erg Chegaga and Zagora: the Draa valley and its palm groves, the wild dunes reached by 4×4 from M’Hamid, desert camps and the best season to go.",
        lead: "South of Zagora, at the end of the Draa valley, the dunes of Erg Chegaga are reached only by 4×4 tracks: a wilder, quieter Sahara than Merzouga.",
        body: [
          "The road from Marrakech crosses the Tichka pass and follows the Draa valley, a long ribbon of palm groves and kasbahs, to Zagora and M’Hamid. From there, a desert track leads to the dunes, where you spend the night in a camp far from everything.",
          "For a shorter escape, Zagora and its nearby dunes can be reached in two days from Marrakech; Erg Chegaga needs three days or more.",
        ],
        highlights: ["The palm groves and kasbahs of the Draa valley", "The 4×4 track from M’Hamid", "Wild, quiet dunes", "A night in a remote desert camp"],
        bestTime: "October to April; the summer heat is extreme and winter nights are cold.",
      },
      da: {
        name: "Erg Chegaga og Zagora",
        title: "Erg Chegaga, de vilde klitter bag Zagora",
        description: "Erg Chegaga og Zagora: Draa-dalen og palmelundene, de vilde klitter, du når med 4×4 fra M’Hamid, ørkenlejre og bedste rejsetid.",
        lead: "Syd for Zagora, hvor Draa-dalen slutter, ligger klitterne i Erg Chegaga, som kun kan nås ad 4×4-spor: et vildere og mere stille Sahara end Merzouga.",
        body: [
          "Vejen fra Marrakech krydser Tichka-passet og følger Draa-dalen, et langt bånd af palmelunde og kasbaher, til Zagora og M’Hamid. Derfra fører et ørkenspor til klitterne, hvor du overnatter i en lejr langt fra alt.",
          "På en kortere tur kan du nå Zagora og klitterne i nærheden på to dage fra Marrakech; Erg Chegaga kræver tre dage eller mere.",
        ],
        highlights: ["Palmelundene og kasbaherne i Draa-dalen", "4×4-sporet fra M’Hamid", "Vilde, stille klitter", "En nat i en afsidesliggende ørkenlejr"],
        bestTime: "Oktober til april; sommervarmen er ekstrem, og vinternætterne er kolde.",
      },
      no: {
        name: "Erg Chegaga og Zagora",
        title: "Erg Chegaga, de ville sanddynene bortenfor Zagora",
        description: "Erg Chegaga og Zagora: Draa-dalen og palmelundene, de ville sanddynene du når med 4×4 fra M’Hamid, ørkenleirer og beste reisetid.",
        lead: "Sør for Zagora, der Draa-dalen slutter, ligger sanddynene i Erg Chegaga, som bare kan nås på 4×4-spor: et villere og stillere Sahara enn Merzouga.",
        body: [
          "Veien fra Marrakech krysser Tichka-passet og følger Draa-dalen, et langt bånd av palmelunder og kasbaer, til Zagora og M’Hamid. Derfra fører et ørkenspor til sanddynene, der du overnatter i en leir langt fra alt.",
          "For en kortere tur kan du nå Zagora og sanddynene i nærheten på to dager fra Marrakech; Erg Chegaga krever tre dager eller mer.",
        ],
        highlights: ["Palmelundene og kasbaene i Draa-dalen", "4×4-sporet fra M’Hamid", "Ville, stille sanddyner", "En natt i en avsidesliggende ørkenleir"],
        bestTime: "Oktober til april; sommervarmen er ekstrem, og vinternettene er kalde.",
      },
      sv: {
        name: "Erg Chegaga & Zagora",
        title: "Erg Chegaga, de vilda dynerna bortom Zagora",
        description: "Erg Chegaga och Zagora: Draadalen och dess palmlundar, de vilda dynerna som nås med fyrhjulsdrift från M’Hamid, ökenläger och bästa årstiden att åka.",
        lead: "Söder om Zagora, i änden av Draadalen, nås dynerna i Erg Chegaga bara längs spår för fyrhjulsdrivna fordon: en vildare och stillsammare Sahara än Merzouga.",
        body: [
          "Vägen från Marrakech korsar Tichkapasset och följer Draadalen, ett långt band av palmlundar och kasbahor, till Zagora och M’Hamid. Därifrån leder ett ökenspår till dynerna, där du tillbringar natten i ett läger långt från allt.",
          "För en kortare utflykt nås Zagora och dess närliggande dyner på två dagar från Marrakech; Erg Chegaga kräver tre dagar eller mer.",
        ],
        highlights: ["Palmlundarna och kasbahorna i Draadalen", "Spåret för fyrhjulsdrift från M’Hamid", "Vilda, stilla dyner", "En natt i ett avlägset ökenläger"],
        bestTime: "Oktober till april; sommarhettan är extrem och vinternätterna är kalla.",
      },
      pl: {
        name: "Erg Chegaga i Zagora",
        title: "Erg Chegaga, dzikie wydmy za Zagorą",
        description: "Erg Chegaga i Zagora: dolina Draa i jej gaje palmowe, dzikie wydmy, do których dojeżdża się z M’Hamid samochodem 4×4, obozy na pustyni i najlepsza pora na wyjazd.",
        lead: "Na południe od Zagory, na końcu doliny Draa, do wydm Erg Chegaga prowadzą tylko szlaki dla samochodów 4×4: to Sahara dziksza i spokojniejsza niż w Merzoudze.",
        body: [
          "Droga z Marrakeszu przecina przełęcz Tichka i prowadzi doliną Draa, długą wstęgą gajów palmowych i kazb, do Zagory i M’Hamid. Stamtąd pustynny szlak wiedzie na wydmy, gdzie spędzasz noc w obozie z dala od wszystkiego.",
          "Jeśli masz mniej czasu, do Zagory i pobliskich wydm dotrzesz w dwa dni z Marrakeszu; na Erg Chegaga potrzeba trzech dni lub więcej.",
        ],
        highlights: ["Gaje palmowe i kazby doliny Draa", "Przejazd 4×4 z M’Hamid", "Dzikie, ciche wydmy", "Noc w odległym obozie na pustyni"],
        bestTime: "Od października do kwietnia; letni upał jest skrajny, a zimowe noce są chłodne.",
      },
      it: {
        name: "Erg Chegaga e Zagora",
        title: "Erg Chegaga, le dune selvagge oltre Zagora",
        description: "Erg Chegaga e Zagora: la valle del Draa e i suoi palmeti, le dune selvagge raggiunte in 4×4 da M'Hamid, i campi nel deserto e la stagione migliore per andarci.",
        lead: "A sud di Zagora, in fondo alla valle del Draa, le dune dell'Erg Chegaga si raggiungono solo con piste in 4×4: un Sahara più selvaggio e tranquillo di Merzouga.",
        body: [
          "La strada da Marrakech supera il passo Tichka e segue la valle del Draa, un lungo nastro di palmeti e kasbah, fino a Zagora e M'Hamid. Da lì una pista nel deserto porta alle dune, dove si passa la notte in un campo lontano da tutto.",
          "Per una fuga più breve, Zagora e le dune vicine si raggiungono in due giorni da Marrakech; per l'Erg Chegaga ne servono tre o più.",
        ],
        highlights: ["I palmeti e le kasbah della valle del Draa", "La pista in 4×4 da M'Hamid", "Dune selvagge e silenziose", "Una notte in un campo isolato nel deserto"],
        bestTime: "Da ottobre ad aprile; il caldo estivo è estremo e le notti invernali sono fredde.",
      },
      fr: {
        name: "Erg Chegaga et Zagora",
        title: "L'Erg Chegaga, les dunes sauvages au-delà de Zagora",
        description: "L'Erg Chegaga et Zagora : la vallée du Drâa et ses palmeraies, les dunes sauvages rejointes en 4x4 depuis M'Hamid, les bivouacs et la meilleure saison.",
        lead: "Au sud de Zagora, au bout de la vallée du Drâa, les dunes de l'Erg Chegaga ne se rejoignent que par des pistes en 4x4 : un Sahara plus sauvage et plus calme que Merzouga.",
        body: [
          "La route depuis Marrakech franchit le col du Tichka et suit la vallée du Drâa, long ruban de palmeraies et de kasbahs, jusqu'à Zagora et M'Hamid. De là, une piste mène aux dunes, où vous passez la nuit dans un bivouac loin de tout.",
          "Pour une escapade plus courte, Zagora et ses dunes proches se rejoignent en deux jours depuis Marrakech ; l'Erg Chegaga demande trois jours ou plus.",
        ],
        highlights: ["Les palmeraies et les kasbahs de la vallée du Drâa", "La piste en 4x4 depuis M'Hamid", "Des dunes sauvages et paisibles", "Une nuit dans un bivouac isolé"],
        bestTime: "D'octobre à avril ; chaleur extrême en été et nuits froides en hiver.",
      },
      es: {
        name: "Erg Chegaga y Zagora",
        title: "El Erg Chegaga, las dunas salvajes más allá de Zagora",
        description: "El Erg Chegaga y Zagora: el valle del Draa y sus palmerales, las dunas salvajes a las que se llega en 4x4 desde M'Hamid, los campamentos y la mejor época.",
        lead: "Al sur de Zagora, al final del valle del Draa, a las dunas del Erg Chegaga solo se llega por pistas en 4x4: un Sáhara más salvaje y tranquilo que Merzouga.",
        body: [
          "La carretera desde Marrakech cruza el puerto del Tichka y sigue el valle del Draa, una larga cinta de palmerales y kasbas, hasta Zagora y M'Hamid. Desde allí, una pista lleva a las dunas, donde pasas la noche en un campamento lejos de todo.",
          "Para una escapada más corta, Zagora y sus dunas cercanas se alcanzan en dos días desde Marrakech; el Erg Chegaga necesita tres días o más.",
        ],
        highlights: ["Los palmerales y kasbas del valle del Draa", "La pista en 4x4 desde M'Hamid", "Dunas salvajes y tranquilas", "Una noche en un campamento aislado"],
        bestTime: "De octubre a abril; el calor del verano es extremo y las noches de invierno, frías.",
      },
      de: {
        name: "Erg Chegaga & Zagora",
        title: "Erg Chegaga, die wilden Dünen hinter Zagora",
        description: "Erg Chegaga und Zagora: das Draa-Tal mit seinen Palmenhainen, die wilden Dünen, die man per 4x4 ab M'Hamid erreicht, Wüstencamps und die beste Reisezeit.",
        lead: "Südlich von Zagora, am Ende des Draa-Tals, sind die Dünen des Erg Chegaga nur über 4x4-Pisten zu erreichen: eine wildere, ruhigere Sahara als Merzouga.",
        body: [
          "Die Straße ab Marrakesch überquert den Tichka-Pass und folgt dem Draa-Tal, einem langen Band aus Palmenhainen und Kasbahs, bis Zagora und M'Hamid. Von dort führt eine Wüstenpiste zu den Dünen, wo Sie in einem Camp fernab von allem übernachten.",
          "Für einen kürzeren Ausflug erreichen Sie Zagora und die nahen Dünen in zwei Tagen ab Marrakesch; für den Erg Chegaga braucht es drei Tage oder mehr.",
        ],
        highlights: ["Palmenhaine und Kasbahs im Draa-Tal", "Die 4x4-Piste ab M'Hamid", "Wilde, stille Dünen", "Eine Nacht in einem abgelegenen Wüstencamp"],
        bestTime: "Oktober bis April; im Sommer extreme Hitze, im Winter kalte Nächte.",
      },
    },
  },
  {
    slug: "essaouira",
    image: "co4-essaouira-ramparts-and-blue-boats.jpg",
    match: { words: /essaouira|atlantic|coast|beach/ },
    text: {
      en: {
        name: "Essaouira",
        title: "Essaouira, the windy port on the Atlantic",
        description: "Essaouira, the former Mogador: UNESCO-listed medina, ramparts and blue fishing boats, seafood by the ocean, beaches and water sports, a day trip from Marrakech.",
        lead: "About three hours west of Marrakech, Essaouira, the former Mogador, is a fortified port on the Atlantic with a relaxed, artistic atmosphere.",
        body: [
          "Its 18th-century medina, a UNESCO World Heritage site, is a grid of whitewashed houses with blue shutters, souks, galleries and thuya wood workshops, closed by ramparts facing the ocean. In the harbour, blue fishing boats bring in the fish grilled a few steps away.",
          "The steady trade winds make Essaouira a favourite spot for surfing, windsurfing and kitesurfing, and the long beach is perfect for a camel or horse ride. On the way from Marrakech, argan tree forests and women’s cooperatives line the road.",
        ],
        highlights: ["The medina and the Skala ramparts", "Blue boats and grilled fish at the harbour", "Argan cooperatives on the way", "Beach rides and water sports"],
        bestTime: "All year; its ocean breeze keeps summer cooler than Marrakech.",
      },
      da: {
        name: "Essaouira",
        title: "Essaouira, vindens havn ved Atlanterhavet",
        description: "Essaouira, det tidligere Mogador: UNESCO-listet medina, bymure og blå fiskerbåde, fisk og skaldyr ved havet, strande og vandsport, en dagstur fra Marrakech.",
        lead: "Omkring tre timer vest for Marrakech ligger Essaouira, det tidligere Mogador, en befæstet havneby ved Atlanterhavet med en afslappet, kunstnerisk stemning.",
        body: [
          "Medinaen fra 1700-tallet, som står på UNESCOs verdensarvsliste, er et net af hvidkalkede huse med blå skodder, souker, gallerier og værksteder for thujatræ, omkranset af bymure mod havet. I havnen kommer blå fiskerbåde ind med den fisk, der grilles få skridt derfra.",
          "De jævne passatvinde gør Essaouira til et yndet sted til surfing, windsurfing og kitesurfing, og den lange strand er perfekt til en tur på kamel- eller hesteryg. På vejen fra Marrakech ligger skove af argantræer og kvindekooperativer.",
        ],
        highlights: ["Medinaen og Skala-murene", "Blå både og grillet fisk i havnen", "Argankooperativer undervejs", "Rideture på stranden og vandsport"],
        bestTime: "Hele året; havbrisen gør sommeren svalere end i Marrakech.",
      },
      no: {
        name: "Essaouira",
        title: "Essaouira, vindens havn ved Atlanterhavet",
        description: "Essaouira, det tidligere Mogador: UNESCO-oppført medina, bymurer og blå fiskebåter, sjømat ved havet, strender og vannsport, en dagstur fra Marrakech.",
        lead: "Omtrent tre timer vest for Marrakech ligger Essaouira, det tidligere Mogador, en befestet havneby ved Atlanterhavet med en avslappet, kunstnerisk stemning.",
        body: [
          "Medinaen fra 1700-tallet, som står på UNESCOs verdensarvliste, er et rutenett av hvitkalkede hus med blå skodder, souker, gallerier og verksteder for thujatre, omkranset av bymurer mot havet. I havnen kommer blå fiskebåter inn med fisken som grilles noen få skritt unna.",
          "De jevne passatvindene gjør Essaouira til et yndet sted for surfing, vindsurfing og kitesurfing, og den lange stranden er perfekt for en tur på kamel- eller hesteryggen. På veien fra Marrakech ligger skoger av argantrær og kvinnekooperativer.",
        ],
        highlights: ["Medinaen og Skala-murene", "Blå båter og grillet fisk i havnen", "Argankooperativer underveis", "Rideturer på stranden og vannsport"],
        bestTime: "Hele året; havbrisen gjør sommeren svalere enn i Marrakech.",
      },
      sv: {
        name: "Essaouira",
        title: "Essaouira, den blåsiga hamnstaden vid Atlanten",
        description: "Essaouira, forna Mogador: medina på Unescos världsarvslista, stadsmurar och blå fiskebåtar, skaldjur vid havet, stränder och vattensporter, en dagsutflykt från Marrakech.",
        lead: "Ungefär tre timmar väster om Marrakech ligger Essaouira, forna Mogador, en befäst hamnstad vid Atlanten med en avslappnad, konstnärlig stämning.",
        body: [
          "Medinan från 1700-talet, som står på Unescos världsarvslista, är ett rutnät av vitkalkade hus med blå fönsterluckor, souker, gallerier och verkstäder för thuyaträ, avgränsat av murar som vetter mot havet. I hamnen kommer de blå fiskebåtarna in med fisk som grillas några steg bort.",
          "De stadiga passadvindarna gör Essaouira till en favoritplats för surfing, vindsurfing och kitesurfing, och den långa stranden passar perfekt för en kamel- eller ridtur. På vägen från Marrakech kantas landsvägen av arganskogar och kvinnokooperativ.",
        ],
        highlights: ["Medinan och Skala-murarna", "Blå båtar och grillad fisk i hamnen", "Argankooperativ på vägen", "Ridturer på stranden och vattensporter"],
        bestTime: "Hela året; havsbrisen gör sommaren svalare än i Marrakech.",
      },
      pl: {
        name: "Essaouira",
        title: "Essaouira, wietrzny port nad Atlantykiem",
        description: "Essaouira, dawny Mogador: medyna z listy UNESCO, mury obronne i niebieskie łodzie rybackie, owoce morza nad oceanem, plaże i sporty wodne, wycieczka jednodniowa z Marrakeszu.",
        lead: "Około trzech godzin drogi na zachód od Marrakeszu leży Essaouira, dawny Mogador: warowny port nad Atlantykiem o swobodnej, artystycznej atmosferze.",
        body: [
          "XVIII-wieczna medyna, wpisana na listę światowego dziedzictwa UNESCO, to regularna siatka bielonych domów z niebieskimi okiennicami, suków, galerii i warsztatów obróbki drewna tui, zamknięta murami zwróconymi ku oceanowi. W porcie niebieskie łodzie rybackie przywożą ryby, które kilka kroków dalej trafiają na grill.",
          "Stałe pasaty sprawiają, że Essaouira to ulubione miejsce miłośników surfingu, windsurfingu i kitesurfingu, a długa plaża świetnie nadaje się na przejażdżkę na wielbłądzie lub konno. Po drodze z Marrakeszu mija się lasy arganowe i spółdzielnie kobiet.",
        ],
        highlights: ["Medyna i mury Skala", "Niebieskie łodzie i grillowane ryby w porcie", "Spółdzielnie arganowe po drodze", "Przejażdżki po plaży i sporty wodne"],
        bestTime: "Cały rok; dzięki bryzie znad oceanu lato jest tu chłodniejsze niż w Marrakeszu.",
      },
      it: {
        name: "Essaouira",
        title: "Essaouira, il porto ventoso sull'Atlantico",
        description: "Essaouira, l'antica Mogador: medina patrimonio UNESCO, bastioni e barche blu, pesce in riva all'oceano, spiagge e sport acquatici, in gita da Marrakech.",
        lead: "Circa tre ore a ovest di Marrakech, Essaouira, l'antica Mogador, è un porto fortificato sull'Atlantico dall'atmosfera rilassata e artistica.",
        body: [
          "La sua medina del XVIII secolo, patrimonio mondiale UNESCO, è una griglia di case bianche con le imposte blu, suk, gallerie e botteghe del legno di tuia, chiusa da bastioni affacciati sull'oceano. Nel porto le barche blu scaricano il pesce che viene grigliato a pochi passi.",
          "Gli alisei costanti fanno di Essaouira una meta amata per il surf, il windsurf e il kitesurf, e la lunga spiaggia è perfetta per una passeggiata in cammello o a cavallo. Lungo la strada da Marrakech si incontrano foreste di argan e cooperative femminili.",
        ],
        highlights: ["La medina e i bastioni della Skala", "Barche blu e pesce alla griglia al porto", "Cooperative di argan lungo la strada", "Passeggiate sulla spiaggia e sport acquatici"],
        bestTime: "Tutto l'anno; la brezza dell'oceano rende l'estate più fresca che a Marrakech.",
      },
      fr: {
        name: "Essaouira",
        title: "Essaouira, le port venté de l'Atlantique",
        description: "Essaouira, l'ancienne Mogador : médina classée par l'UNESCO, remparts et barques bleues, poisson grillé face à l'océan, plages et sports de glisse, en excursion depuis Marrakech.",
        lead: "À environ trois heures à l'ouest de Marrakech, Essaouira, l'ancienne Mogador, est un port fortifié sur l'Atlantique à l'atmosphère détendue et artistique.",
        body: [
          "Sa médina du XVIIIe siècle, inscrite au patrimoine mondial de l'UNESCO, aligne maisons blanchies aux volets bleus, souks, galeries et ateliers de bois de thuya, fermée par des remparts face à l'océan. Au port, les barques bleues ramènent le poisson grillé à quelques pas.",
          "Les alizés réguliers font d'Essaouira un spot apprécié pour le surf, la planche à voile et le kitesurf, et la longue plage se prête aux balades à dos de dromadaire ou à cheval. Sur la route depuis Marrakech, forêts d'arganiers et coopératives de femmes bordent le chemin.",
        ],
        highlights: ["La médina et les remparts de la Skala", "Barques bleues et poisson grillé au port", "Coopératives d'argan sur la route", "Balades sur la plage et sports de glisse"],
        bestTime: "Toute l'année ; la brise océane rend l'été plus frais qu'à Marrakech.",
      },
      es: {
        name: "Essaouira",
        title: "Essaouira, el puerto ventoso del Atlántico",
        description: "Essaouira, la antigua Mogador: medina Patrimonio de la UNESCO, murallas y barcas azules, pescado a la brasa frente al océano, playas y deportes de viento, en excursión desde Marrakech.",
        lead: "A unas tres horas al oeste de Marrakech, Essaouira, la antigua Mogador, es un puerto amurallado en el Atlántico con un ambiente relajado y artístico.",
        body: [
          "Su medina del siglo XVIII, Patrimonio de la Humanidad de la UNESCO, es una cuadrícula de casas encaladas con contraventanas azules, zocos, galerías y talleres de madera de tuya, cerrada por murallas frente al océano. En el puerto, las barcas azules traen el pescado que se asa a pocos pasos.",
          "Los vientos alisios constantes convierten Essaouira en un lugar muy apreciado para el surf, el windsurf y el kitesurf, y su larga playa es perfecta para pasear en camello o a caballo. En la carretera desde Marrakech hay bosques de arganes y cooperativas de mujeres.",
        ],
        highlights: ["La medina y las murallas de la Skala", "Barcas azules y pescado a la brasa en el puerto", "Cooperativas de argán por el camino", "Paseos por la playa y deportes de viento"],
        bestTime: "Todo el año; la brisa del océano hace el verano más fresco que en Marrakech.",
      },
      de: {
        name: "Essaouira",
        title: "Essaouira, der windige Hafen am Atlantik",
        description: "Essaouira, das frühere Mogador: UNESCO-geschützte Medina, Festungsmauern und blaue Fischerboote, gegrillter Fisch am Meer, Strände und Wassersport, als Tagesausflug ab Marrakesch.",
        lead: "Rund drei Stunden westlich von Marrakesch liegt Essaouira, das frühere Mogador: ein befestigter Hafen am Atlantik mit entspannter, künstlerischer Atmosphäre.",
        body: [
          "Die Medina aus dem 18. Jahrhundert, UNESCO-Weltkulturerbe, ist ein Raster aus weiß getünchten Häusern mit blauen Fensterläden, Souks, Galerien und Thujaholz-Werkstätten, umschlossen von Festungsmauern zum Meer hin. Im Hafen bringen blaue Boote den Fisch, der wenige Schritte weiter gegrillt wird.",
          "Die beständigen Passatwinde machen Essaouira zu einem beliebten Ort zum Surfen, Windsurfen und Kitesurfen, und der lange Strand eignet sich für einen Kamel- oder Pferderitt. Auf dem Weg von Marrakesch säumen Arganwälder und Frauenkooperativen die Straße.",
        ],
        highlights: ["Die Medina und die Mauern der Skala", "Blaue Boote und gegrillter Fisch im Hafen", "Argan-Kooperativen unterwegs", "Strandritte und Wassersport"],
        bestTime: "Ganzjährig; die Meeresbrise hält den Sommer kühler als in Marrakesch.",
      },
    },
  },
  {
    slug: "fes",
    image: "fs1-the-fes-medina-at-sunset.jpg",
    match: { words: /(^|-)fe[sz](-|$)|imperial|northern/ },
    text: {
      en: {
        name: "Fès",
        title: "Fès, the oldest of the imperial cities",
        description: "Fès el-Bali, the world’s largest car-free medina: the Chouara tannery, al-Qarawiyyin, the souks and medersas, and the tours that link Fès with the Sahara and Marrakech.",
        lead: "Founded in the 9th century, Fès is Morocco’s spiritual and cultural capital, and its medina, Fès el-Bali, is one of the largest car-free urban areas in the world.",
        body: [
          "Behind its walls, thousands of lanes lead to souks organised by trade, carved medersas, the al-Qarawiyyin mosque and university, and the Chouara tannery, where hides are dyed in stone vats as they have been for centuries. The whole medina is a UNESCO World Heritage site.",
          "Fès is often the start or the end of a journey through the imperial cities, Meknes and the Roman ruins of Volubilis, or of a crossing of the Middle Atlas to the dunes of Merzouga.",
        ],
        highlights: ["The lanes and souks of Fès el-Bali", "The Chouara tannery", "The medersas and al-Qarawiyyin", "Meknes, Volubilis and the road to the Sahara"],
        bestTime: "March to May and September to November; summer is hot and winter can be cool and rainy.",
      },
      da: {
        name: "Fès",
        title: "Fès, den ældste af kongebyerne",
        description: "Fès el-Bali, verdens største bilfri medina: Chouara-garveriet, al-Qarawiyyin, soukerne og medersaerne, og de rundrejser, der forbinder Fès med Sahara og Marrakech.",
        lead: "Fès blev grundlagt i 800-tallet og er Marokkos åndelige og kulturelle hovedstad. Medinaen, Fès el-Bali, er et af de største bilfri byområder i verden.",
        body: [
          "Bag murene fører tusindvis af gyder til souker ordnet efter håndværk, udskårne medersaer, moskeen og universitetet al-Qarawiyyin og Chouara-garveriet, hvor skind farves i stenkar, som de er blevet det i århundreder. Hele medinaen står på UNESCOs verdensarvsliste.",
          "Fès er ofte starten eller slutningen på en rejse gennem kongebyerne, Meknès og de romerske ruiner i Volubilis eller på en rejse over Mellematlas til klitterne i Merzouga.",
        ],
        highlights: ["Gyderne og soukerne i Fès el-Bali", "Chouara-garveriet", "Medersaerne og al-Qarawiyyin", "Meknès, Volubilis og vejen til Sahara"],
        bestTime: "Marts til maj og september til november; sommeren er varm, og vinteren kan være kølig og regnfuld.",
      },
      no: {
        name: "Fès",
        title: "Fès, den eldste av keiserbyene",
        description: "Fès el-Bali, verdens største bilfrie medina: Chouara-garveriet, al-Qarawiyyin, soukene og medersaene, og rundreisene som knytter Fès til Sahara og Marrakech.",
        lead: "Fès ble grunnlagt på 800-tallet og er Marokkos åndelige og kulturelle hovedstad. Medinaen, Fès el-Bali, er et av de største bilfrie byområdene i verden.",
        body: [
          "Bak murene fører tusenvis av smug til souker ordnet etter håndverk, utskårne medersaer, moskeen og universitetet al-Qarawiyyin og Chouara-garveriet, der huder farges i steinkar slik de har blitt i århundrer. Hele medinaen står på UNESCOs verdensarvliste.",
          "Fès er ofte starten eller slutten på en reise gjennom keiserbyene, Meknès og de romerske ruinene i Volubilis, eller på en ferd over Midtre Atlas til sanddynene i Merzouga.",
        ],
        highlights: ["Smugene og soukene i Fès el-Bali", "Chouara-garveriet", "Medersaene og al-Qarawiyyin", "Meknès, Volubilis og veien til Sahara"],
        bestTime: "Mars til mai og september til november; sommeren er varm, og vinteren kan være kjølig og regnfull.",
      },
      sv: {
        name: "Fès",
        title: "Fès, den äldsta av kejsarstäderna",
        description: "Fès el-Bali, världens största bilfria medina: garveriet Chouara, al-Qarawiyyin, soukerna och medresorna, och de resor som förbinder Fès med Sahara och Marrakech.",
        lead: "Fès grundades på 800-talet och är Marockos andliga och kulturella huvudstad, och dess medina, Fès el-Bali, är ett av världens största bilfria stadsområden.",
        body: [
          "Bakom murarna leder tusentals gränder till souker ordnade efter hantverk, snidade medresor, al-Qarawiyyin-moskén och universitetet samt garveriet Chouara, där hudarna färgas i stenkar precis som man har gjort i århundraden. Hela medinan står på Unescos världsarvslista.",
          "Fès är ofta början eller slutet på en resa genom kejsarstäderna, Meknès och de romerska ruinerna i Volubilis, eller på en färd över Mellersta Atlas till dynerna i Merzouga.",
        ],
        highlights: ["Gränderna och soukerna i Fès el-Bali", "Garveriet Chouara", "Medresorna och al-Qarawiyyin", "Meknès, Volubilis och vägen mot Sahara"],
        bestTime: "Mars till maj och september till november; sommaren är het och vintern kan vara sval och regnig.",
      },
      pl: {
        name: "Fez",
        title: "Fez, najstarsze z cesarskich miast",
        description: "Fès el-Bali, największa na świecie medyna bez samochodów: garbarnia Chouara, al-Karawijjin, suki i medresy oraz wycieczki łączące Fez z Saharą i Marrakeszem.",
        lead: "Założony w IX wieku Fez to duchowa i kulturalna stolica Maroka, a jego medyna, Fès el-Bali, jest jednym z największych na świecie obszarów miejskich bez samochodów.",
        body: [
          "Za murami tysiące uliczek prowadzą do suków podzielonych według rzemiosł, bogato rzeźbionych medres, meczetu i uniwersytetu al-Karawijjin oraz garbarni Chouara, gdzie skóry od wieków farbuje się w kamiennych kadziach. Cała medyna jest wpisana na listę światowego dziedzictwa UNESCO.",
          "Fez często jest początkiem lub końcem podróży przez cesarskie miasta, Meknes i rzymskie ruiny Volubilis albo przeprawy przez Atlas Średni na wydmy Merzougi.",
        ],
        highlights: ["Uliczki i suki Fès el-Bali", "Garbarnia Chouara", "Medresy i al-Karawijjin", "Meknes, Volubilis i droga na Saharę"],
        bestTime: "Od marca do maja oraz od września do listopada; lato jest gorące, a zima bywa chłodna i deszczowa.",
      },
      it: {
        name: "Fès",
        title: "Fès, la più antica delle città imperiali",
        description: "Fès el-Bali, la più grande medina senza auto del mondo: la conceria Chouara, al-Qarawiyyin, i suk e le madrase, e i tour che collegano Fès al Sahara e a Marrakech.",
        lead: "Fondata nel IX secolo, Fès è la capitale spirituale e culturale del Marocco, e la sua medina, Fès el-Bali, è una delle più grandi aree urbane senza auto del mondo.",
        body: [
          "Dentro le mura, migliaia di vicoli portano a suk divisi per mestiere, madrase scolpite, la moschea e università di al-Qarawiyyin e la conceria Chouara, dove le pelli si tingono in vasche di pietra come secoli fa. Tutta la medina è patrimonio mondiale UNESCO.",
          "Fès è spesso l'inizio o la fine di un viaggio tra le città imperiali, Meknès e le rovine romane di Volubilis, o di una traversata del Medio Atlante verso le dune di Merzouga.",
        ],
        highlights: ["I vicoli e i suk di Fès el-Bali", "La conceria Chouara", "Le madrase e al-Qarawiyyin", "Meknès, Volubilis e la strada per il Sahara"],
        bestTime: "Da marzo a maggio e da settembre a novembre; l'estate è calda e l'inverno può essere fresco e piovoso.",
      },
      fr: {
        name: "Fès",
        title: "Fès, la plus ancienne des villes impériales",
        description: "Fès el-Bali, la plus grande médina piétonne du monde : la tannerie Chouara, la Quaraouiyine, les souks et médersas, et les circuits qui relient Fès au Sahara et à Marrakech.",
        lead: "Fondée au IXe siècle, Fès est la capitale spirituelle et culturelle du Maroc, et sa médina, Fès el-Bali, est l'un des plus grands espaces urbains sans voitures au monde.",
        body: [
          "Derrière ses remparts, des milliers de ruelles mènent aux souks organisés par métiers, aux médersas sculptées, à la mosquée et université Quaraouiyine et à la tannerie Chouara, où les peaux sont teintes dans des cuves de pierre comme depuis des siècles. Toute la médina est inscrite au patrimoine mondial de l'UNESCO.",
          "Fès est souvent le début ou la fin d'un voyage par les villes impériales, Meknès et les ruines romaines de Volubilis, ou d'une traversée du Moyen Atlas jusqu'aux dunes de Merzouga.",
        ],
        highlights: ["Les ruelles et les souks de Fès el-Bali", "La tannerie Chouara", "Les médersas et la Quaraouiyine", "Meknès, Volubilis et la route du Sahara"],
        bestTime: "De mars à mai et de septembre à novembre ; l'été est chaud et l'hiver peut être frais et pluvieux.",
      },
      es: {
        name: "Fez",
        title: "Fez, la más antigua de las ciudades imperiales",
        description: "Fez el-Bali, la mayor medina peatonal del mundo: la curtiduría Chouara, al-Qarawiyyin, los zocos y medersas, y los circuitos que unen Fez con el Sáhara y Marrakech.",
        lead: "Fundada en el siglo IX, Fez es la capital espiritual y cultural de Marruecos, y su medina, Fez el-Bali, es una de las mayores zonas urbanas sin coches del mundo.",
        body: [
          "Tras sus murallas, miles de callejuelas llevan a zocos organizados por oficios, medersas talladas, la mezquita y universidad de al-Qarawiyyin y la curtiduría Chouara, donde las pieles se tiñen en cubas de piedra como desde hace siglos. Toda la medina es Patrimonio de la Humanidad de la UNESCO.",
          "Fez suele ser el inicio o el final de un viaje por las ciudades imperiales, Mequinez y las ruinas romanas de Volubilis, o de una travesía del Atlas Medio hasta las dunas de Merzouga.",
        ],
        highlights: ["Las callejuelas y zocos de Fez el-Bali", "La curtiduría Chouara", "Las medersas y al-Qarawiyyin", "Mequinez, Volubilis y la ruta del Sáhara"],
        bestTime: "De marzo a mayo y de septiembre a noviembre; el verano es caluroso y el invierno puede ser fresco y lluvioso.",
      },
      de: {
        name: "Fès",
        title: "Fès, die älteste der Königsstädte",
        description: "Fès el-Bali, die größte autofreie Medina der Welt: die Gerberei Chouara, al-Qarawiyyin, Souks und Medresen sowie Rundreisen, die Fès mit der Sahara und Marrakesch verbinden.",
        lead: "Im 9. Jahrhundert gegründet, ist Fès die spirituelle und kulturelle Hauptstadt Marokkos, und seine Medina Fès el-Bali ist eines der größten autofreien Stadtgebiete der Welt.",
        body: [
          "Hinter den Stadtmauern führen Tausende Gassen zu Souks, die nach Handwerken geordnet sind, zu kunstvoll verzierten Medresen, zur Moschee und Universität al-Qarawiyyin und zur Gerberei Chouara, wo Häute seit Jahrhunderten in Steinbottichen gefärbt werden. Die ganze Medina ist UNESCO-Weltkulturerbe.",
          "Fès ist oft Anfang oder Ende einer Reise durch die Königsstädte, Meknès und die römischen Ruinen von Volubilis, oder einer Fahrt durch den Mittleren Atlas zu den Dünen von Merzouga.",
        ],
        highlights: ["Gassen und Souks von Fès el-Bali", "Die Gerberei Chouara", "Die Medresen und al-Qarawiyyin", "Meknès, Volubilis und die Straße in die Sahara"],
        bestTime: "März bis Mai und September bis November; der Sommer ist heiß, der Winter kann kühl und regnerisch sein.",
      },
    },
  },
];

export const destinationBySlug = (slug: string) => destinations.find((d) => d.slug === slug);

export const destinations: Place[] = destinationsRaw.map((p) => ({ ...p, text: fillLocales(p.text) }));
