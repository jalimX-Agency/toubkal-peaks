import { fillLocales, type PartialLocales } from "@/i18n/config";

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPage {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

/**
 * Legal notice and privacy policy. They describe what the site really does: personal data only from the
 * booking/contact form, and analytics and advertising measurement (Google) only after the visitor accepts the banner. "{registration}" is replaced by the company numbers.
 * To review with the client before launch: full postal address, legal form and ICE number, retention period.
 */
const legalRaw: PartialLocales<{ notice: LegalPage; privacy: LegalPage }> = {
  en: {
    notice: {
      title: "Legal notice",
      description: "Publisher, registration and hosting of the Toubkal Peaks Travel website.",
      updated: "Last updated: October 2026",
      sections: [
        { heading: "Publisher", body: ["Toubkal Peaks Travel, tour operator based in Marrakech, Morocco.", "Email: info@toubkal-peaks.com · Phone and WhatsApp: +212 670 414 623.", "Office: {address}, Morocco.", "Company registration: {registration}."] },
        { heading: "Hosting", body: ["Website: Vercel Inc. (vercel.com).", "Booking system and database: 20i Ltd (20i.com).", "Images and media: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Intellectual property", body: ["Texts, logo and the client's own photographs belong to Toubkal Peaks Travel and may not be reused without written permission.", "Some landscape photographs come from Pexels and are used under the Pexels licence."] },
        { heading: "Prices and bookings", body: ["Prices shown are per person for private trips and may change. A booking request sent through the website is not a confirmed booking: availability and the final price are confirmed by email."] },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "What personal data the Toubkal Peaks Travel website collects, why, and your rights.",
      updated: "Last updated: October 2026",
      sections: [
        { heading: "Who is responsible", body: ["Toubkal Peaks Travel, Marrakech, Morocco (info@toubkal-peaks.com) is responsible for the personal data collected on this website.", "Company registration: {registration}."] },
        { heading: "What we collect", body: ["Only what you send us through the booking or contact form: first and last name, email, phone number, country, preferred dates, number of travellers and your message.", "If you write to us on WhatsApp or by email, we receive the details you choose to share there."] },
        { heading: "Why we use it", body: ["To answer your request, prepare your itinerary and price, and organise your trip if you book. We do not sell your data and we do not use it for advertising.", "The legal basis is your consent when you send the form and, if you book, the performance of the trip contract."] },
        { heading: "Who receives it", body: ["Our team, and the providers that run the website for us: Vercel (website), 20i (booking system and database), Resend (sending emails) and Cloudflare (media). They only process the data to provide their service.", "Some of these providers are located outside Morocco and the European Union; they apply appropriate safeguards for international transfers."] },
        { heading: "How long we keep it", body: ["Requests that do not become a booking are deleted after 3 years. Booking records are kept as long as required by accounting and tax obligations."] },
        { heading: "Cookies", body: ["We use Google Analytics and Google Ads measurement (cookies and similar technologies) only if you accept them in the banner shown on your first visit. They tell us how many people visit the site, from which country, which pages they read and whether a visit leads to a booking request, so that we can improve the site and our advertising. Google may process this data on servers outside the European Union. Without your consent no analytics or advertising cookie is set and nothing is sent to Google. You can change your choice at any time with “Cookie settings” in the footer. Our booking forms also use Cloudflare Turnstile, a security check that tells people from automated programs; it runs only when a form is shown and is not used for advertising. Independently of this choice, the website counts visits and clicks on the WhatsApp, phone and email links anonymously for our own statistics: only the page, the language, the type of device, the country, and the kind of source (for example search engine or advertisement) are kept, with no cookie, no IP address and nothing that identifies you."] },
        { heading: "Your rights", body: ["You can ask to access, correct or delete your data, or object to its use, by writing to info@toubkal-peaks.com. These rights are provided by Moroccan law 09-08 (CNDP) and, for visitors in the European Union, by the GDPR. You can also complain to your data protection authority."] },
      ],
    },
  },
  fr: {
    notice: {
      title: "Mentions légales",
      description: "Éditeur, immatriculation et hébergement du site Toubkal Peaks Travel.",
      updated: "Dernière mise à jour : octobre 2026",
      sections: [
        { heading: "Éditeur", body: ["Toubkal Peaks Travel, organisateur de voyages basé à Marrakech, Maroc.", "E-mail : info@toubkal-peaks.com · Téléphone et WhatsApp : +212 670 414 623.", "Bureau : {address}, Maroc.", "Immatriculation : {registration}."] },
        { heading: "Hébergement", body: ["Site web : Vercel Inc. (vercel.com).", "Système de réservation et base de données : 20i Ltd (20i.com).", "Images et médias : Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Propriété intellectuelle", body: ["Les textes, le logo et les photographies propres à Toubkal Peaks Travel lui appartiennent et ne peuvent être réutilisés sans autorisation écrite.", "Certaines photographies de paysages proviennent de Pexels et sont utilisées selon la licence Pexels."] },
        { heading: "Prix et réservations", body: ["Les prix affichés sont par personne pour des voyages privés et peuvent évoluer. Une demande envoyée par le site n'est pas une réservation confirmée : la disponibilité et le prix final sont confirmés par e-mail."] },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Les données personnelles collectées par le site Toubkal Peaks Travel, pourquoi, et vos droits.",
      updated: "Dernière mise à jour : octobre 2026",
      sections: [
        { heading: "Responsable", body: ["Toubkal Peaks Travel, Marrakech, Maroc (info@toubkal-peaks.com) est responsable des données personnelles collectées sur ce site.", "Immatriculation : {registration}."] },
        { heading: "Données collectées", body: ["Uniquement ce que vous nous envoyez par le formulaire de réservation ou de contact : prénom et nom, e-mail, téléphone, pays, dates souhaitées, nombre de voyageurs et votre message.", "Si vous nous écrivez sur WhatsApp ou par e-mail, nous recevons les informations que vous choisissez d'y partager."] },
        { heading: "Utilisation", body: ["Pour répondre à votre demande, préparer votre itinéraire et votre prix, et organiser votre voyage si vous réservez. Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires.", "La base légale est votre consentement lors de l'envoi du formulaire et, si vous réservez, l'exécution du contrat de voyage."] },
        { heading: "Destinataires", body: ["Notre équipe et les prestataires qui font fonctionner le site : Vercel (site web), 20i (réservations et base de données), Resend (envoi des e-mails) et Cloudflare (médias). Ils ne traitent les données que pour fournir leur service.", "Certains de ces prestataires sont situés hors du Maroc et de l'Union européenne ; ils appliquent des garanties appropriées pour les transferts internationaux."] },
        { heading: "Durée de conservation", body: ["Les demandes qui ne donnent pas lieu à une réservation sont supprimées après 3 ans. Les dossiers de réservation sont conservés aussi longtemps que l'exigent les obligations comptables et fiscales."] },
        { heading: "Cookies", body: ["Nous utilisons Google Analytics et la mesure de Google Ads (cookies et technologies similaires) uniquement si vous les acceptez dans le bandeau affiché lors de votre première visite. Ils nous indiquent combien de personnes visitent le site, depuis quel pays, quelles pages elles lisent et si une visite mène à une demande de réservation, afin d'améliorer le site et notre publicité. Google peut traiter ces données sur des serveurs situés hors de l'Union européenne. Sans votre consentement, aucun cookie d'analyse ou de publicité n'est déposé et rien n'est envoyé à Google. Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies » en bas de page. Nos formulaires de réservation utilisent aussi Cloudflare Turnstile, un contrôle de sécurité qui distingue les personnes des programmes automatiques ; il ne s'exécute que lorsqu'un formulaire est affiché et n'est pas utilisé à des fins publicitaires. Indépendamment de ce choix, le site compte de façon anonyme les visites et les clics sur les liens WhatsApp, téléphone et e-mail pour nos propres statistiques : seuls la page, la langue, le type d'appareil, le pays et le type de provenance (par exemple moteur de recherche ou publicité) sont conservés, sans cookie, sans adresse IP et sans rien qui permette de vous identifier."] },
        { heading: "Vos droits", body: ["Vous pouvez demander l'accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation, en écrivant à info@toubkal-peaks.com. Ces droits sont prévus par la loi marocaine 09-08 (CNDP) et, pour les visiteurs de l'Union européenne, par le RGPD. Vous pouvez aussi saisir votre autorité de protection des données."] },
      ],
    },
  },
  es: {
    notice: {
      title: "Aviso legal",
      description: "Editor, registro y alojamiento del sitio web de Toubkal Peaks Travel.",
      updated: "Última actualización: octubre de 2026",
      sections: [
        { heading: "Editor", body: ["Toubkal Peaks Travel, operador de viajes con sede en Marrakech, Marruecos.", "Correo: info@toubkal-peaks.com · Teléfono y WhatsApp: +212 670 414 623.", "Oficina: {address}, Marruecos.", "Registro de la empresa: {registration}."] },
        { heading: "Alojamiento", body: ["Sitio web: Vercel Inc. (vercel.com).", "Sistema de reservas y base de datos: 20i Ltd (20i.com).", "Imágenes y contenidos multimedia: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Propiedad intelectual", body: ["Los textos, el logotipo y las fotografías propias pertenecen a Toubkal Peaks Travel y no pueden reutilizarse sin autorización por escrito.", "Algunas fotografías de paisajes proceden de Pexels y se usan según la licencia de Pexels."] },
        { heading: "Precios y reservas", body: ["Los precios indicados son por persona para viajes privados y pueden cambiar. Una solicitud enviada desde el sitio no es una reserva confirmada: la disponibilidad y el precio final se confirman por correo."] },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      description: "Qué datos personales recoge el sitio de Toubkal Peaks Travel, para qué y cuáles son tus derechos.",
      updated: "Última actualización: octubre de 2026",
      sections: [
        { heading: "Responsable", body: ["Toubkal Peaks Travel, Marrakech, Marruecos (info@toubkal-peaks.com) es responsable de los datos personales recogidos en este sitio.", "Registro de la empresa: {registration}."] },
        { heading: "Qué datos recogemos", body: ["Solo lo que nos envías con el formulario de reserva o de contacto: nombre y apellidos, correo, teléfono, país, fechas preferidas, número de viajeros y tu mensaje.", "Si nos escribes por WhatsApp o por correo, recibimos los datos que decidas compartir allí."] },
        { heading: "Para qué los usamos", body: ["Para responder a tu solicitud, preparar tu itinerario y tu precio, y organizar tu viaje si reservas. No vendemos tus datos ni los usamos con fines publicitarios.", "La base legal es tu consentimiento al enviar el formulario y, si reservas, la ejecución del contrato de viaje."] },
        { heading: "Quién los recibe", body: ["Nuestro equipo y los proveedores que hacen funcionar el sitio: Vercel (sitio web), 20i (reservas y base de datos), Resend (envío de correos) y Cloudflare (contenidos multimedia). Solo tratan los datos para prestar su servicio.", "Algunos de estos proveedores están fuera de Marruecos y de la Unión Europea; aplican garantías adecuadas para las transferencias internacionales."] },
        { heading: "Cuánto tiempo los guardamos", body: ["Las solicitudes que no se convierten en reserva se eliminan a los 3 años. Los expedientes de reserva se conservan el tiempo que exigen las obligaciones contables y fiscales."] },
        { heading: "Cookies", body: ["Usamos Google Analytics y la medición de Google Ads (cookies y tecnologías similares) solo si los aceptas en el aviso que aparece en tu primera visita. Nos indican cuántas personas visitan el sitio, desde qué país, qué páginas leen y si una visita termina en una solicitud de reserva, para mejorar el sitio y nuestra publicidad. Google puede tratar estos datos en servidores situados fuera de la Unión Europea. Sin tu consentimiento no se instala ninguna cookie de análisis ni de publicidad y no se envía nada a Google. Puedes cambiar tu decisión en cualquier momento en «Configuración de cookies» al pie de la página. Nuestros formularios de reserva usan además Cloudflare Turnstile, una comprobación de seguridad que distingue a las personas de los programas automáticos; solo se ejecuta cuando se muestra un formulario y no se usa con fines publicitarios. Independientemente de esta decisión, el sitio cuenta de forma anónima las visitas y los clics en los enlaces de WhatsApp, teléfono y correo para nuestras propias estadísticas: solo se guardan la página, el idioma, el tipo de dispositivo, el país y el tipo de origen (por ejemplo buscador o anuncio), sin cookie, sin dirección IP y sin nada que permita identificarte."] },
        { heading: "Tus derechos", body: ["Puedes solicitar el acceso, la rectificación o la supresión de tus datos, u oponerte a su uso, escribiendo a info@toubkal-peaks.com. Estos derechos están reconocidos por la ley marroquí 09-08 (CNDP) y, para los visitantes de la Unión Europea, por el RGPD. También puedes reclamar ante tu autoridad de protección de datos."] },
      ],
    },
  },
  it: {
    notice: {
      title: "Note legali",
      description: "Editore, registrazione e hosting del sito web di Toubkal Peaks Travel.",
      updated: "Ultimo aggiornamento: ottobre 2026",
      sections: [
        { heading: "Editore", body: ["Toubkal Peaks Travel, tour operator con sede a Marrakech, Marocco.", "Email: info@toubkal-peaks.com · Telefono e WhatsApp: +212 670 414 623.", "Ufficio: {address}, Marocco.", "Dati societari: {registration}."] },
        { heading: "Hosting", body: ["Sito web: Vercel Inc. (vercel.com).", "Sistema di prenotazione e database: 20i Ltd (20i.com).", "Immagini e contenuti multimediali: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Proprietà intellettuale", body: ["I testi, il logo e le fotografie proprie appartengono a Toubkal Peaks Travel e non possono essere riutilizzati senza autorizzazione scritta.", "Alcune fotografie di paesaggi provengono da Pexels e sono usate secondo la licenza Pexels."] },
        { heading: "Prezzi e prenotazioni", body: ["I prezzi indicati sono a persona per viaggi privati e possono cambiare. Una richiesta inviata tramite il sito non è una prenotazione confermata: la disponibilità e il prezzo finale vengono confermati via email."] },
      ],
    },
    privacy: {
      title: "Informativa sulla privacy",
      description: "Quali dati personali raccoglie il sito di Toubkal Peaks Travel, perché e quali sono i tuoi diritti.",
      updated: "Ultimo aggiornamento: ottobre 2026",
      sections: [
        { heading: "Titolare del trattamento", body: ["Toubkal Peaks Travel, Marrakech, Marocco (info@toubkal-peaks.com) è responsabile dei dati personali raccolti su questo sito.", "Dati societari: {registration}."] },
        { heading: "Cosa raccogliamo", body: ["Solo ciò che ci invii tramite il modulo di prenotazione o di contatto: nome e cognome, email, telefono, paese, date preferite, numero di viaggiatori e il tuo messaggio.", "Se ci scrivi su WhatsApp o via email, riceviamo i dati che scegli di condividere in quei canali."] },
        { heading: "Perché li usiamo", body: ["Per rispondere alla tua richiesta, preparare il tuo itinerario e il prezzo e organizzare il viaggio se prenoti. Non vendiamo i tuoi dati e non li usiamo per scopi pubblicitari.", "La base giuridica è il tuo consenso quando invii il modulo e, se prenoti, l'esecuzione del contratto di viaggio."] },
        { heading: "Chi li riceve", body: ["Il nostro team e i fornitori che fanno funzionare il sito: Vercel (sito web), 20i (prenotazioni e database), Resend (invio delle email) e Cloudflare (contenuti multimediali). Trattano i dati solo per fornire il loro servizio.", "Alcuni di questi fornitori si trovano fuori dal Marocco e dall'Unione europea; applicano garanzie adeguate per i trasferimenti internazionali."] },
        { heading: "Per quanto tempo li conserviamo", body: ["Le richieste che non diventano una prenotazione vengono eliminate dopo 3 anni. I dati delle prenotazioni sono conservati per il tempo richiesto dagli obblighi contabili e fiscali."] },
        { heading: "Cookie", body: ["Usiamo Google Analytics e la misurazione di Google Ads (cookie e tecnologie simili) solo se li accetti nel banner mostrato alla prima visita. Ci dicono quante persone visitano il sito, da quale paese, quali pagine leggono e se una visita porta a una richiesta di prenotazione, così da migliorare il sito e la nostra pubblicità. Google può trattare questi dati su server situati fuori dall'Unione europea. Senza il tuo consenso non viene impostato alcun cookie di analisi o pubblicitario e non viene inviato nulla a Google. Puoi cambiare la tua scelta in qualsiasi momento da «Impostazioni dei cookie» nel piè di pagina. I nostri moduli di prenotazione usano anche Cloudflare Turnstile, un controllo di sicurezza che distingue le persone dai programmi automatici; si attiva solo quando viene mostrato un modulo e non è usato per scopi pubblicitari. Indipendentemente da questa scelta, il sito conta in modo anonimo le visite e i clic sui link WhatsApp, telefono ed email per le nostre statistiche: vengono conservati solo la pagina, la lingua, il tipo di dispositivo, il paese e il tipo di provenienza (per esempio motore di ricerca o annuncio), senza cookie, senza indirizzo IP e senza nulla che permetta di identificarti."] },
        { heading: "I tuoi diritti", body: ["Puoi chiedere l'accesso, la rettifica o la cancellazione dei tuoi dati, oppure opporti al loro utilizzo, scrivendo a info@toubkal-peaks.com. Questi diritti sono previsti dalla legge marocchina 09-08 (CNDP) e, per i visitatori dell'Unione europea, dal GDPR. Puoi anche presentare un reclamo alla tua autorità per la protezione dei dati."] },
      ],
    },
  },
  pl: {
    notice: {
      title: "Nota prawna",
      description: "Wydawca, rejestracja i hosting strony internetowej Toubkal Peaks Travel.",
      updated: "Ostatnia aktualizacja: październik 2026",
      sections: [
        { heading: "Wydawca", body: ["Toubkal Peaks Travel, organizator wycieczek z siedzibą w Marrakeszu w Maroku.", "E-mail: info@toubkal-peaks.com · Telefon i WhatsApp: +212 670 414 623.", "Biuro: {address}, Maroko.", "Dane rejestrowe firmy: {registration}."] },
        { heading: "Hosting", body: ["Strona internetowa: Vercel Inc. (vercel.com).", "System rezerwacji i baza danych: 20i Ltd (20i.com).", "Obrazy i multimedia: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Własność intelektualna", body: ["Teksty, logo i własne zdjęcia klienta należą do Toubkal Peaks Travel i nie mogą być ponownie wykorzystywane bez pisemnej zgody.", "Niektóre zdjęcia krajobrazów pochodzą z serwisu Pexels i są wykorzystywane na licencji Pexels."] },
        { heading: "Ceny i rezerwacje", body: ["Podane ceny dotyczą jednej osoby w przypadku wyjazdów prywatnych i mogą ulec zmianie. Prośba o rezerwację wysłana przez stronę nie jest potwierdzoną rezerwacją: dostępność i ostateczną cenę potwierdzamy e-mailem."] },
      ],
    },
    privacy: {
      title: "Polityka prywatności",
      description: "Jakie dane osobowe zbiera strona Toubkal Peaks Travel, w jakim celu i jakie masz prawa.",
      updated: "Ostatnia aktualizacja: październik 2026",
      sections: [
        { heading: "Kto jest administratorem", body: ["Toubkal Peaks Travel, Marrakesz, Maroko (info@toubkal-peaks.com) odpowiada za dane osobowe zbierane na tej stronie.", "Dane rejestrowe firmy: {registration}."] },
        { heading: "Co zbieramy", body: ["Tylko to, co wyślesz nam przez formularz rezerwacji lub kontaktowy: imię i nazwisko, e-mail, numer telefonu, kraj, preferowane daty, liczbę podróżnych i treść wiadomości.", "Jeśli piszesz do nas na WhatsAppie lub e-mailem, otrzymujemy te informacje, którymi zdecydujesz się tam podzielić."] },
        { heading: "Dlaczego z nich korzystamy", body: ["Aby odpowiedzieć na Twoje zapytanie, przygotować plan podróży i cenę oraz zorganizować wyjazd, jeśli dokonasz rezerwacji. Nie sprzedajemy Twoich danych i nie wykorzystujemy ich do celów reklamowych.", "Podstawą prawną jest Twoja zgoda wyrażona przy wysyłaniu formularza oraz, jeśli dokonasz rezerwacji, wykonanie umowy o wyjazd."] },
        { heading: "Kto je otrzymuje", body: ["Nasz zespół oraz dostawcy, którzy obsługują dla nas stronę: Vercel (strona internetowa), 20i (system rezerwacji i baza danych), Resend (wysyłka e-maili) i Cloudflare (multimedia). Przetwarzają dane wyłącznie w celu świadczenia swoich usług.", "Niektórzy z tych dostawców znajdują się poza Marokiem i Unią Europejską; stosują odpowiednie zabezpieczenia przy międzynarodowym przekazywaniu danych."] },
        { heading: "Jak długo je przechowujemy", body: ["Zapytania, które nie zakończą się rezerwacją, są usuwane po 3 latach. Dokumentację rezerwacji przechowujemy tak długo, jak wymagają tego obowiązki księgowe i podatkowe."] },
        { heading: "Pliki cookie", body: ["Z pomiarów Google Analytics i Google Ads (pliki cookie i podobne technologie) korzystamy tylko wtedy, gdy zaakceptujesz je w banerze wyświetlanym przy pierwszej wizycie. Dzięki nim wiemy, ile osób odwiedza stronę, z jakiego kraju, które podstrony czytają i czy wizyta prowadzi do prośby o rezerwację, abyśmy mogli ulepszać stronę i nasze reklamy. Google może przetwarzać te dane na serwerach poza Unią Europejską. Bez Twojej zgody nie jest zapisywany żaden analityczny ani reklamowy plik cookie i nic nie jest wysyłane do Google. Swój wybór możesz zmienić w dowolnym momencie za pomocą „Ustawień cookie” w stopce. Nasze formularze rezerwacji korzystają też z Cloudflare Turnstile, czyli kontroli bezpieczeństwa odróżniającej ludzi od programów automatycznych; działa ona tylko wtedy, gdy wyświetlany jest formularz, i nie służy celom reklamowym. Niezależnie od tego wyboru strona anonimowo zlicza wizyty oraz kliknięcia w linki WhatsApp, telefonu i e-maila na potrzeby naszych własnych statystyk: zapisywane są tylko podstrona, język, typ urządzenia, kraj i rodzaj źródła (na przykład wyszukiwarka lub reklama), bez plików cookie, bez adresu IP i bez niczego, co pozwalałoby Cię zidentyfikować."] },
        { heading: "Twoje prawa", body: ["Możesz zażądać dostępu do swoich danych, ich sprostowania lub usunięcia albo sprzeciwić się ich wykorzystywaniu, pisząc na adres info@toubkal-peaks.com. Prawa te wynikają z marokańskiej ustawy 09-08 (CNDP), a w przypadku odwiedzających z Unii Europejskiej także z RODO. Możesz też złożyć skargę do swojego organu ochrony danych."] },
      ],
    },
  },
  da: {
    notice: {
      title: "Juridiske oplysninger",
      description: "Udgiver, registrering og drift af Toubkal Peaks Travels websted.",
      updated: "Senest opdateret: oktober 2026",
      sections: [
        { heading: "Udgiver", body: ["Toubkal Peaks Travel, rejsearrangør med base i Marrakech, Marokko.", "E-mail: info@toubkal-peaks.com · Telefon og WhatsApp: +212 670 414 623.", "Kontor: {address}, Marokko.", "Virksomhedsregistrering: {registration}."] },
        { heading: "Drift", body: ["Websted: Vercel Inc. (vercel.com).", "Bookingsystem og database: 20i Ltd (20i.com).", "Billeder og medier: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Immaterielle rettigheder", body: ["Tekster, logo og kundens egne fotografier tilhører Toubkal Peaks Travel og må ikke genbruges uden skriftlig tilladelse.", "Nogle landskabsbilleder kommer fra Pexels og bruges i henhold til Pexels-licensen."] },
        { heading: "Priser og booking", body: ["De viste priser er pr. person for private ture og kan ændre sig. En bookingforespørgsel sendt via webstedet er ikke en bekræftet booking: ledige pladser og endelig pris bekræftes på e-mail."] },
      ],
    },
    privacy: {
      title: "Privatlivspolitik",
      description: "Hvilke personoplysninger Toubkal Peaks Travels websted indsamler, hvorfor, og hvilke rettigheder du har.",
      updated: "Senest opdateret: oktober 2026",
      sections: [
        { heading: "Hvem er ansvarlig", body: ["Toubkal Peaks Travel, Marrakech, Marokko (info@toubkal-peaks.com) er ansvarlig for de personoplysninger, der indsamles på dette websted.", "Virksomhedsregistrering: {registration}."] },
        { heading: "Hvad vi indsamler", body: ["Kun det, du sender os via booking- eller kontaktformularen: for- og efternavn, e-mail, telefonnummer, land, ønskede datoer, antal rejsende og din besked.", "Hvis du skriver til os på WhatsApp eller e-mail, modtager vi de oplysninger, du vælger at dele der."] },
        { heading: "Hvorfor vi bruger det", body: ["For at besvare din forespørgsel, forberede rejseplan og pris og arrangere turen, hvis du booker. Vi sælger ikke dine oplysninger, og vi bruger dem ikke til reklame.", "Retsgrundlaget er dit samtykke, når du sender formularen, og, hvis du booker, opfyldelsen af rejseaftalen."] },
        { heading: "Hvem der modtager det", body: ["Vores team og de leverandører, der driver webstedet for os: Vercel (websted), 20i (bookingsystem og database), Resend (udsendelse af e-mails) og Cloudflare (medier). De behandler kun oplysningerne for at levere deres tjeneste.", "Nogle af disse leverandører holder til uden for Marokko og EU; de bruger passende garantier for internationale overførsler."] },
        { heading: "Hvor længe vi opbevarer det", body: ["Forespørgsler, der ikke bliver til en booking, slettes efter 3 år. Bookingoplysninger opbevares, så længe regnskabs- og skatteregler kræver det."] },
        { heading: "Cookies", body: ["Vi bruger kun Google Analytics og måling fra Google Ads (cookies og lignende teknologier), hvis du accepterer det i det banner, der vises ved dit første besøg. De fortæller os, hvor mange der besøger webstedet, fra hvilket land, hvilke sider de læser, og om et besøg fører til en bookingforespørgsel, så vi kan forbedre webstedet og vores annoncering. Google kan behandle disse oplysninger på servere uden for EU. Uden dit samtykke sættes der ingen cookies til analyse eller annoncering, og intet sendes til Google. Du kan til enhver tid ændre dit valg med »Cookieindstillinger« nederst på siden. Vores bookingformularer bruger også Cloudflare Turnstile, et sikkerhedstjek, der skelner mennesker fra automatiske programmer; det kører kun, når en formular vises, og bruges ikke til annoncering. Uafhængigt af dette valg tæller webstedet besøg og klik på links til WhatsApp, telefon og e-mail anonymt til vores egen statistik: kun siden, sproget, enhedstypen, landet og typen af kilde (for eksempel søgemaskine eller annonce) gemmes, uden cookies, uden IP-adresse og uden noget, der identificerer dig."] },
        { heading: "Dine rettigheder", body: ["Du kan bede om indsigt i, rettelse eller sletning af dine oplysninger eller gøre indsigelse mod brugen af dem ved at skrive til info@toubkal-peaks.com. Disse rettigheder følger af den marokkanske lov 09-08 (CNDP) og, for besøgende i EU, af GDPR. Du kan også klage til datatilsynsmyndigheden, der hvor du bor."] },
      ],
    },
  },
  no: {
    notice: {
      title: "Juridisk informasjon",
      description: "Utgiver, registrering og drift av nettstedet til Toubkal Peaks Travel.",
      updated: "Sist oppdatert: oktober 2026",
      sections: [
        { heading: "Utgiver", body: ["Toubkal Peaks Travel, turoperatør med base i Marrakech, Marokko.", "E-post: info@toubkal-peaks.com · Telefon og WhatsApp: +212 670 414 623.", "Kontor: {address}, Marokko.", "Foretaksregistrering: {registration}."] },
        { heading: "Drift", body: ["Nettsted: Vercel Inc. (vercel.com).", "Bookingsystem og database: 20i Ltd (20i.com).", "Bilder og medier: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Immaterielle rettigheter", body: ["Tekster, logo og kundens egne fotografier tilhører Toubkal Peaks Travel og kan ikke gjenbrukes uten skriftlig tillatelse.", "Noen landskapsbilder kommer fra Pexels og brukes i henhold til Pexels-lisensen."] },
        { heading: "Priser og booking", body: ["Prisene som vises, er per person for private turer og kan endres. En bookingforespørsel sendt via nettstedet er ikke en bekreftet booking: ledighet og endelig pris bekreftes på e-post."] },
      ],
    },
    privacy: {
      title: "Personvernerklæring",
      description: "Hvilke personopplysninger nettstedet til Toubkal Peaks Travel samler inn, hvorfor, og hvilke rettigheter du har.",
      updated: "Sist oppdatert: oktober 2026",
      sections: [
        { heading: "Hvem er ansvarlig", body: ["Toubkal Peaks Travel, Marrakech, Marokko (info@toubkal-peaks.com) er ansvarlig for personopplysningene som samles inn på dette nettstedet.", "Foretaksregistrering: {registration}."] },
        { heading: "Hva vi samler inn", body: ["Bare det du sender oss via booking- eller kontaktskjemaet: for- og etternavn, e-post, telefonnummer, land, ønskede datoer, antall reisende og meldingen din.", "Hvis du skriver til oss på WhatsApp eller e-post, mottar vi opplysningene du velger å dele der."] },
        { heading: "Hvorfor vi bruker det", body: ["For å svare på forespørselen din, forberede reiseopplegg og pris, og organisere turen hvis du bestiller. Vi selger ikke opplysningene dine, og vi bruker dem ikke til reklame.", "Det rettslige grunnlaget er samtykket ditt når du sender skjemaet og, hvis du bestiller, oppfyllelsen av reiseavtalen."] },
        { heading: "Hvem som mottar det", body: ["Teamet vårt og leverandørene som driver nettstedet for oss: Vercel (nettsted), 20i (bookingsystem og database), Resend (utsending av e-post) og Cloudflare (medier). De behandler opplysningene bare for å levere tjenesten sin.", "Noen av disse leverandørene holder til utenfor Marokko og EU; de bruker egnede sikkerhetstiltak for internasjonale overføringer."] },
        { heading: "Hvor lenge vi lagrer det", body: ["Forespørsler som ikke blir til en booking, slettes etter 3 år. Bookingopplysninger lagres så lenge regnskaps- og skatteregler krever det."] },
        { heading: "Informasjonskapsler", body: ["Vi bruker Google Analytics og måling fra Google Ads (informasjonskapsler og lignende teknologi) bare hvis du godtar det i banneret som vises ved første besøk. De forteller oss hvor mange som besøker nettstedet, fra hvilket land, hvilke sider de leser og om et besøk fører til en bookingforespørsel, slik at vi kan forbedre nettstedet og annonseringen vår. Google kan behandle disse opplysningene på servere utenfor EU. Uten samtykket ditt settes ingen informasjonskapsler for analyse eller annonsering, og ingenting sendes til Google. Du kan endre valget ditt når som helst med «Cookie-innstillinger» nederst på siden. Bookingskjemaene våre bruker også Cloudflare Turnstile, en sikkerhetssjekk som skiller mennesker fra automatiske programmer; den kjører bare når et skjema vises, og brukes ikke til annonsering. Uavhengig av dette valget teller nettstedet besøk og klikk på lenkene til WhatsApp, telefon og e-post anonymt for vår egen statistikk: bare siden, språket, enhetstypen, landet og typen kilde (for eksempel søkemotor eller annonse) lagres, uten informasjonskapsler, uten IP-adresse og uten noe som identifiserer deg."] },
        { heading: "Dine rettigheter", body: ["Du kan be om innsyn i, retting eller sletting av opplysningene dine, eller protestere mot bruken av dem, ved å skrive til info@toubkal-peaks.com. Disse rettighetene følger av den marokkanske loven 09-08 (CNDP) og, for besøkende i EU, av GDPR. Du kan også klage til datatilsynsmyndigheten der du bor."] },
      ],
    },
  },
  sv: {
    notice: {
      title: "Juridisk information",
      description: "Utgivare, registrering och webbhotell för webbplatsen Toubkal Peaks Travel.",
      updated: "Senast uppdaterad: oktober 2026",
      sections: [
        { heading: "Utgivare", body: ["Toubkal Peaks Travel, researrangör med säte i Marrakech, Marocko.", "E-post: info@toubkal-peaks.com · Telefon och WhatsApp: +212 670 414 623.", "Kontor: {address}, Marocko.", "Företagsregistrering: {registration}."] },
        { heading: "Webbhotell", body: ["Webbplats: Vercel Inc. (vercel.com).", "Bokningssystem och databas: 20i Ltd (20i.com).", "Bilder och media: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Immateriella rättigheter", body: ["Texter, logotyp och kundens egna fotografier tillhör Toubkal Peaks Travel och får inte återanvändas utan skriftligt tillstånd.", "Vissa landskapsfotografier kommer från Pexels och används enligt Pexels licens."] },
        { heading: "Priser och bokningar", body: ["Angivna priser gäller per person för privata resor och kan ändras. En bokningsförfrågan som skickas via webbplatsen är inte en bekräftad bokning: tillgänglighet och slutligt pris bekräftas via e-post."] },
      ],
    },
    privacy: {
      title: "Integritetspolicy",
      description: "Vilka personuppgifter webbplatsen Toubkal Peaks Travel samlar in, varför, och vilka rättigheter du har.",
      updated: "Senast uppdaterad: oktober 2026",
      sections: [
        { heading: "Vem som ansvarar", body: ["Toubkal Peaks Travel, Marrakech, Marocko (info@toubkal-peaks.com) ansvarar för de personuppgifter som samlas in på den här webbplatsen.", "Företagsregistrering: {registration}."] },
        { heading: "Vad vi samlar in", body: ["Endast det du skickar till oss via bokningsformuläret eller kontaktformuläret: för- och efternamn, e-post, telefonnummer, land, önskade datum, antal resenärer och ditt meddelande.", "Om du skriver till oss på WhatsApp eller via e-post får vi de uppgifter du själv väljer att dela där."] },
        { heading: "Varför vi använder uppgifterna", body: ["För att besvara din förfrågan, ta fram din resplan och ditt pris och organisera din resa om du bokar. Vi säljer inte dina uppgifter och använder dem inte för reklam.", "Den rättsliga grunden är ditt samtycke när du skickar formuläret och, om du bokar, fullgörandet av reseavtalet."] },
        { heading: "Vem som tar emot dem", body: ["Vårt team och de leverantörer som driver webbplatsen åt oss: Vercel (webbplats), 20i (bokningssystem och databas), Resend (utskick av e-post) och Cloudflare (media). De behandlar uppgifterna endast för att tillhandahålla sin tjänst.", "Vissa av dessa leverantörer är baserade utanför Marocko och Europeiska unionen; de tillämpar lämpliga skyddsåtgärder för internationella överföringar."] },
        { heading: "Hur länge vi sparar dem", body: ["Förfrågningar som inte leder till en bokning raderas efter 3 år. Bokningsunderlag sparas så länge som bokförings- och skattekraven kräver."] },
        { heading: "Cookies", body: ["Vi använder Google Analytics och Google Ads-mätning (cookies och liknande tekniker) endast om du godkänner dem i bannern som visas vid ditt första besök. De berättar för oss hur många som besöker webbplatsen, från vilket land, vilka sidor de läser och om ett besök leder till en bokningsförfrågan, så att vi kan förbättra webbplatsen och vår reklam. Google kan behandla dessa uppgifter på servrar utanför Europeiska unionen. Utan ditt samtycke sätts ingen analys- eller reklamcookie och ingenting skickas till Google. Du kan ändra ditt val när som helst via “Cookie-inställningar” i sidfoten. Våra bokningsformulär använder också Cloudflare Turnstile, en säkerhetskontroll som skiljer människor från automatiserade program; den körs endast när ett formulär visas och används inte för reklam. Oberoende av detta val räknar webbplatsen anonymt besök och klick på länkarna till WhatsApp, telefon och e-post för vår egen statistik: endast sidan, språket, typen av enhet, landet och typen av källa (till exempel sökmotor eller annons) sparas, utan cookie, utan IP-adress och utan något som identifierar dig."] },
        { heading: "Dina rättigheter", body: ["Du kan begära tillgång till, rättelse eller radering av dina uppgifter, eller invända mot att de används, genom att skriva till info@toubkal-peaks.com. Dessa rättigheter följer av marockansk lag 09-08 (CNDP) och, för besökare i Europeiska unionen, av GDPR. Du kan också lämna in ett klagomål till din dataskyddsmyndighet."] },
      ],
    },
  },
  de: {
    notice: {
      title: "Impressum",
      description: "Herausgeber, Registrierung und Hosting der Website von Toubkal Peaks Travel.",
      updated: "Stand: Oktober 2026",
      sections: [
        { heading: "Herausgeber", body: ["Toubkal Peaks Travel, Reiseveranstalter mit Sitz in Marrakesch, Marokko.", "E-Mail: info@toubkal-peaks.com · Telefon und WhatsApp: +212 670 414 623.", "Büro: {address}, Marokko.", "Unternehmensregistrierung: {registration}."] },
        { heading: "Hosting", body: ["Website: Vercel Inc. (vercel.com).", "Buchungssystem und Datenbank: 20i Ltd (20i.com).", "Bilder und Medien: Cloudflare, Inc. (cloudflare.com)."] },
        { heading: "Urheberrecht", body: ["Texte, Logo und eigene Fotos gehören Toubkal Peaks Travel und dürfen ohne schriftliche Genehmigung nicht weiterverwendet werden.", "Einige Landschaftsfotos stammen von Pexels und werden gemäß der Pexels-Lizenz verwendet."] },
        { heading: "Preise und Buchungen", body: ["Die angegebenen Preise gelten pro Person für private Reisen und können sich ändern. Eine über die Website gesendete Anfrage ist keine bestätigte Buchung: Verfügbarkeit und Endpreis werden per E-Mail bestätigt."] },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Welche personenbezogenen Daten die Website von Toubkal Peaks Travel erhebt, wozu, und Ihre Rechte.",
      updated: "Stand: Oktober 2026",
      sections: [
        { heading: "Verantwortlicher", body: ["Toubkal Peaks Travel, Marrakesch, Marokko (info@toubkal-peaks.com) ist für die auf dieser Website erhobenen personenbezogenen Daten verantwortlich.", "Unternehmensregistrierung: {registration}."] },
        { heading: "Welche Daten wir erheben", body: ["Nur das, was Sie uns über das Buchungs- oder Kontaktformular senden: Vor- und Nachname, E-Mail, Telefonnummer, Land, Wunschtermine, Anzahl der Reisenden und Ihre Nachricht.", "Wenn Sie uns per WhatsApp oder E-Mail schreiben, erhalten wir die Angaben, die Sie dort teilen."] },
        { heading: "Wozu wir sie nutzen", body: ["Um Ihre Anfrage zu beantworten, Route und Preis vorzubereiten und Ihre Reise zu organisieren, wenn Sie buchen. Wir verkaufen Ihre Daten nicht und nutzen sie nicht für Werbung.", "Rechtsgrundlage ist Ihre Einwilligung beim Absenden des Formulars und, wenn Sie buchen, die Erfüllung des Reisevertrags."] },
        { heading: "Wer sie erhält", body: ["Unser Team und die Dienstleister, die die Website für uns betreiben: Vercel (Website), 20i (Buchungssystem und Datenbank), Resend (E-Mail-Versand) und Cloudflare (Medien). Sie verarbeiten die Daten nur zur Erbringung ihres Dienstes.", "Einige dieser Dienstleister befinden sich außerhalb Marokkos und der Europäischen Union; sie wenden geeignete Garantien für internationale Übermittlungen an."] },
        { heading: "Speicherdauer", body: ["Anfragen, aus denen keine Buchung wird, werden nach 3 Jahren gelöscht. Buchungsunterlagen werden so lange aufbewahrt, wie es buchhalterische und steuerliche Pflichten verlangen."] },
        { heading: "Cookies", body: ["Wir nutzen Google Analytics und die Messung von Google Ads (Cookies und ähnliche Technologien) nur, wenn Sie im Banner bei Ihrem ersten Besuch zustimmen. Sie zeigen uns, wie viele Personen die Website besuchen, aus welchem Land, welche Seiten sie lesen und ob ein Besuch zu einer Buchungsanfrage führt, damit wir die Website und unsere Werbung verbessern können. Google kann diese Daten auf Servern außerhalb der Europäischen Union verarbeiten. Ohne Ihre Einwilligung wird kein Analyse- oder Werbe-Cookie gesetzt und nichts an Google gesendet. Sie können Ihre Entscheidung jederzeit über „Cookie-Einstellungen“ im Fußbereich ändern. Unsere Buchungsformulare nutzen außerdem Cloudflare Turnstile, eine Sicherheitsprüfung, die Menschen von automatischen Programmen unterscheidet; sie läuft nur, wenn ein Formular angezeigt wird, und dient nicht der Werbung. Unabhängig von dieser Entscheidung zählt die Website Besuche und Klicks auf die WhatsApp-, Telefon- und E-Mail-Links anonym für unsere eigene Statistik: gespeichert werden nur die Seite, die Sprache, die Geräteart, das Land und die Art der Herkunft (zum Beispiel Suchmaschine oder Anzeige), ohne Cookie, ohne IP-Adresse und ohne etwas, das Sie identifiziert."] },
        { heading: "Ihre Rechte", body: ["Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen oder deren Nutzung widersprechen, indem Sie an info@toubkal-peaks.com schreiben. Diese Rechte ergeben sich aus dem marokkanischen Gesetz 09-08 (CNDP) und für Besucher aus der Europäischen Union aus der DSGVO. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren."] },
      ],
    },
  },
};

export const legal = fillLocales(legalRaw);
