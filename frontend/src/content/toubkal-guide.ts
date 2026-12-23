import { fillLocales, type PartialLocales } from "@/i18n/config";

export interface GuideSection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface GuidePage {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  facts: { label: string; value: string }[];
  sections: GuideSection[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; button: string };
}

/**
 * The Mount Toubkal climbing guide (/toubkal-guide): the company's signature climb, written as a
 * practical guide for people preparing the ascent. Altitudes and times are those of the classic route.
 */
const toubkalGuideRaw: PartialLocales<GuidePage> = {
  en: {
    title: "Mount Toubkal climbing guide: route, seasons and practical advice",
    description: "How to climb Mount Toubkal (4,167 m): the classic route from Imlil, two or three days, the best season, difficulty and altitude, guides and refuges, and what to pack.",
    eyebrow: "Guide",
    lead: "Everything you need to prepare the ascent of North Africa’s highest summit: the route from Imlil, how many days to plan, when to go, how hard it is and what to bring.",
    facts: [
      { label: "Summit", value: "4,167 m" },
      { label: "Start", value: "Imlil, 1,740 m" },
      { label: "Refuge", value: "3,207 m" },
      { label: "Classic climb", value: "2 days" },
      { label: "Best seasons", value: "Apr–Jun, Sep–Oct" },
      { label: "Guide", value: "Licensed guide required" },
    ],
    sections: [
      {
        heading: "Mount Toubkal at a glance",
        body: [
          "Jbel Toubkal rises to 4,167 m in the Toubkal National Park, about 65 km south of Marrakech. It is the highest summit of the Atlas and of North Africa, and one of the most rewarding high mountains to climb without technical skills.",
          "The ascent starts in Imlil, a Berber village at 1,740 m, about 1.5 hours by road from Marrakech. From there a mule path climbs the Mizane valley to the refuges below the summit, and a stony trail leads to the top.",
        ],
      },
      {
        heading: "The classic route, day by day",
        body: [
          "Day 1, Imlil to the refuge (about 12 km, +1,450 m, 5–6 hours of walking): the trail passes Aroumd, crosses the flood plain and climbs to the shrine of Sidi Chamharouch (2,350 m), a good place for a mint tea. It then rises steadily to the Toubkal refuge at 3,207 m, where you spend the night. Mules carry the luggage.",
          "Day 2, summit and descent (about 3–4 hours up, then 5–6 hours down to Imlil): the start is early, often around 4 or 5 am, to reach the summit around sunrise. The path climbs a scree slope to a col, then follows the ridge to the summit tripod. On a clear day the view stretches from the Sahara to the Atlantic plains. You then walk back down to Imlil.",
        ],
      },
      {
        heading: "Two days, three days or more?",
        body: [
          "Two days is the classic ascent and suits fit walkers. The second day is long: around 10 hours of walking with more than 900 m of ascent and over 2,400 m of descent.",
          "Three days gives your body more time to adapt to the altitude: you can sleep a first night lower down, in Imlil or Aroumd, or spend a second night at the refuge after the summit. It is the better choice for a first experience at altitude, for families and in winter.",
          "Longer treks combine Toubkal with the valleys around it, such as the Azzaden valley or the Ouanoukrim peaks, and make the climb part of a journey through Berber villages.",
        ],
      },
      {
        heading: "When to climb Toubkal",
        body: [
          "April to June and September to October are the best months: mild temperatures, little or no snow on the trail and long days.",
          "In July and August the valleys are hot, but the summit stays cool; afternoon storms are possible, so start early.",
          "From December to March the mountain is under snow. Toubkal then becomes a winter climb that needs crampons, an ice axe and some mountain experience, with nights below zero at the refuge. It is beautiful, but plan an extra day and follow your guide’s decisions on the weather.",
        ],
      },
      {
        heading: "How hard is it? Fitness and altitude",
        body: [
          "In summer the climb is not technical, but it is physically demanding: long days on stony paths and a steep scree slope near the summit. If you can walk 6 to 8 hours in the hills, you can climb Toubkal.",
          "Above 3,000 m many people feel the altitude: headache, shortness of breath, poor sleep or loss of appetite. Walk slowly, drink a lot and tell your guide how you feel. If the symptoms get worse, going down is the remedy; a three-day programme greatly reduces the risk.",
        ],
      },
      {
        heading: "Guides, mules and refuges",
        body: [
          "A licensed mountain guide is required to climb Toubkal. Your guide knows the route in every season, sets the pace, watches the weather and how the group feels, and shares the life of the mountain villages along the way.",
          "Muleteers and their mules carry the luggage, food and equipment from Imlil to the refuge, so you only walk with a day pack. At the refuge you sleep in dormitories, with dinner and breakfast prepared there.",
        ],
      },
      {
        heading: "What to pack",
        body: ["Even in summer, nights and early mornings are cold at the refuge and on the summit. Pack light, in layers:"],
        list: [
          "Broken-in walking boots with a good grip",
          "Warm layers: fleece, down jacket, hat and gloves",
          "Waterproof and windproof jacket",
          "Sunglasses, sun cream and a sun hat",
          "Head torch for the early summit start",
          "Water bottle (1.5–2 litres) and snacks",
          "Sleeping bag liner for the refuge; walking poles help on the descent",
          "In winter: crampons, ice axe and gaiters (your guide will advise you)",
        ],
      },
    ],
    faqTitle: "Questions about climbing Toubkal",
    faq: [
      { q: "Can a beginner climb Mount Toubkal?", a: "Yes, in summer, if you are in good shape and used to long walks. It is a trek, not a rock climb. A three-day programme is recommended for a first time at altitude." },
      { q: "Do I need a guide to climb Toubkal?", a: "Yes. A licensed mountain guide is required for the ascent, and the guide also organises the mules, the refuge and the meals." },
      { q: "How long does the Toubkal climb take?", a: "Two days for the classic ascent from Imlil: about 5–6 hours to the refuge on the first day, then the summit and the descent to Imlil on the second." },
      { q: "Can I climb Toubkal in winter?", a: "Yes, from December to March, as a winter mountaineering climb with crampons and an ice axe. Some experience is recommended, and the programme depends on the snow and the weather." },
      { q: "Where do you sleep on the Toubkal trek?", a: "At the Toubkal refuge (3,207 m), in dormitories with meals provided. Before or after the climb you can stay in Imlil, at Riad Berber Towers." },
    ],
    cta: { title: "Ready to climb Toubkal?", text: "Choose a two- or three-day ascent, or a longer trek around the massif. We organise the guide, the mules, the refuge and your transfer from Marrakech.", button: "See the Toubkal treks" },
  },
  fr: {
    title: "Guide de l'ascension du Toubkal : itinéraire, saisons et conseils pratiques",
    description: "Comment gravir le Toubkal (4 167 m) : l'itinéraire classique depuis Imlil, en deux ou trois jours, la meilleure saison, la difficulté et l'altitude, les guides et refuges, et que mettre dans son sac.",
    eyebrow: "Guide",
    lead: "Tout ce qu'il faut savoir pour préparer l'ascension du plus haut sommet d'Afrique du Nord : l'itinéraire depuis Imlil, le nombre de jours, la saison, la difficulté et l'équipement.",
    facts: [
      { label: "Sommet", value: "4 167 m" },
      { label: "Départ", value: "Imlil, 1 740 m" },
      { label: "Refuge", value: "3 207 m" },
      { label: "Ascension classique", value: "2 jours" },
      { label: "Meilleures saisons", value: "avr.–juin, sept.–oct." },
      { label: "Guide", value: "Guide agréé obligatoire" },
    ],
    sections: [
      {
        heading: "Le Toubkal en bref",
        body: [
          "Le jbel Toubkal culmine à 4 167 m dans le parc national du Toubkal, à environ 65 km au sud de Marrakech. C'est le plus haut sommet de l'Atlas et d'Afrique du Nord, et l'une des plus belles hautes montagnes accessibles sans technique d'escalade.",
          "L'ascension part d'Imlil, village berbère à 1 740 m, à environ 1 h 30 de route de Marrakech. Un sentier muletier remonte la vallée de l'Ait Mizane jusqu'aux refuges au pied du sommet, puis un chemin caillouteux mène au sommet.",
        ],
      },
      {
        heading: "L'itinéraire classique, jour par jour",
        body: [
          "Jour 1, d'Imlil au refuge (environ 12 km, +1 450 m, 5 à 6 heures de marche) : le sentier passe par Aroumd, traverse le lit de la rivière et monte jusqu'au sanctuaire de Sidi Chamharouch (2 350 m), une bonne halte pour un thé à la menthe. Il grimpe ensuite régulièrement jusqu'au refuge du Toubkal, à 3 207 m, où vous passez la nuit. Les mules portent les bagages.",
          "Jour 2, sommet et descente (environ 3 à 4 heures de montée, puis 5 à 6 heures de descente jusqu'à Imlil) : départ très matinal, souvent vers 4 ou 5 h, pour atteindre le sommet au lever du soleil. Le sentier gravit un pierrier jusqu'à un col, puis suit l'arête jusqu'au trépied du sommet. Par temps clair, la vue porte du Sahara aux plaines atlantiques. Vous redescendez ensuite à Imlil.",
        ],
      },
      {
        heading: "Deux jours, trois jours ou plus ?",
        body: [
          "Deux jours, c'est l'ascension classique, pour les marcheurs en forme. Le second jour est long : environ 10 heures de marche, avec plus de 900 m de montée et plus de 2 400 m de descente.",
          "Trois jours laissent au corps le temps de s'adapter à l'altitude : une première nuit plus bas, à Imlil ou Aroumd, ou une seconde nuit au refuge après le sommet. C'est le meilleur choix pour une première expérience en altitude, en famille et en hiver.",
          "Les treks plus longs associent le Toubkal aux vallées voisines, comme la vallée d'Azzaden ou les sommets de l'Ouanoukrim, et font de l'ascension une étape d'un voyage entre villages berbères.",
        ],
      },
      {
        heading: "Quand gravir le Toubkal",
        body: [
          "D'avril à juin et de septembre à octobre : températures douces, peu ou pas de neige sur le sentier et longues journées.",
          "En juillet et août, les vallées sont chaudes mais le sommet reste frais ; des orages sont possibles l'après-midi, d'où l'intérêt de partir tôt.",
          "De décembre à mars, la montagne est enneigée. Le Toubkal devient une ascension hivernale qui demande crampons, piolet et une première expérience de la montagne, avec des nuits sous zéro au refuge. C'est superbe, mais prévoyez un jour de plus et suivez les décisions de votre guide selon la météo.",
        ],
      },
      {
        heading: "Est-ce difficile ? Condition physique et altitude",
        body: [
          "En été, l'ascension n'est pas technique mais elle est exigeante : de longues journées sur des sentiers caillouteux et un pierrier raide près du sommet. Si vous pouvez marcher 6 à 8 heures en montagne, vous pouvez gravir le Toubkal.",
          "Au-dessus de 3 000 m, beaucoup ressentent l'altitude : maux de tête, essoufflement, sommeil agité ou perte d'appétit. Marchez lentement, buvez beaucoup et dites à votre guide comment vous vous sentez. Si les symptômes s'aggravent, le remède est de redescendre ; un programme de trois jours réduit fortement ce risque.",
        ],
      },
      {
        heading: "Guides, mules et refuges",
        body: [
          "Un guide de montagne agréé est obligatoire pour gravir le Toubkal. Votre guide connaît l'itinéraire en toute saison, donne le rythme, surveille la météo et l'état du groupe, et vous fait découvrir la vie des villages de montagne.",
          "Les muletiers et leurs mules portent bagages, nourriture et matériel d'Imlil au refuge : vous ne marchez qu'avec un petit sac. Au refuge, vous dormez en dortoir, avec le dîner et le petit-déjeuner préparés sur place.",
        ],
      },
      {
        heading: "Que mettre dans son sac",
        body: ["Même en été, les nuits et les petits matins sont froids au refuge et au sommet. Voyagez léger, en couches :"],
        list: [
          "Chaussures de randonnée déjà portées, avec une bonne accroche",
          "Couches chaudes : polaire, doudoune, bonnet et gants",
          "Veste imperméable et coupe-vent",
          "Lunettes de soleil, crème solaire et chapeau",
          "Lampe frontale pour le départ matinal",
          "Gourde (1,5 à 2 litres) et en-cas",
          "Drap de sac pour le refuge ; les bâtons aident à la descente",
          "En hiver : crampons, piolet et guêtres (votre guide vous conseillera)",
        ],
      },
    ],
    faqTitle: "Questions sur l'ascension du Toubkal",
    faq: [
      { q: "Un débutant peut-il gravir le Toubkal ?", a: "Oui, en été, si vous êtes en forme et habitué aux longues marches. C'est un trek, pas de l'escalade. Un programme de trois jours est conseillé pour une première fois en altitude." },
      { q: "Faut-il un guide pour gravir le Toubkal ?", a: "Oui. Un guide de montagne agréé est obligatoire pour l'ascension ; il organise aussi les mules, le refuge et les repas." },
      { q: "Combien de temps dure l'ascension du Toubkal ?", a: "Deux jours pour l'ascension classique depuis Imlil : environ 5 à 6 heures jusqu'au refuge le premier jour, puis le sommet et la descente à Imlil le second." },
      { q: "Peut-on gravir le Toubkal en hiver ?", a: "Oui, de décembre à mars, en ascension hivernale avec crampons et piolet. Une première expérience est conseillée et le programme dépend de la neige et de la météo." },
      { q: "Où dort-on pendant le trek du Toubkal ?", a: "Au refuge du Toubkal (3 207 m), en dortoir, repas compris. Avant ou après l'ascension, vous pouvez loger à Imlil, au Riad Berber Towers." },
    ],
    cta: { title: "Prêt à gravir le Toubkal ?", text: "Choisissez une ascension en deux ou trois jours, ou un trek plus long autour du massif. Nous organisons le guide, les mules, le refuge et votre transfert depuis Marrakech.", button: "Voir les treks du Toubkal" },
  },
  es: {
    title: "Guía para subir al Toubkal: ruta, temporadas y consejos prácticos",
    description: "Cómo subir al Toubkal (4.167 m): la ruta clásica desde Imlil, en dos o tres días, la mejor época, la dificultad y la altitud, guías y refugios, y qué llevar.",
    eyebrow: "Guía",
    lead: "Todo lo que necesitas para preparar la ascensión a la cumbre más alta del norte de África: la ruta desde Imlil, cuántos días prever, cuándo ir, su dificultad y qué llevar.",
    facts: [
      { label: "Cumbre", value: "4.167 m" },
      { label: "Salida", value: "Imlil, 1.740 m" },
      { label: "Refugio", value: "3.207 m" },
      { label: "Ascensión clásica", value: "2 días" },
      { label: "Mejores épocas", value: "abr.–jun., sep.–oct." },
      { label: "Guía", value: "Guía oficial obligatorio" },
    ],
    sections: [
      {
        heading: "El Toubkal en resumen",
        body: [
          "El yebel Toubkal alcanza 4.167 m en el Parque Nacional del Toubkal, a unos 65 km al sur de Marrakech. Es la cumbre más alta del Atlas y del norte de África, y una de las grandes montañas más gratificantes que se pueden subir sin técnica de escalada.",
          "La ascensión empieza en Imlil, un pueblo bereber a 1.740 m, a 1 h 30 por carretera de Marrakech. Desde allí, un camino de mulas remonta el valle de Mizane hasta los refugios al pie de la cumbre, y un sendero pedregoso lleva hasta la cima.",
        ],
      },
      {
        heading: "La ruta clásica, día a día",
        body: [
          "Día 1, de Imlil al refugio (unos 12 km, +1.450 m, 5–6 horas de marcha): el sendero pasa por Aroumd, cruza el lecho del río y sube al santuario de Sidi Chamharouch (2.350 m), buen sitio para un té a la menta. Después sube de forma constante hasta el refugio del Toubkal, a 3.207 m, donde pasas la noche. Las mulas llevan el equipaje.",
          "Día 2, cumbre y descenso (unas 3–4 horas de subida y 5–6 horas de bajada a Imlil): la salida es temprana, a menudo hacia las 4 o las 5, para llegar a la cumbre al amanecer. El camino sube por una pedrera hasta un collado y sigue la cresta hasta el trípode de la cima. Con buen tiempo, la vista va del Sahara a las llanuras atlánticas. Después bajas a Imlil.",
        ],
      },
      {
        heading: "¿Dos días, tres o más?",
        body: [
          "Dos días es la ascensión clásica, para caminantes en forma. El segundo día es largo: unas 10 horas de marcha, con más de 900 m de subida y más de 2.400 m de bajada.",
          "Tres días dan al cuerpo más tiempo para adaptarse a la altitud: una primera noche más abajo, en Imlil o Aroumd, o una segunda noche en el refugio después de la cumbre. Es la mejor opción para una primera experiencia en altura, en familia y en invierno.",
          "Los trekkings más largos combinan el Toubkal con los valles cercanos, como el valle de Azzaden o las cumbres del Ouanoukrim, y convierten la ascensión en parte de un viaje entre pueblos bereberes.",
        ],
      },
      {
        heading: "Cuándo subir al Toubkal",
        body: [
          "De abril a junio y de septiembre a octubre: temperaturas suaves, poca o ninguna nieve en el sendero y días largos.",
          "En julio y agosto los valles son calurosos, pero la cumbre sigue fresca; puede haber tormentas por la tarde, así que conviene salir temprano.",
          "De diciembre a marzo la montaña está nevada. El Toubkal se convierte en una ascensión invernal que requiere crampones, piolet y algo de experiencia, con noches bajo cero en el refugio. Es precioso, pero prevé un día más y sigue las decisiones de tu guía según el tiempo.",
        ],
      },
      {
        heading: "¿Es difícil? Forma física y altitud",
        body: [
          "En verano la ascensión no es técnica, pero sí exigente: jornadas largas por senderos pedregosos y una pedrera empinada cerca de la cumbre. Si puedes caminar 6 a 8 horas por la montaña, puedes subir al Toubkal.",
          "Por encima de 3.000 m mucha gente nota la altitud: dolor de cabeza, falta de aliento, mal sueño o pérdida de apetito. Camina despacio, bebe mucho y dile a tu guía cómo te sientes. Si los síntomas empeoran, el remedio es bajar; un programa de tres días reduce mucho el riesgo.",
        ],
      },
      {
        heading: "Guías, mulas y refugios",
        body: [
          "Para subir al Toubkal es obligatorio ir con un guía de montaña oficial. Tu guía conoce la ruta en cada estación, marca el ritmo, vigila el tiempo y el estado del grupo, y te acerca a la vida de los pueblos de montaña.",
          "Los muleros y sus mulas llevan el equipaje, la comida y el material de Imlil al refugio, así que solo caminas con una mochila pequeña. En el refugio se duerme en dormitorios, con la cena y el desayuno preparados allí.",
        ],
      },
      {
        heading: "Qué llevar",
        body: ["Incluso en verano, las noches y las primeras horas de la mañana son frías en el refugio y en la cumbre. Lleva poco peso y ropa por capas:"],
        list: [
          "Botas de montaña ya usadas, con buen agarre",
          "Capas de abrigo: forro polar, plumífero, gorro y guantes",
          "Chaqueta impermeable y cortavientos",
          "Gafas de sol, crema solar y sombrero",
          "Linterna frontal para la salida temprana",
          "Cantimplora (1,5–2 litros) y algo de comer",
          "Saco sábana para el refugio; los bastones ayudan en la bajada",
          "En invierno: crampones, piolet y polainas (tu guía te aconsejará)",
        ],
      },
    ],
    faqTitle: "Preguntas sobre la ascensión al Toubkal",
    faq: [
      { q: "¿Puede un principiante subir al Toubkal?", a: "Sí, en verano, si estás en buena forma y acostumbrado a caminatas largas. Es un trekking, no escalada. Se recomienda un programa de tres días para una primera vez en altura." },
      { q: "¿Hace falta un guía para subir al Toubkal?", a: "Sí. Es obligatorio ir con un guía de montaña oficial, que además organiza las mulas, el refugio y las comidas." },
      { q: "¿Cuánto dura la ascensión al Toubkal?", a: "Dos días para la ascensión clásica desde Imlil: unas 5–6 horas hasta el refugio el primer día, y la cumbre y la bajada a Imlil el segundo." },
      { q: "¿Se puede subir al Toubkal en invierno?", a: "Sí, de diciembre a marzo, como ascensión invernal con crampones y piolet. Se recomienda algo de experiencia y el programa depende de la nieve y del tiempo." },
      { q: "¿Dónde se duerme en el trekking del Toubkal?", a: "En el refugio del Toubkal (3.207 m), en dormitorios y con comidas. Antes o después de la ascensión puedes alojarte en Imlil, en el Riad Berber Towers." },
    ],
    cta: { title: "¿Listo para subir al Toubkal?", text: "Elige una ascensión de dos o tres días, o un trekking más largo alrededor del macizo. Organizamos el guía, las mulas, el refugio y tu traslado desde Marrakech.", button: "Ver los trekkings al Toubkal" },
  },
  it: {
    title: "Guida alla salita del Toubkal: percorso, stagioni e consigli pratici",
    description: "Come salire sul Toubkal (4.167 m): il percorso classico da Imlil, due o tre giorni, la stagione migliore, difficoltà e quota, guide e rifugi, e cosa mettere nello zaino.",
    eyebrow: "Guida",
    lead: "Tutto ciò che serve per preparare la salita alla vetta più alta del Nord Africa: il percorso da Imlil, quanti giorni prevedere, quando andare, quanto è impegnativa e cosa portare.",
    facts: [
      { label: "Vetta", value: "4.167 m" },
      { label: "Partenza", value: "Imlil, 1.740 m" },
      { label: "Rifugio", value: "3.207 m" },
      { label: "Salita classica", value: "2 giorni" },
      { label: "Stagioni migliori", value: "Apr–giu, set–ott" },
      { label: "Guida", value: "Guida autorizzata obbligatoria" },
    ],
    sections: [
      {
        heading: "Il Toubkal in breve",
        body: [
          "Il Jbel Toubkal raggiunge i 4.167 m nel Parco Nazionale del Toubkal, circa 65 km a sud di Marrakech. È la vetta più alta dell'Atlante e del Nord Africa, e una delle alte montagne che regalano di più tra quelle accessibili senza tecnica alpinistica.",
          "La salita parte da Imlil, un villaggio berbero a 1.740 m, a circa un'ora e mezza di strada da Marrakech. Da lì una mulattiera risale la valle del Mizane fino ai rifugi sotto la cima, e un sentiero sassoso porta in vetta.",
        ],
      },
      {
        heading: "Il percorso classico, giorno per giorno",
        body: [
          "Giorno 1, da Imlil al rifugio (circa 12 km, +1.450 m, 5-6 ore di cammino): il sentiero passa per Aroumd, attraversa la piana alluvionale e sale al santuario di Sidi Chamharouch (2.350 m), un buon posto per un tè alla menta. Poi continua a salire con regolarità fino al rifugio del Toubkal, a 3.207 m, dove si passa la notte. I muli portano i bagagli.",
          "Giorno 2, vetta e discesa (circa 3-4 ore di salita, poi 5-6 ore di discesa fino a Imlil): si parte presto, spesso verso le 4 o le 5, per arrivare in cima intorno all'alba. Il sentiero risale un ghiaione fino a un colle, poi segue la cresta fino al treppiede della vetta. Nelle giornate limpide la vista spazia dal Sahara alle pianure atlantiche. Quindi si ridiscende a piedi fino a Imlil.",
        ],
      },
      {
        heading: "Due giorni, tre o di più?",
        body: [
          "Due giorni è la salita classica ed è adatta a camminatori allenati. Il secondo giorno è lungo: circa 10 ore di cammino con oltre 900 m di salita e più di 2.400 m di discesa.",
          "Tre giorni danno al corpo più tempo per adattarsi alla quota: puoi dormire la prima notte più in basso, a Imlil o Aroumd, oppure passare una seconda notte al rifugio dopo la vetta. È la scelta migliore per la prima esperienza in quota, per le famiglie e in inverno.",
          "I trek più lunghi uniscono il Toubkal alle valli circostanti, come la valle dell'Azzaden o le cime dell'Ouanoukrim, e inseriscono la salita in un viaggio tra i villaggi berberi.",
        ],
      },
      {
        heading: "Quando salire sul Toubkal",
        body: [
          "Da aprile a giugno e da settembre a ottobre sono i mesi migliori: temperature miti, poca o nessuna neve sul sentiero e giornate lunghe.",
          "A luglio e agosto le valli sono calde, ma la vetta resta fresca; sono possibili temporali pomeridiani, quindi conviene partire presto.",
          "Da dicembre a marzo la montagna è innevata. Il Toubkal diventa allora una salita invernale che richiede ramponi, piccozza e un po' di esperienza in montagna, con notti sotto zero al rifugio. È bellissimo, ma prevedi un giorno in più e segui le decisioni della tua guida sul meteo.",
        ],
      },
      {
        heading: "Quanto è difficile? Allenamento e quota",
        body: [
          "In estate la salita non è tecnica, ma è fisicamente impegnativa: lunghe giornate su sentieri sassosi e un ripido ghiaione vicino alla cima. Se riesci a camminare da 6 a 8 ore in collina, puoi salire sul Toubkal.",
          "Sopra i 3.000 m molte persone avvertono la quota: mal di testa, fiato corto, sonno disturbato o inappetenza. Cammina lentamente, bevi molto e di' alla guida come ti senti. Se i sintomi peggiorano, il rimedio è scendere; un programma di tre giorni riduce molto il rischio.",
        ],
      },
      {
        heading: "Guide, muli e rifugi",
        body: [
          "Per salire sul Toubkal è obbligatoria una guida di montagna autorizzata. La tua guida conosce il percorso in ogni stagione, dà il ritmo, controlla il meteo e le condizioni del gruppo e condivide lungo la strada la vita dei villaggi di montagna.",
          "I mulattieri e i loro muli trasportano bagagli, cibo e attrezzatura da Imlil al rifugio, così cammini solo con uno zaino leggero. Al rifugio si dorme in camerate, con cena e colazione preparate sul posto.",
        ],
      },
      {
        heading: "Cosa mettere nello zaino",
        body: ["Anche d'estate, le notti e le prime ore del mattino sono fredde al rifugio e in vetta. Viaggia leggero e vestiti a strati:"],
        list: [
          "Scarponi già rodati con una buona suola",
          "Strati caldi: pile, piumino, berretto e guanti",
          "Giacca impermeabile e antivento",
          "Occhiali da sole, crema solare e cappello",
          "Lampada frontale per la partenza notturna verso la vetta",
          "Borraccia (1,5-2 litri) e snack",
          "Sacco lenzuolo per il rifugio; i bastoncini aiutano in discesa",
          "In inverno: ramponi, piccozza e ghette (la guida ti consiglierà)",
        ],
      },
    ],
    faqTitle: "Domande sulla salita del Toubkal",
    faq: [
      { q: "Un principiante può salire sul Toubkal?", a: "Sì, d'estate, se è in buona forma e abituato alle lunghe camminate. È un trekking, non un'arrampicata. Per la prima volta in quota è consigliato un programma di tre giorni." },
      { q: "Serve una guida per salire sul Toubkal?", a: "Sì. Per la salita è obbligatoria una guida di montagna autorizzata, che organizza anche i muli, il rifugio e i pasti." },
      { q: "Quanto dura la salita del Toubkal?", a: "Due giorni per la salita classica da Imlil: circa 5-6 ore fino al rifugio il primo giorno, poi la vetta e la discesa a Imlil il secondo." },
      { q: "Si può salire sul Toubkal in inverno?", a: "Sì, da dicembre a marzo, come salita alpinistica invernale con ramponi e piccozza. È consigliata un po' di esperienza e il programma dipende dalla neve e dal meteo." },
      { q: "Dove si dorme durante il trek del Toubkal?", a: "Al rifugio del Toubkal (3.207 m), in camerate con i pasti inclusi. Prima o dopo la salita puoi fermarti a Imlil, al Riad Berber Towers." },
    ],
    cta: { title: "Pronto a salire sul Toubkal?", text: "Scegli una salita di due o tre giorni, oppure un trek più lungo intorno al massiccio. Organizziamo la guida, i muli, il rifugio e il trasferimento da Marrakech.", button: "Vedi i trek del Toubkal" },
  },
  pl: {
    title: "Przewodnik po wejściu na Toubkal: trasa, pory roku i praktyczne porady",
    description: "Jak wejść na Toubkal (4 167 m): klasyczna trasa z Imlil, dwa lub trzy dni, najlepsza pora roku, trudność i wysokość, przewodnicy i schroniska oraz co spakować.",
    eyebrow: "Przewodnik",
    lead: "Wszystko, czego potrzebujesz, aby przygotować się do wejścia na najwyższy szczyt Afryki Północnej: trasa z Imlil, ile dni zaplanować, kiedy jechać, jak trudne jest wejście i co zabrać.",
    facts: [
      { label: "Szczyt", value: "4 167 m" },
      { label: "Start", value: "Imlil, 1 740 m" },
      { label: "Schronisko", value: "3 207 m" },
      { label: "Klasyczne wejście", value: "2 dni" },
      { label: "Najlepsze miesiące", value: "kwi–cze, wrz–paź" },
      { label: "Przewodnik", value: "Wymagany licencjonowany" },
    ],
    sections: [
      {
        heading: "Toubkal w skrócie",
        body: [
          "Dżabal Toubkal wznosi się na 4 167 m w Parku Narodowym Toubkal, około 65 km na południe od Marrakeszu. To najwyższy szczyt Atlasu i Afryki Północnej oraz jedna z najbardziej satysfakcjonujących wysokich gór, na które można wejść bez umiejętności technicznych.",
          "Wejście zaczyna się w Imlil, berberyjskiej wiosce na wysokości 1 740 m, około 1,5 godziny jazdy z Marrakeszu. Stamtąd ścieżka dla mułów prowadzi w górę doliny Mizane do schronisk pod szczytem, a na sam wierzchołek wiedzie kamienisty szlak.",
        ],
      },
      {
        heading: "Klasyczna trasa dzień po dniu",
        body: [
          "Dzień 1, z Imlil do schroniska (około 12 km, +1 450 m, 5–6 godzin marszu): szlak mija Aroumd, przecina równinę zalewową i wspina się do sanktuarium Sidi Chamharouch (2 350 m), dobrego miejsca na miętową herbatę. Dalej wznosi się równomiernie do schroniska Toubkal na wysokości 3 207 m, gdzie spędzasz noc. Muły niosą bagaże.",
          "Dzień 2, szczyt i zejście (około 3–4 godzin w górę, potem 5–6 godzin w dół do Imlil): wyruszasz wcześnie, często około 4 lub 5 rano, aby dotrzeć na szczyt w okolicach wschodu słońca. Ścieżka wspina się po piargu na przełęcz, a następnie biegnie granią do trójnogu na szczycie. Przy dobrej pogodzie widok sięga od Sahary po równiny nad Atlantykiem. Potem schodzisz z powrotem do Imlil.",
        ],
      },
      {
        heading: "Dwa dni, trzy dni czy więcej?",
        body: [
          "Dwa dni to klasyczne wejście, odpowiednie dla osób w dobrej formie. Drugi dzień jest długi: około 10 godzin marszu, ponad 900 m podejścia i ponad 2 400 m zejścia.",
          "Trzy dni dają organizmowi więcej czasu na przystosowanie się do wysokości: pierwszą noc możesz spędzić niżej, w Imlil lub Aroumd, albo po zdobyciu szczytu zostać drugą noc w schronisku. To lepszy wybór na pierwsze doświadczenie z wysokością, dla rodzin i zimą.",
          "Dłuższe trekkingi łączą Toubkal z okolicznymi dolinami, takimi jak dolina Azzaden, lub ze szczytami Ouanoukrim i sprawiają, że wejście staje się częścią podróży przez berberyjskie wioski.",
        ],
      },
      {
        heading: "Kiedy wejść na Toubkal",
        body: [
          "Najlepsze miesiące to od kwietnia do czerwca oraz wrzesień i październik: łagodne temperatury, mało śniegu lub brak śniegu na szlaku i długie dni.",
          "W lipcu i sierpniu w dolinach jest gorąco, ale na szczycie pozostaje chłodno; po południu możliwe są burze, więc wyrusz wcześnie.",
          "Od grudnia do marca góra leży pod śniegiem. Wejście na Toubkal staje się wtedy wspinaczką zimową, która wymaga raków, czekana i pewnego doświadczenia górskiego, a noce w schronisku są mroźne. Jest pięknie, ale zaplanuj dodatkowy dzień i stosuj się do decyzji przewodnika dotyczących pogody.",
        ],
      },
      {
        heading: "Jak trudne jest wejście? Kondycja i wysokość",
        body: [
          "Latem wejście nie jest trudne technicznie, ale wymaga dużego wysiłku fizycznego: to długie dni na kamienistych ścieżkach i strome piargi w pobliżu szczytu. Jeśli potrafisz przejść w górzystym terenie 6–8 godzin, możesz wejść na Toubkal.",
          "Powyżej 3 000 m wiele osób odczuwa wysokość: ból głowy, duszność, kiepski sen lub brak apetytu. Idź powoli, dużo pij i mów przewodnikowi, jak się czujesz. Jeśli objawy się nasilają, lekarstwem jest zejście niżej; program trzydniowy znacznie zmniejsza ryzyko.",
        ],
      },
      {
        heading: "Przewodnicy, muły i schroniska",
        body: [
          "Do wejścia na Toubkal wymagany jest licencjonowany przewodnik górski. Twój przewodnik zna trasę o każdej porze roku, nadaje tempo, obserwuje pogodę i samopoczucie grupy, a po drodze opowiada o życiu górskich wiosek.",
          "Mulnicy i ich muły przenoszą bagaże, żywność i sprzęt z Imlil do schroniska, więc idziesz tylko z małym plecakiem. W schronisku śpisz w salach wieloosobowych, a kolacja i śniadanie są przygotowywane na miejscu.",
        ],
      },
      {
        heading: "Co spakować",
        body: ["Nawet latem noce i wczesne poranki w schronisku i na szczycie są zimne. Spakuj się lekko i ubieraj warstwowo:"],
        list: [
          "Rozchodzone buty trekkingowe z dobrą przyczepnością",
          "Ciepłe warstwy: polar, kurtka puchowa, czapka i rękawiczki",
          "Kurtka przeciwdeszczowa i wiatroszczelna",
          "Okulary przeciwsłoneczne, krem z filtrem i kapelusz przeciwsłoneczny",
          "Czołówka na wczesne wyjście na szczyt",
          "Butelka na wodę (1,5–2 litry) i przekąski",
          "Wkładka do śpiwora do schroniska; kijki trekkingowe pomagają przy zejściu",
          "Zimą: raki, czekan i stuptuty (przewodnik Ci doradzi)",
        ],
      },
    ],
    faqTitle: "Pytania o wejście na Toubkal",
    faq: [
      { q: "Czy początkujący może wejść na Toubkal?", a: "Tak, latem, jeśli masz dobrą kondycję, a długie wędrówki to dla Ciebie nic nowego. To trekking, a nie wspinaczka skałkowa. Przy pierwszym kontakcie z wysokością zalecamy program trzydniowy." },
      { q: "Czy potrzebuję przewodnika, aby wejść na Toubkal?", a: "Tak. Do wejścia wymagany jest licencjonowany przewodnik górski, który organizuje też muły, schronisko i posiłki." },
      { q: "Ile trwa wejście na Toubkal?", a: "Klasyczne wejście z Imlil trwa dwa dni: pierwszego dnia około 5–6 godzin do schroniska, drugiego szczyt i zejście do Imlil." },
      { q: "Czy można wejść na Toubkal zimą?", a: "Tak, od grudnia do marca, jako zimową wspinaczkę górską z rakami i czekanem. Zalecane jest pewne doświadczenie, a program zależy od śniegu i pogody." },
      { q: "Gdzie się śpi podczas trekkingu na Toubkal?", a: "W schronisku Toubkal (3 207 m), w salach wieloosobowych z wyżywieniem. Przed wejściem lub po nim możesz zatrzymać się w Imlil, w Riad Berber Towers." },
    ],
    cta: { title: "Chcesz wejść na Toubkal?", text: "Wybierz wejście dwu- lub trzydniowe albo dłuższy trekking wokół masywu. Organizujemy przewodnika, muły, schronisko i Twój transfer z Marrakeszu.", button: "Zobacz trekkingi na Toubkal" },
  },
  da: {
    title: "Guide til bestigning af Toubkal: rute, sæsoner og praktiske råd",
    description: "Sådan bestiger du Toubkal (4167 m): den klassiske rute fra Imlil, to eller tre dage, bedste sæson, sværhedsgrad og højde, guider og bjerghytter, og hvad du skal pakke.",
    eyebrow: "Guide",
    lead: "Alt, hvad du behøver for at forberede bestigningen af Nordafrikas højeste bjerg: ruten fra Imlil, hvor mange dage du bør sætte af, hvornår du bør rejse, hvor krævende det er, og hvad du skal have med.",
    facts: [
      { label: "Toppen", value: "4167 m" },
      { label: "Start", value: "Imlil, 1740 m" },
      { label: "Bjerghytten", value: "3207 m" },
      { label: "Klassisk tur", value: "2 dage" },
      { label: "Bedste sæsoner", value: "Apr.–juni, sep.–okt." },
      { label: "Guide", value: "Autoriseret guide påkrævet" },
    ],
    sections: [
      {
        heading: "Toubkal i korte træk",
        body: [
          "Jbel Toubkal rejser sig 4167 m over havet i Toubkal Nationalpark, omkring 65 km syd for Marrakech. Det er det højeste bjerg i Atlas og i Nordafrika og et af de mest givende høje bjerge, du kan bestige uden tekniske færdigheder.",
          "Turen starter i Imlil, en berberlandsby i 1740 meters højde, omkring halvanden times kørsel fra Marrakech. Derfra går en muldyrsti op gennem Mizane-dalen til hytterne under toppen, og en stenet sti fører videre helt op.",
        ],
      },
      {
        heading: "Den klassiske rute, dag for dag",
        body: [
          "Dag 1, fra Imlil til bjerghytten (omkring 12 km, +1450 m, 5–6 timers gang): stien går forbi Aroumd, krydser flodsletten og stiger til helligdommen Sidi Chamharouch (2350 m), et godt sted til en kop myntete. Derefter går det jævnt opad til Toubkal-hytten i 3207 meters højde, hvor du overnatter. Muldyr bærer bagagen.",
          "Dag 2, toppen og nedstigningen (omkring 3–4 timer op, derefter 5–6 timer ned til Imlil): starten er tidlig, ofte omkring klokken 4 eller 5, for at nå toppen omkring solopgang. Stien går op ad en stenskråning til et pas og følger så kammen til metalpyramiden på toppen. På en klar dag rækker udsigten fra Sahara til sletterne mod Atlanterhavet. Derefter går du ned igen til Imlil.",
        ],
      },
      {
        heading: "To dage, tre dage eller mere?",
        body: [
          "To dage er den klassiske tur og passer til folk i god form. Den anden dag er lang: omkring 10 timers gang med mere end 900 m stigning og over 2400 m nedstigning.",
          "Tre dage giver kroppen mere tid til at vænne sig til højden: du kan sove den første nat lavere nede, i Imlil eller Aroumd, eller tage en ekstra nat i hytten efter toppen. Det er det bedste valg til den første oplevelse i højden, til familier og om vinteren.",
          "Længere ture kombinerer Toubkal med dalene omkring, som Azzaden-dalen eller Ouanoukrim-toppene, og gør bestigningen til en del af en rejse gennem berberlandsbyer.",
        ],
      },
      {
        heading: "Hvornår bør du bestige Toubkal?",
        body: [
          "April til juni og september til oktober er de bedste måneder: milde temperaturer, lidt eller ingen sne på stien og lange dage.",
          "I juli og august er dalene varme, men toppen er stadig kølig; tordenvejr om eftermiddagen er muligt, så start tidligt.",
          "Fra december til marts er bjerget dækket af sne. Så bliver Toubkal en vinterbestigning, der kræver steigeisen, isøkse og lidt erfaring med bjerge, med frostgrader om natten i hytten. Det er smukt, men sæt en ekstra dag af, og følg guidens beslutninger om vejret.",
        ],
      },
      {
        heading: "Hvor krævende er det? Form og højde",
        body: [
          "Om sommeren er turen ikke teknisk, men den er fysisk krævende: lange dage på stenede stier og en stejl stenskråning nær toppen. Hvis du kan gå 6 til 8 timer i bjergene, kan du bestige Toubkal.",
          "Over 3000 m mærker mange højden: hovedpine, åndenød, dårlig søvn eller manglende appetit. Gå langsomt, drik meget, og sig til guiden, hvordan du har det. Hvis symptomerne bliver værre, er det at gå ned, der hjælper; et tredagesprogram mindsker risikoen meget.",
        ],
      },
      {
        heading: "Guider, muldyr og bjerghytter",
        body: [
          "En autoriseret bjergguide er påkrævet for at bestige Toubkal. Guiden kender ruten på alle årstider, bestemmer tempoet, holder øje med vejret og med, hvordan gruppen har det, og deler livet i bjerglandsbyerne med dig undervejs.",
          "Muldyrdrivere og deres muldyr bærer bagage, mad og udstyr fra Imlil til hytten, så du kun går med en dagsrygsæk. I hytten sover du på sovesal, med aftensmad og morgenmad lavet på stedet.",
        ],
      },
      {
        heading: "Hvad du skal pakke",
        body: ["Selv om sommeren er nætter og tidlige morgener kolde i hytten og på toppen. Pak let, med flere lag:"],
        list: [
          "Tilgåede vandrestøvler med godt greb",
          "Varme lag: fleece, dunjakke, hue og handsker",
          "Vand- og vindtæt jakke",
          "Solbriller, solcreme og solhat",
          "Pandelampe til den tidlige start mod toppen",
          "Vandflaske (1,5–2 liter) og snacks",
          "Lagenpose til hytten; vandrestave er en god hjælp på vej ned",
          "Om vinteren: steigeisen, isøkse og gamacher (guiden rådgiver dig)",
        ],
      },
    ],
    faqTitle: "Spørgsmål om at bestige Toubkal",
    faq: [
      { q: "Kan en begynder bestige Toubkal?", a: "Ja, om sommeren, hvis du er i god form og vant til lange ture. Det er en vandretur, ikke klatring. Et tredagesprogram anbefales, første gang du er i højden." },
      { q: "Skal jeg have en guide for at bestige Toubkal?", a: "Ja. En autoriseret bjergguide er påkrævet til bestigningen, og guiden sørger også for muldyr, hytte og måltider." },
      { q: "Hvor lang tid tager det at bestige Toubkal?", a: "To dage for den klassiske tur fra Imlil: omkring 5–6 timer til hytten den første dag, derefter toppen og nedstigningen til Imlil den anden." },
      { q: "Kan jeg bestige Toubkal om vinteren?", a: "Ja, fra december til marts, som en alpin vinterbestigning med steigeisen og isøkse. Lidt erfaring anbefales, og programmet afhænger af sneen og vejret." },
      { q: "Hvor sover man på turen til Toubkal?", a: "I Toubkal-hytten (3207 m), på sovesal med måltider inkluderet. Før eller efter turen kan du bo i Imlil, på Riad Berber Towers." },
    ],
    cta: { title: "Klar til at bestige Toubkal?", text: "Vælg en tur på to eller tre dage eller en længere vandretur omkring massivet. Vi sørger for guide, muldyr, bjerghytte og transport fra Marrakech.", button: "Se turene til Toubkal" },
  },
  no: {
    title: "Guide til bestigning av Toubkal: rute, sesonger og praktiske råd",
    description: "Slik bestiger du Toubkal (4167 m): den klassiske ruten fra Imlil, to eller tre dager, beste sesong, vanskelighetsgrad og høyde, guider og fjellhytter, og hva du bør pakke.",
    eyebrow: "Guide",
    lead: "Alt du trenger for å forberede bestigningen av Nord-Afrikas høyeste fjell: ruten fra Imlil, hvor mange dager du bør sette av, når du bør reise, hvor krevende det er og hva du bør ta med.",
    facts: [
      { label: "Toppen", value: "4167 m" },
      { label: "Start", value: "Imlil, 1740 m" },
      { label: "Fjellhytta", value: "3207 m" },
      { label: "Klassisk tur", value: "2 dager" },
      { label: "Beste sesonger", value: "Apr.–juni, sep.–okt." },
      { label: "Guide", value: "Autorisert guide påkrevd" },
    ],
    sections: [
      {
        heading: "Toubkal i korte trekk",
        body: [
          "Jbel Toubkal rager 4167 m over havet i Toubkal nasjonalpark, omtrent 65 km sør for Marrakech. Det er det høyeste fjellet i Atlas og i Nord-Afrika, og et av de mest givende høyfjellene du kan bestige uten tekniske ferdigheter.",
          "Turen starter i Imlil, en berberlandsby på 1740 m, omtrent halvannen times kjøring fra Marrakech. Derfra går en muldyrsti opp Mizane-dalen til hyttene under toppen, og en steinete sti fører videre helt opp.",
        ],
      },
      {
        heading: "Den klassiske ruten, dag for dag",
        body: [
          "Dag 1, fra Imlil til fjellhytta (omtrent 12 km, +1450 m, 5–6 timers gange): stien går forbi Aroumd, krysser elvesletten og stiger til helligdommen Sidi Chamharouch (2350 m), et fint sted for en myntete. Deretter går det jevnt oppover til Toubkal-hytta på 3207 m, der du overnatter. Muldyr bærer bagasjen.",
          "Dag 2, toppen og nedstigningen (omtrent 3–4 timer opp, deretter 5–6 timer ned til Imlil): starten er tidlig, ofte rundt klokken 4 eller 5, for å nå toppen rundt soloppgang. Stien går opp en steinur til et skar og følger så ryggen til metallpyramiden på toppen. På en klar dag strekker utsikten seg fra Sahara til slettene mot Atlanterhavet. Deretter går du ned igjen til Imlil.",
        ],
      },
      {
        heading: "To dager, tre dager eller mer?",
        body: [
          "To dager er den klassiske turen og passer for folk i god form. Den andre dagen er lang: rundt 10 timers gange med mer enn 900 m stigning og over 2400 m nedstigning.",
          "Tre dager gir kroppen mer tid til å venne seg til høyden: du kan sove den første natten lavere nede, i Imlil eller Aroumd, eller ta en ekstra natt på hytta etter toppen. Det er det beste valget for den første erfaringen i høyden, for familier og om vinteren.",
          "Lengre turer kombinerer Toubkal med dalene rundt, som Azzaden-dalen eller Ouanoukrim-toppene, og gjør bestigningen til en del av en reise gjennom berberlandsbyer.",
        ],
      },
      {
        heading: "Når bør du bestige Toubkal?",
        body: [
          "April til juni og september til oktober er de beste månedene: milde temperaturer, lite eller ingen snø på stien og lange dager.",
          "I juli og august er dalene varme, men toppen er fortsatt kjølig; tordenvær om ettermiddagen er mulig, så start tidlig.",
          "Fra desember til mars er fjellet dekket av snø. Da blir Toubkal en vinterbestigning som krever stegjern, isøks og litt fjellerfaring, med kuldegrader om natten på hytta. Det er vakkert, men sett av en ekstra dag og følg guidens avgjørelser om været.",
        ],
      },
      {
        heading: "Hvor krevende er det? Form og høyde",
        body: [
          "Om sommeren er turen ikke teknisk, men den er fysisk krevende: lange dager på steinete stier og en bratt steinur nær toppen. Hvis du kan gå 6 til 8 timer i fjellet, kan du bestige Toubkal.",
          "Over 3000 m merker mange høyden: hodepine, kortpustethet, dårlig søvn eller manglende matlyst. Gå sakte, drikk mye og si fra til guiden om hvordan du føler deg. Hvis symptomene blir verre, er det å gå ned som hjelper; et tredagersprogram reduserer risikoen mye.",
        ],
      },
      {
        heading: "Guider, muldyr og fjellhytter",
        body: [
          "En autorisert fjellguide er påkrevd for å bestige Toubkal. Guiden kjenner ruten i alle årstider, bestemmer tempoet, følger med på været og hvordan gruppen har det, og deler livet i fjellandsbyene med deg underveis.",
          "Muldyrdrivere og muldyrene deres bærer bagasje, mat og utstyr fra Imlil til hytta, så du går bare med dagstursekk. På hytta sover du på sovesal, med middag og frokost laget der.",
        ],
      },
      {
        heading: "Hva du bør pakke",
        body: ["Selv om sommeren er netter og tidlige morgener kalde på hytta og på toppen. Pakk lett, med flere lag:"],
        list: [
          "Innagåtte fjellstøvler med godt grep",
          "Varme lag: fleece, dunjakke, lue og hansker",
          "Vann- og vindtett jakke",
          "Solbriller, solkrem og solhatt",
          "Hodelykt til den tidlige starten mot toppen",
          "Vannflaske (1,5–2 liter) og snacks",
          "Lakenpose til hytta; staver er til god hjelp på vei ned",
          "Om vinteren: stegjern, isøks og gamasjer (guiden gir deg råd)",
        ],
      },
    ],
    faqTitle: "Spørsmål om å bestige Toubkal",
    faq: [
      { q: "Kan en nybegynner bestige Toubkal?", a: "Ja, om sommeren, hvis du er i god form og vant til lange turer. Det er en fottur, ikke klatring. Et tredagersprogram anbefales første gang du er i høyden." },
      { q: "Trenger jeg guide for å bestige Toubkal?", a: "Ja. En autorisert fjellguide er påkrevd for bestigningen, og guiden ordner også muldyr, hytte og måltider." },
      { q: "Hvor lang tid tar det å bestige Toubkal?", a: "To dager for den klassiske turen fra Imlil: omtrent 5–6 timer til hytta den første dagen, deretter toppen og nedstigningen til Imlil den andre." },
      { q: "Kan jeg bestige Toubkal om vinteren?", a: "Ja, fra desember til mars, som en alpin vinterbestigning med stegjern og isøks. Litt erfaring anbefales, og programmet avhenger av snøen og været." },
      { q: "Hvor sover man på turen til Toubkal?", a: "På Toubkal-hytta (3207 m), på sovesal med måltider inkludert. Før eller etter turen kan du bo i Imlil, på Riad Berber Towers." },
    ],
    cta: { title: "Klar for å bestige Toubkal?", text: "Velg en tur på to eller tre dager, eller en lengre fottur rundt massivet. Vi ordner guide, muldyr, fjellhytte og transport fra Marrakech.", button: "Se turene til Toubkal" },
  },
  sv: {
    title: "Guide för bestigning av Toubkal: rutt, årstider och praktiska råd",
    description: "Så bestiger du Toubkal (4 167 m): den klassiska rutten från Imlil, två eller tre dagar, bästa årstid, svårighetsgrad och höjd, guider och bergsstugor samt vad du ska packa.",
    eyebrow: "Guide",
    lead: "Allt du behöver för att förbereda bestigningen av Nordafrikas högsta topp: rutten från Imlil, hur många dagar du bör planera, när du ska åka, hur svårt det är och vad du ska ta med.",
    facts: [
      { label: "Topp", value: "4 167 m" },
      { label: "Start", value: "Imlil, 1 740 m" },
      { label: "Bergsstuga", value: "3 207 m" },
      { label: "Klassisk bestigning", value: "2 dagar" },
      { label: "Bästa årstider", value: "apr–jun, sep–okt" },
      { label: "Guide", value: "Licensierad guide krävs" },
    ],
    sections: [
      {
        heading: "Toubkal i korthet",
        body: [
          "Jbel Toubkal reser sig till 4 167 m i nationalparken Toubkal, cirka 65 km söder om Marrakech. Det är den högsta toppen i Atlasbergen och i Nordafrika, och ett av de mest givande högfjällen att bestiga utan tekniska färdigheter.",
          "Bestigningen börjar i Imlil, en berberby på 1 740 m, cirka 1,5 timmes bilresa från Marrakech. Därifrån leder en mulåsnestig uppför Mizanedalen till bergsstugorna under toppen, och en stenig led tar dig upp till toppen.",
        ],
      },
      {
        heading: "Den klassiska rutten, dag för dag",
        body: [
          "Dag 1, Imlil till bergsstugan (cirka 12 km, +1 450 m, 5–6 timmars vandring): leden passerar Aroumd, korsar översvämningsslätten och stiger till helgedomen Sidi Chamharouch (2 350 m), ett bra ställe för en mintte. Därefter går det jämnt uppför till Toubkal-bergsstugan på 3 207 m, där du övernattar. Mulåsnor bär bagaget.",
          "Dag 2, toppen och nedstigning (cirka 3–4 timmar upp, sedan 5–6 timmar ner till Imlil): starten sker tidigt, ofta runt klockan 4 eller 5 på morgonen, för att nå toppen runt soluppgången. Stigen går uppför en stenslänt till ett pass och följer sedan åsen till toppens trebenta stativ. En klar dag sträcker sig utsikten från Sahara till Atlantslätterna. Därefter går du ner till Imlil igen.",
        ],
      },
      {
        heading: "Två dagar, tre dagar eller mer?",
        body: [
          "Två dagar är den klassiska bestigningen och passar vana vandrare med bra kondition. Den andra dagen är lång: omkring 10 timmars vandring med mer än 900 m stigning och över 2 400 m nedstigning.",
          "Tre dagar ger kroppen mer tid att anpassa sig till höjden: du kan sova en första natt längre ner, i Imlil eller Aroumd, eller tillbringa en andra natt i bergsstugan efter toppen. Det är det bättre valet för en första upplevelse på hög höjd, för familjer och på vintern.",
          "Längre vandringar kombinerar Toubkal med dalarna runt omkring, som Azzadendalen eller topparna Ouanoukrim, och gör bestigningen till en del av en resa genom berberbyar.",
        ],
      },
      {
        heading: "När du ska bestiga Toubkal",
        body: [
          "April till juni och september till oktober är de bästa månaderna: milda temperaturer, lite eller ingen snö på leden och långa dagar.",
          "I juli och augusti är dalarna varma, men toppen förblir sval; åskväder på eftermiddagen är möjliga, så starta tidigt.",
          "Från december till mars ligger berget under snö. Toubkal blir då en vinterbestigning som kräver stegjärn, isyxa och viss bergserfarenhet, med nätter under noll i bergsstugan. Det är vackert, men planera en extra dag och följ din guides beslut om vädret.",
        ],
      },
      {
        heading: "Hur svårt är det? Kondition och höjd",
        body: [
          "På sommaren är bestigningen inte teknisk, men den är fysiskt krävande: långa dagar på steniga stigar och en brant stenslänt nära toppen. Om du kan gå 6 till 8 timmar i kuperad terräng kan du bestiga Toubkal.",
          "Över 3 000 m märker många av höjden: huvudvärk, andfåddhet, dålig sömn eller aptitlöshet. Gå långsamt, drick mycket och berätta för din guide hur du mår. Om symtomen blir värre är nedstigning botemedlet; ett tredagarsprogram minskar risken avsevärt.",
        ],
      },
      {
        heading: "Guider, mulåsnor och bergsstugor",
        body: [
          "En licensierad bergsguide krävs för att bestiga Toubkal. Din guide känner rutten under alla årstider, bestämmer takten, följer vädret och hur gruppen mår och delar livet i bergsbyarna längs vägen.",
          "Mulåsneförare och deras mulåsnor bär bagage, mat och utrustning från Imlil till bergsstugan, så du går bara med en dagsryggsäck. I bergsstugan sover du i sovsalar, med middag och frukost som tillagas där.",
        ],
      },
      {
        heading: "Vad du ska packa",
        body: ["Även på sommaren är nätterna och de tidiga morgnarna kalla i bergsstugan och på toppen. Packa lätt, i lager:"],
        list: [
          "Inkörda vandringskängor med bra grepp",
          "Varma lager: fleece, dunjacka, mössa och handskar",
          "Vatten- och vindtät jacka",
          "Solglasögon, solkräm och solhatt",
          "Pannlampa för den tidiga toppstarten",
          "Vattenflaska (1,5–2 liter) och snacks",
          "Sovsäcksinlägg till bergsstugan; vandringsstavar hjälper på nedstigningen",
          "På vintern: stegjärn, isyxa och damasker (din guide ger dig råd)",
        ],
      },
    ],
    faqTitle: "Frågor om att bestiga Toubkal",
    faq: [
      { q: "Kan en nybörjare bestiga Toubkal?", a: "Ja, på sommaren, om du är i bra form och van vid långa vandringar. Det är en vandring, inte en klättring. Ett tredagarsprogram rekommenderas för första gången på hög höjd." },
      { q: "Behöver jag en guide för att bestiga Toubkal?", a: "Ja. En licensierad bergsguide krävs för bestigningen, och guiden ordnar också mulåsnorna, bergsstugan och måltiderna." },
      { q: "Hur lång tid tar bestigningen av Toubkal?", a: "Två dagar för den klassiska bestigningen från Imlil: cirka 5–6 timmar till bergsstugan första dagen, sedan toppen och nedstigningen till Imlil andra dagen." },
      { q: "Kan jag bestiga Toubkal på vintern?", a: "Ja, från december till mars, som en vinterbestigning med stegjärn och isyxa. Viss erfarenhet rekommenderas, och programmet beror på snön och vädret." },
      { q: "Var sover man under Toubkal-vandringen?", a: "I Toubkal-bergsstugan (3 207 m), i sovsalar med måltider inkluderade. Före eller efter bestigningen kan du bo i Imlil, på Riad Berber Towers." },
    ],
    cta: { title: "Redo att bestiga Toubkal?", text: "Välj en bestigning på två eller tre dagar, eller en längre vandring runt massivet. Vi ordnar guiden, mulåsnorna, bergsstugan och din transfer från Marrakech.", button: "Se vandringarna till Toubkal" },
  },
  de: {
    title: "Toubkal-Besteigung: Route, Reisezeit und praktische Tipps",
    description: "So besteigen Sie den Toubkal (4.167 m): die klassische Route ab Imlil in zwei oder drei Tagen, die beste Reisezeit, Schwierigkeit und Höhe, Guides und Hütten und die richtige Ausrüstung.",
    eyebrow: "Ratgeber",
    lead: "Alles, was Sie für die Besteigung des höchsten Gipfels Nordafrikas wissen müssen: die Route ab Imlil, wie viele Tage Sie einplanen sollten, die beste Zeit, die Schwierigkeit und die Ausrüstung.",
    facts: [
      { label: "Gipfel", value: "4.167 m" },
      { label: "Start", value: "Imlil, 1.740 m" },
      { label: "Hütte", value: "3.207 m" },
      { label: "Klassischer Aufstieg", value: "2 Tage" },
      { label: "Beste Reisezeit", value: "Apr.–Juni, Sept.–Okt." },
      { label: "Guide", value: "Lizenzierter Guide Pflicht" },
    ],
    sections: [
      {
        heading: "Der Toubkal auf einen Blick",
        body: [
          "Der Jbel Toubkal erhebt sich im Toubkal-Nationalpark, rund 65 km südlich von Marrakesch, auf 4.167 m. Er ist der höchste Gipfel des Atlas und Nordafrikas und einer der lohnendsten hohen Berge, die sich ohne Klettertechnik besteigen lassen.",
          "Der Aufstieg beginnt in Imlil, einem Berberdorf auf 1.740 m, etwa 1,5 Autostunden von Marrakesch. Ein Maultierpfad führt durch das Mizane-Tal hinauf zu den Hütten unter dem Gipfel, dann ein steiniger Weg bis ganz nach oben.",
        ],
      },
      {
        heading: "Die klassische Route, Tag für Tag",
        body: [
          "Tag 1, von Imlil zur Hütte (rund 12 km, +1.450 m, 5–6 Stunden Gehzeit): Der Weg führt über Aroumd, quert das Flussbett und steigt zum Heiligtum Sidi Chamharouch (2.350 m) auf, ideal für einen Minztee. Danach geht es stetig bergauf zur Toubkal-Hütte auf 3.207 m, wo Sie übernachten. Maultiere tragen das Gepäck.",
          "Tag 2, Gipfel und Abstieg (rund 3–4 Stunden Aufstieg, dann 5–6 Stunden Abstieg nach Imlil): Der Start ist früh, oft gegen 4 oder 5 Uhr, um den Gipfel bei Sonnenaufgang zu erreichen. Der Weg führt über ein Geröllfeld zu einem Sattel und dann über den Grat zum Gipfeldreibein. Bei klarer Sicht reicht der Blick von der Sahara bis zu den Ebenen am Atlantik. Anschließend steigen Sie nach Imlil ab.",
        ],
      },
      {
        heading: "Zwei Tage, drei Tage oder mehr?",
        body: [
          "Zwei Tage sind der klassische Aufstieg für trainierte Wanderer. Der zweite Tag ist lang: rund 10 Stunden Gehzeit mit über 900 m Aufstieg und mehr als 2.400 m Abstieg.",
          "Drei Tage geben dem Körper mehr Zeit, sich an die Höhe anzupassen: eine erste Nacht weiter unten in Imlil oder Aroumd oder eine zweite Nacht auf der Hütte nach dem Gipfel. Das ist die bessere Wahl für die erste Erfahrung in der Höhe, für Familien und im Winter.",
          "Längere Trekkingtouren verbinden den Toubkal mit den Tälern ringsum, etwa dem Azzaden-Tal oder den Gipfeln des Ouanoukrim, und machen den Aufstieg zum Teil einer Reise durch Berberdörfer.",
        ],
      },
      {
        heading: "Wann den Toubkal besteigen?",
        body: [
          "April bis Juni sowie September bis Oktober sind ideal: milde Temperaturen, wenig oder kein Schnee auf dem Weg und lange Tage.",
          "Im Juli und August ist es in den Tälern heiß, auf dem Gipfel bleibt es kühl; nachmittags sind Gewitter möglich, daher früh starten.",
          "Von Dezember bis März liegt Schnee. Der Toubkal wird dann zur Wintertour mit Steigeisen, Pickel und etwas Bergerfahrung, mit Nächten unter null auf der Hütte. Das ist wunderschön, aber planen Sie einen Tag mehr ein und folgen Sie den Entscheidungen Ihres Guides zum Wetter.",
        ],
      },
      {
        heading: "Wie schwierig ist es? Kondition und Höhe",
        body: [
          "Im Sommer ist der Aufstieg nicht technisch, aber anstrengend: lange Tage auf steinigen Wegen und ein steiles Geröllfeld unter dem Gipfel. Wer 6 bis 8 Stunden in den Bergen gehen kann, schafft den Toubkal.",
          "Über 3.000 m spüren viele die Höhe: Kopfschmerzen, Kurzatmigkeit, schlechter Schlaf oder Appetitlosigkeit. Gehen Sie langsam, trinken Sie viel und sagen Sie Ihrem Guide, wie es Ihnen geht. Werden die Beschwerden stärker, hilft nur der Abstieg; ein Dreitagesprogramm senkt das Risiko deutlich.",
        ],
      },
      {
        heading: "Guides, Maultiere und Hütten",
        body: [
          "Für die Besteigung des Toubkal ist ein lizenzierter Bergführer Pflicht. Ihr Guide kennt die Route zu jeder Jahreszeit, gibt das Tempo vor, behält Wetter und Gruppe im Blick und zeigt Ihnen das Leben in den Bergdörfern.",
          "Maultiertreiber und ihre Tiere bringen Gepäck, Verpflegung und Ausrüstung von Imlil zur Hütte, Sie gehen nur mit einem Tagesrucksack. Auf der Hütte schlafen Sie im Schlafsaal; Abendessen und Frühstück werden dort zubereitet.",
        ],
      },
      {
        heading: "Was gehört in den Rucksack?",
        body: ["Auch im Sommer sind Nächte und frühe Morgen auf der Hütte und am Gipfel kalt. Packen Sie leicht und im Zwiebelprinzip:"],
        list: [
          "Eingelaufene Wanderschuhe mit gutem Profil",
          "Warme Schichten: Fleece, Daunenjacke, Mütze und Handschuhe",
          "Wasser- und winddichte Jacke",
          "Sonnenbrille, Sonnencreme und Sonnenhut",
          "Stirnlampe für den frühen Gipfelstart",
          "Trinkflasche (1,5–2 Liter) und Snacks",
          "Hüttenschlafsack; Wanderstöcke helfen beim Abstieg",
          "Im Winter: Steigeisen, Pickel und Gamaschen (Ihr Guide berät Sie)",
        ],
      },
    ],
    faqTitle: "Fragen zur Toubkal-Besteigung",
    faq: [
      { q: "Können Anfänger den Toubkal besteigen?", a: "Ja, im Sommer, wenn Sie fit und lange Wanderungen gewohnt sind. Es ist eine Trekkingtour, keine Kletterei. Für die erste Erfahrung in der Höhe empfehlen wir drei Tage." },
      { q: "Braucht man einen Guide für den Toubkal?", a: "Ja. Ein lizenzierter Bergführer ist für den Aufstieg Pflicht; er organisiert auch Maultiere, Hütte und Verpflegung." },
      { q: "Wie lange dauert die Toubkal-Besteigung?", a: "Zwei Tage für den klassischen Aufstieg ab Imlil: rund 5–6 Stunden zur Hütte am ersten Tag, dann Gipfel und Abstieg nach Imlil am zweiten." },
      { q: "Kann man den Toubkal im Winter besteigen?", a: "Ja, von Dezember bis März als Wintertour mit Steigeisen und Pickel. Etwas Bergerfahrung wird empfohlen; das Programm hängt von Schnee und Wetter ab." },
      { q: "Wo übernachtet man beim Toubkal-Trekking?", a: "In der Toubkal-Hütte (3.207 m) im Schlafsaal, mit Verpflegung. Vor oder nach dem Aufstieg können Sie in Imlil im Riad Berber Towers übernachten." },
    ],
    cta: { title: "Bereit für den Toubkal?", text: "Wählen Sie einen Aufstieg in zwei oder drei Tagen oder ein längeres Trekking rund um das Massiv. Wir organisieren Guide, Maultiere, Hütte und Ihren Transfer ab Marrakesch.", button: "Toubkal-Trekkings ansehen" },
  },
};

export const toubkalGuide = fillLocales(toubkalGuideRaw);
