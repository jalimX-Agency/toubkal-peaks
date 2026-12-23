import { fillLocales, type PartialLocales } from "@/i18n/config";

/** Category of the trips the conditions apply to (the Mount Toubkal treks). */
export const TOUBKAL_CATEGORY = "treks.toubkal";

export interface TrekkingConditions {
  title: string;
  intro: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
  /** Checkbox of the booking request, and its error. */
  accept: string;
  acceptRequired: string;
  /** Label of the folded text in the booking request. */
  read: string;
}

/**
 * The owner's conditions for Mount Toubkal treks, shown on those trips and accepted when requesting one.
 * The API stores which version the customer accepted (Tour::CONDITIONS_VERSION in the backend): change
 * that constant whenever the text below changes.
 */
const trekkingConditionsRaw: PartialLocales<TrekkingConditions> = {
  en: {
    title: "Important information: Mount Toubkal trekking conditions",
    intro: "Please read the following information carefully before confirming your Mount Toubkal trekking reservation.",
    sections: [
      {
        heading: "Weather conditions and safety",
        body: [
          "Reaching the Mount Toubkal summit (4,167 m) cannot be guaranteed.",
          "Weather conditions in the High Atlas Mountains can change unexpectedly. In the event of severe weather, heavy snowfall, strong winds or other unsafe conditions, the local authorities may decide to close the trekking trails, including:",
        ],
        list: ["The trail between Imlil and the Toubkal Refuge.", "The trail between the Toubkal Refuge and the Mount Toubkal summit."],
      },
      {
        heading: "Safety first",
        body: ["The safety of our guests, guides and staff is always our highest priority. We strictly respect all decisions and instructions issued by the local authorities."],
      },
      {
        heading: "Alternative itinerary and refund policy",
        body: [
          "If the weather deteriorates or the authorities close either of these routes, we reserve the right to modify the original itinerary and arrange an alternative trek or activity, depending on weather conditions and safety.",
          "Please understand that reaching the refuge or summit may become impossible for reasons beyond our control. Such circumstances do not automatically entitle participants to a refund. No refund will be provided solely because of adverse weather conditions, official trail closures or the inability to reach the summit.",
        ],
      },
      {
        heading: "Confirmation of agreement",
        body: ["By confirming your reservation, you acknowledge that you have read, understood and accepted these trekking conditions."],
      },
    ],
    accept: "I have read and accept the Mount Toubkal trekking conditions.",
    acceptRequired: "Please accept the trekking conditions to send your request.",
    read: "Read the Mount Toubkal trekking conditions",
  },
  fr: {
    title: "Informations importantes : conditions du trek au Toubkal",
    intro: "Veuillez lire attentivement les informations suivantes avant de confirmer votre réservation d'un trek au Toubkal.",
    sections: [
      {
        heading: "Conditions météorologiques et sécurité",
        body: [
          "L'atteinte du sommet du Toubkal (4 167 m) ne peut pas être garantie.",
          "Les conditions météorologiques dans le Haut Atlas peuvent changer de façon imprévue. En cas de mauvais temps, de fortes chutes de neige, de vents violents ou d'autres conditions dangereuses, les autorités locales peuvent décider de fermer les sentiers de randonnée, notamment :",
        ],
        list: ["Le sentier entre Imlil et le refuge du Toubkal.", "Le sentier entre le refuge du Toubkal et le sommet du Toubkal."],
      },
      {
        heading: "La sécurité avant tout",
        body: ["La sécurité de nos clients, de nos guides et de notre personnel est toujours notre priorité absolue. Nous respectons strictement toutes les décisions et instructions des autorités locales."],
      },
      {
        heading: "Itinéraire de remplacement et remboursement",
        body: [
          "Si la météo se dégrade ou si les autorités ferment l'un de ces itinéraires, nous nous réservons le droit de modifier l'itinéraire initial et d'organiser un autre trek ou une autre activité, selon la météo et la sécurité.",
          "Atteindre le refuge ou le sommet peut devenir impossible pour des raisons indépendantes de notre volonté. Ces circonstances ne donnent pas automatiquement droit à un remboursement. Aucun remboursement ne sera accordé uniquement en raison de mauvaises conditions météorologiques, de fermetures officielles de sentiers ou de l'impossibilité d'atteindre le sommet.",
        ],
      },
      {
        heading: "Confirmation de l'accord",
        body: ["En confirmant votre réservation, vous reconnaissez avoir lu, compris et accepté ces conditions de trek."],
      },
    ],
    accept: "J'ai lu et j'accepte les conditions du trek au Toubkal.",
    acceptRequired: "Veuillez accepter les conditions du trek pour envoyer votre demande.",
    read: "Lire les conditions du trek au Toubkal",
  },
  es: {
    title: "Información importante: condiciones del trekking al Toubkal",
    intro: "Lee con atención la siguiente información antes de confirmar tu reserva del trekking al Toubkal.",
    sections: [
      {
        heading: "Condiciones meteorológicas y seguridad",
        body: [
          "No se puede garantizar llegar a la cima del Toubkal (4.167 m).",
          "Las condiciones meteorológicas en el Alto Atlas pueden cambiar de forma inesperada. En caso de mal tiempo, fuertes nevadas, vientos fuertes u otras condiciones peligrosas, las autoridades locales pueden decidir cerrar los senderos, entre ellos:",
        ],
        list: ["El sendero entre Imlil y el refugio del Toubkal.", "El sendero entre el refugio del Toubkal y la cima del Toubkal."],
      },
      {
        heading: "La seguridad, lo primero",
        body: ["La seguridad de nuestros clientes, guías y personal es siempre nuestra máxima prioridad. Respetamos estrictamente todas las decisiones e instrucciones de las autoridades locales."],
      },
      {
        heading: "Itinerario alternativo y política de reembolso",
        body: [
          "Si el tiempo empeora o las autoridades cierran alguna de estas rutas, nos reservamos el derecho de modificar el itinerario original y organizar otro trekking u otra actividad, según el tiempo y la seguridad.",
          "Ten en cuenta que llegar al refugio o a la cima puede resultar imposible por motivos ajenos a nuestra voluntad. Estas circunstancias no dan derecho automático a un reembolso. No se reembolsará el importe únicamente por mal tiempo, cierres oficiales de senderos o por no poder alcanzar la cima.",
        ],
      },
      {
        heading: "Confirmación del acuerdo",
        body: ["Al confirmar tu reserva, reconoces que has leído, entendido y aceptado estas condiciones del trekking."],
      },
    ],
    accept: "He leído y acepto las condiciones del trekking al Toubkal.",
    acceptRequired: "Acepta las condiciones del trekking para enviar tu solicitud.",
    read: "Leer las condiciones del trekking al Toubkal",
  },
  it: {
    title: "Informazioni importanti: condizioni del trekking al Toubkal",
    intro: "Leggi attentamente le seguenti informazioni prima di confermare la prenotazione del trekking al Toubkal.",
    sections: [
      {
        heading: "Condizioni meteorologiche e sicurezza",
        body: [
          "Non è possibile garantire il raggiungimento della vetta del Toubkal (4.167 m).",
          "Le condizioni meteorologiche nell'Alto Atlante possono cambiare in modo imprevisto. In caso di maltempo, forti nevicate, vento forte o altre condizioni pericolose, le autorità locali possono decidere di chiudere i sentieri, tra cui:",
        ],
        list: ["Il sentiero tra Imlil e il rifugio del Toubkal.", "Il sentiero tra il rifugio del Toubkal e la vetta del Toubkal."],
      },
      {
        heading: "La sicurezza prima di tutto",
        body: ["La sicurezza dei nostri ospiti, delle guide e del personale è sempre la nostra priorità assoluta. Rispettiamo rigorosamente tutte le decisioni e le istruzioni delle autorità locali."],
      },
      {
        heading: "Itinerario alternativo e politica di rimborso",
        body: [
          "Se il tempo peggiora o le autorità chiudono uno di questi percorsi, ci riserviamo il diritto di modificare l'itinerario originale e di organizzare un altro trekking o un'altra attività, in base al meteo e alla sicurezza.",
          "Raggiungere il rifugio o la vetta può diventare impossibile per motivi indipendenti dalla nostra volontà. Queste circostanze non danno automaticamente diritto a un rimborso. Non verrà concesso alcun rimborso unicamente a causa di condizioni meteorologiche avverse, chiusure ufficiali dei sentieri o dell'impossibilità di raggiungere la vetta.",
        ],
      },
      {
        heading: "Conferma dell'accordo",
        body: ["Confermando la prenotazione, dichiari di aver letto, compreso e accettato queste condizioni del trekking."],
      },
    ],
    accept: "Ho letto e accetto le condizioni del trekking al Toubkal.",
    acceptRequired: "Accetta le condizioni del trekking per inviare la richiesta.",
    read: "Leggi le condizioni del trekking al Toubkal",
  },
  pl: {
    title: "Ważne informacje: warunki trekkingu na Toubkal",
    intro: "Przed potwierdzeniem rezerwacji trekkingu na Toubkal przeczytaj uważnie poniższe informacje.",
    sections: [
      {
        heading: "Warunki pogodowe i bezpieczeństwo",
        body: [
          "Nie możemy zagwarantować zdobycia szczytu Toubkal (4 167 m).",
          "Warunki pogodowe w Atlasie Wysokim mogą się niespodziewanie zmieniać. W razie załamania pogody, obfitych opadów śniegu, silnego wiatru lub innych niebezpiecznych warunków lokalne władze mogą podjąć decyzję o zamknięciu szlaków trekkingowych, w tym:",
        ],
        list: ["Szlaku między Imlil a schroniskiem Toubkal.", "Szlaku między schroniskiem Toubkal a szczytem Toubkal."],
      },
      {
        heading: "Bezpieczeństwo przede wszystkim",
        body: ["Bezpieczeństwo naszych gości, przewodników i pracowników jest dla nas zawsze najważniejsze. Ściśle przestrzegamy wszystkich decyzji i poleceń wydawanych przez lokalne władze."],
      },
      {
        heading: "Trasa alternatywna i zasady zwrotów",
        body: [
          "Jeśli pogoda się pogorszy lub władze zamkną którąkolwiek z tych tras, zastrzegamy sobie prawo do zmiany pierwotnego programu i zorganizowania alternatywnego trekkingu lub innej aktywności, w zależności od warunków pogodowych i bezpieczeństwa.",
          "Pamiętaj, że dotarcie do schroniska lub na szczyt może okazać się niemożliwe z przyczyn od nas niezależnych. Takie okoliczności nie uprawniają automatycznie uczestników do zwrotu pieniędzy. Zwrot nie przysługuje wyłącznie z powodu niekorzystnych warunków pogodowych, oficjalnego zamknięcia szlaków lub braku możliwości zdobycia szczytu.",
        ],
      },
      {
        heading: "Potwierdzenie akceptacji",
        body: ["Potwierdzając rezerwację, oświadczasz, że te warunki trekkingu zostały przez Ciebie przeczytane, zrozumiane i zaakceptowane."],
      },
    ],
    accept: "Znam i akceptuję warunki trekkingu na Toubkal.",
    acceptRequired: "Aby wysłać zapytanie, zaakceptuj warunki trekkingu.",
    read: "Przeczytaj warunki trekkingu na Toubkal",
  },
  da: {
    title: "Vigtig information: vilkår for ture til Toubkal",
    intro: "Læs følgende information omhyggeligt, før du bekræfter bookingen af din tur til Toubkal.",
    sections: [
      {
        heading: "Vejrforhold og sikkerhed",
        body: [
          "Vi kan ikke garantere, at du når toppen af Toubkal (4167 m).",
          "Vejret i Høje Atlas kan skifte uventet. Ved uvejr, kraftigt snefald, stærk vind eller andre usikre forhold kan de lokale myndigheder beslutte at lukke stierne, blandt andet:",
        ],
        list: ["Stien mellem Imlil og Toubkal-hytten.", "Stien mellem Toubkal-hytten og toppen af Toubkal."],
      },
      {
        heading: "Sikkerheden først",
        body: ["Sikkerheden for vores gæster, guider og medarbejdere er altid vores højeste prioritet. Vi følger nøje alle beslutninger og påbud fra de lokale myndigheder."],
      },
      {
        heading: "Alternativt program og refusion",
        body: [
          "Hvis vejret bliver dårligere, eller myndighederne lukker en af disse ruter, forbeholder vi os retten til at ændre det oprindelige program og arrangere en alternativ vandretur eller aktivitet, afhængigt af vejrforhold og sikkerhed.",
          "Vær opmærksom på, at det kan blive umuligt at nå hytten eller toppen af grunde, som vi ikke er herre over. Sådanne omstændigheder giver ikke automatisk deltagerne ret til refusion. Der gives ingen refusion alene på grund af dårligt vejr, officielt lukkede stier, eller fordi toppen ikke kunne nås.",
        ],
      },
      {
        heading: "Bekræftelse",
        body: ["Ved at bekræfte bookingen erklærer du, at du har læst, forstået og accepteret disse vilkår."],
      },
    ],
    accept: "Jeg har læst og accepterer vilkårene for ture til Toubkal.",
    acceptRequired: "Du skal acceptere vilkårene for at sende forespørgslen.",
    read: "Læs vilkårene for ture til Toubkal",
  },
  no: {
    title: "Viktig informasjon: vilkår for turer til Toubkal",
    intro: "Les følgende informasjon nøye før du bekrefter bookingen av turen til Toubkal.",
    sections: [
      {
        heading: "Værforhold og sikkerhet",
        body: [
          "Vi kan ikke garantere at du når toppen av Toubkal (4167 m).",
          "Været i Høye Atlas kan endre seg uventet. Ved uvær, kraftig snøfall, sterk vind eller andre utrygge forhold kan de lokale myndighetene bestemme seg for å stenge stiene, blant annet:",
        ],
        list: ["Stien mellom Imlil og Toubkal-hytta.", "Stien mellom Toubkal-hytta og toppen av Toubkal."],
      },
      {
        heading: "Sikkerheten først",
        body: ["Sikkerheten til gjestene, guidene og de ansatte er alltid vår høyeste prioritet. Vi følger alle avgjørelser og pålegg fra de lokale myndighetene til punkt og prikke."],
      },
      {
        heading: "Alternativt opplegg og refusjon",
        body: [
          "Hvis været blir dårligere eller myndighetene stenger en av disse rutene, forbeholder vi oss retten til å endre det opprinnelige opplegget og arrangere en alternativ fottur eller aktivitet, avhengig av værforhold og sikkerhet.",
          "Vær klar over at det kan bli umulig å nå hytta eller toppen av grunner vi ikke rår over. Slike omstendigheter gir ikke automatisk deltakerne rett til refusjon. Det gis ingen refusjon utelukkende på grunn av dårlig vær, offisielt stengte stier eller fordi toppen ikke kunne nås.",
        ],
      },
      {
        heading: "Bekreftelse",
        body: ["Ved å bekrefte bookingen erklærer du at du har lest, forstått og godtatt disse vilkårene."],
      },
    ],
    accept: "Jeg har lest og godtar vilkårene for turer til Toubkal.",
    acceptRequired: "Du må godta vilkårene for å sende forespørselen.",
    read: "Les vilkårene for turer til Toubkal",
  },
  sv: {
    title: "Viktig information: villkor för vandring till Toubkal",
    intro: "Läs följande information noggrant innan du bekräftar din bokning av vandringen till Toubkal.",
    sections: [
      {
        heading: "Väderförhållanden och säkerhet",
        body: [
          "Att nå toppen av Toubkal (4 167 m) kan inte garanteras.",
          "Vädret i Höga Atlas kan förändras oväntat. Vid oväder, kraftigt snöfall, hård vind eller andra osäkra förhållanden kan de lokala myndigheterna besluta att stänga vandringsllederna, bland annat:",
        ],
        list: ["Leden mellan Imlil och Toubkal-bergsstugan.", "Leden mellan Toubkal-bergsstugan och toppen av Toubkal."],
      },
      {
        heading: "Säkerheten först",
        body: ["Våra gästers, guiders och medarbetares säkerhet är alltid vår högsta prioritet. Vi respekterar strikt alla beslut och anvisningar från de lokala myndigheterna."],
      },
      {
        heading: "Alternativ resrutt och återbetalning",
        body: [
          "Om vädret försämras eller myndigheterna stänger någon av dessa rutter förbehåller vi oss rätten att ändra den ursprungliga resplanen och ordna en alternativ vandring eller aktivitet, beroende på väder och säkerhet.",
          "Observera att det kan bli omöjligt att nå bergsstugan eller toppen av skäl som vi inte råder över. Sådana omständigheter ger inte automatiskt deltagarna rätt till återbetalning. Ingen återbetalning sker enbart på grund av dåligt väder, officiella avstängningar av leder eller att toppen inte kan nås.",
        ],
      },
      {
        heading: "Bekräftelse av överenskommelse",
        body: ["Genom att bekräfta din bokning intygar du att du har läst, förstått och godtagit dessa vandringsvillkor."],
      },
    ],
    accept: "Jag har läst och godtar villkoren för vandring till Toubkal.",
    acceptRequired: "Godkänn vandringsvillkoren för att skicka din förfrågan.",
    read: "Läs villkoren för vandring till Toubkal",
  },
  de: {
    title: "Wichtige Informationen: Bedingungen für die Toubkal-Trekkingtour",
    intro: "Bitte lesen Sie die folgenden Informationen sorgfältig, bevor Sie Ihre Toubkal-Trekkingtour verbindlich buchen.",
    sections: [
      {
        heading: "Wetterbedingungen und Sicherheit",
        body: [
          "Das Erreichen des Gipfels des Toubkal (4.167 m) kann nicht garantiert werden.",
          "Das Wetter im Hohen Atlas kann sich unerwartet ändern. Bei Unwetter, starkem Schneefall, starkem Wind oder anderen gefährlichen Bedingungen können die örtlichen Behörden die Wanderwege sperren, darunter:",
        ],
        list: ["Den Weg zwischen Imlil und der Toubkal-Hütte.", "Den Weg zwischen der Toubkal-Hütte und dem Gipfel des Toubkal."],
      },
      {
        heading: "Sicherheit geht vor",
        body: ["Die Sicherheit unserer Gäste, Guides und Mitarbeiter hat für uns immer oberste Priorität. Wir befolgen alle Entscheidungen und Anweisungen der örtlichen Behörden strikt."],
      },
      {
        heading: "Alternative Route und Erstattung",
        body: [
          "Wenn sich das Wetter verschlechtert oder die Behörden eine dieser Routen sperren, behalten wir uns vor, die ursprüngliche Route zu ändern und je nach Wetter und Sicherheit eine alternative Tour oder Aktivität zu organisieren.",
          "Bitte beachten Sie, dass das Erreichen der Hütte oder des Gipfels aus Gründen, die wir nicht beeinflussen können, unmöglich werden kann. Diese Umstände begründen nicht automatisch einen Anspruch auf Erstattung. Allein wegen schlechten Wetters, offizieller Wegsperrungen oder des Nichterreichens des Gipfels erfolgt keine Erstattung.",
        ],
      },
      {
        heading: "Bestätigung der Vereinbarung",
        body: ["Mit der Bestätigung Ihrer Buchung erklären Sie, dass Sie diese Trekkingbedingungen gelesen, verstanden und akzeptiert haben."],
      },
    ],
    accept: "Ich habe die Trekkingbedingungen für den Toubkal gelesen und akzeptiere sie.",
    acceptRequired: "Bitte akzeptieren Sie die Trekkingbedingungen, um Ihre Anfrage zu senden.",
    read: "Trekkingbedingungen für den Toubkal lesen",
  },
};

export const trekkingConditions = fillLocales(trekkingConditionsRaw);
