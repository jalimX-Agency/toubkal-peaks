import type { Locale } from "@/i18n/config";

/**
 * The price section of the Toubkal guide. The amounts come from the published trips ({price}: the lowest price per
 * person, {trip}: that trip), so they always match the trip pages.
 */
export const toubkalCost: Record<Locale, { heading: string; intro: string; trip: string; days: string; from: string; note: string; q: string; a: string; season: string }> = {
  en: {
    heading: "How much does it cost to climb Toubkal?",
    intro: "With us, a private guided climb starts at {price} per person. That is the price for the largest groups: the fewer you are, the higher the price per person. Each trip page shows the price for every group size and what is included.",
    trip: "Private guided climb", days: "Days", from: "From, per person",
    note: "Prices per person for a private trip, read from our trip pages.",
    q: "How much does it cost to climb Mount Toubkal with a guide?",
    a: "Our private guided climbs start at {price} per person ({trip}). This is the price for the largest groups; it is higher for one or two people. The trip page lists the price for each group size.",
    season: "Read next: the best time to climb Toubkal, month by month",
  },
  fr: {
    heading: "Combien coûte l'ascension du Toubkal ?",
    intro: "Avec nous, une ascension privée et guidée commence à {price} par personne. C'est le prix pour les plus grands groupes : moins vous êtes nombreux, plus le prix par personne est élevé. Chaque page de voyage indique le prix pour chaque taille de groupe et ce qui est inclus.",
    trip: "Ascension privée et guidée", days: "Jours", from: "Dès, par personne",
    note: "Prix par personne pour un voyage privé, repris de nos pages de voyage.",
    q: "Combien coûte l'ascension du Toubkal avec un guide ?",
    a: "Nos ascensions privées et guidées commencent à {price} par personne ({trip}). C'est le prix pour les plus grands groupes ; il est plus élevé pour une ou deux personnes. La page du voyage donne le prix pour chaque taille de groupe.",
    season: "À lire aussi : quand gravir le Toubkal, mois par mois",
  },
  es: {
    heading: "¿Cuánto cuesta subir al Toubkal?",
    intro: "Con nosotros, una ascensión privada y guiada empieza en {price} por persona. Es el precio para los grupos más grandes: cuantos menos seáis, mayor es el precio por persona. Cada página de viaje muestra el precio según el tamaño del grupo y lo que incluye.",
    trip: "Ascensión privada y guiada", days: "Días", from: "Desde, por persona",
    note: "Precios por persona para un viaje privado, tomados de nuestras páginas de viaje.",
    q: "¿Cuánto cuesta subir al Toubkal con guía?",
    a: "Nuestras ascensiones privadas y guiadas empiezan en {price} por persona ({trip}). Es el precio para los grupos más grandes; es mayor para una o dos personas. La página del viaje indica el precio para cada tamaño de grupo.",
    season: "Sigue leyendo: la mejor época para subir al Toubkal, mes a mes",
  },
  de: {
    heading: "Was kostet die Besteigung des Toubkal?",
    intro: "Bei uns beginnt eine private, geführte Besteigung bei {price} pro Person. Das ist der Preis für die größten Gruppen: Je weniger Personen, desto höher der Preis pro Person. Auf jeder Reiseseite finden Sie den Preis für jede Gruppengröße und die enthaltenen Leistungen.",
    trip: "Private geführte Besteigung", days: "Tage", from: "Ab, pro Person",
    note: "Preise pro Person für eine private Reise, übernommen von unseren Reiseseiten.",
    q: "Was kostet die Besteigung des Toubkal mit Guide?",
    a: "Unsere privaten, geführten Besteigungen beginnen bei {price} pro Person ({trip}). Das ist der Preis für die größten Gruppen; für ein oder zwei Personen ist er höher. Die Reiseseite nennt den Preis für jede Gruppengröße.",
    season: "Weiterlesen: die beste Zeit für den Toubkal, Monat für Monat",
  },
  it: {
    heading: "Quanto costa salire sul Toubkal?",
    intro: "Con noi una salita privata con guida parte da {price} a persona. È il prezzo per i gruppi più numerosi: meno siete, più alto è il prezzo a persona. Ogni pagina di viaggio riporta il prezzo per ciascuna dimensione del gruppo e ciò che è incluso.",
    trip: "Salita privata con guida", days: "Giorni", from: "Da, a persona",
    note: "Prezzi a persona per un viaggio privato, ripresi dalle nostre pagine di viaggio.",
    q: "Quanto costa salire sul Toubkal con una guida?",
    a: "Le nostre salite private con guida partono da {price} a persona ({trip}). È il prezzo per i gruppi più numerosi; per una o due persone è più alto. La pagina del viaggio indica il prezzo per ogni dimensione del gruppo.",
    season: "Continua a leggere: il periodo migliore per il Toubkal, mese per mese",
  },
  pl: {
    heading: "Ile kosztuje wejście na Toubkal?",
    intro: "U nas prywatne wejście z przewodnikiem kosztuje od {price} za osobę. To cena dla największych grup: im mniej osób, tym wyższa cena za osobę. Na stronie każdej wycieczki znajdziesz cenę dla każdej wielkości grupy i informację, co obejmuje.",
    trip: "Prywatne wejście z przewodnikiem", days: "Dni", from: "Od, za osobę",
    note: "Ceny za osobę przy wycieczce prywatnej, pobrane ze stron naszych wycieczek.",
    q: "Ile kosztuje wejście na Toubkal z przewodnikiem?",
    a: "Nasze prywatne wejścia z przewodnikiem kosztują od {price} za osobę ({trip}). To cena dla największych grup; dla jednej lub dwóch osób jest wyższa. Strona wycieczki podaje cenę dla każdej wielkości grupy.",
    season: "Czytaj dalej: kiedy najlepiej wejść na Toubkal, miesiąc po miesiącu",
  },
  da: {
    heading: "Hvad koster det at bestige Toubkal?",
    intro: "Hos os starter en privat, guidet bestigning ved {price} pr. person. Det er prisen for de største grupper: jo færre I er, desto højere bliver prisen pr. person. Hver turside viser prisen for alle gruppestørrelser, og hvad der er inkluderet.",
    trip: "Privat, guidet bestigning", days: "Dage", from: "Fra, pr. person",
    note: "Priser pr. person for en privat tur, hentet fra vores tursider.",
    q: "Hvad koster det at bestige Toubkal med guide?",
    a: "Vores private, guidede bestigninger starter ved {price} pr. person ({trip}). Det er prisen for de største grupper; den er højere for én eller to personer. Tursiden viser prisen for hver gruppestørrelse.",
    season: "Læs videre: den bedste tid at bestige Toubkal, måned for måned",
  },
  no: {
    heading: "Hva koster det å bestige Toubkal?",
    intro: "Hos oss starter en privat, guidet bestigning på {price} per person. Det er prisen for de største gruppene: jo færre dere er, desto høyere blir prisen per person. Hver turside viser prisen for alle gruppestørrelser og hva som er inkludert.",
    trip: "Privat, guidet bestigning", days: "Dager", from: "Fra, per person",
    note: "Priser per person for en privat tur, hentet fra tursidene våre.",
    q: "Hva koster det å bestige Toubkal med guide?",
    a: "De private, guidede bestigningene våre starter på {price} per person ({trip}). Dette er prisen for de største gruppene; den er høyere for én eller to personer. Tursiden viser prisen for hver gruppestørrelse.",
    season: "Les videre: den beste tiden å bestige Toubkal, måned for måned",
  },
  sv: {
    heading: "Vad kostar det att bestiga Toubkal?",
    intro: "Hos oss kostar en privat guidad bestigning från {price} per person. Det är priset för de största grupperna: ju färre ni är, desto högre blir priset per person. Varje resesida visar priset för varje gruppstorlek och vad som ingår.",
    trip: "Privat guidad bestigning", days: "Dagar", from: "Från, per person",
    note: "Priser per person för en privat resa, hämtade från våra resesidor.",
    q: "Vad kostar det att bestiga Toubkal med guide?",
    a: "Våra privata guidade bestigningar kostar från {price} per person ({trip}). Det är priset för de största grupperna; för en eller två personer är det högre. Resesidan visar priset för varje gruppstorlek.",
    season: "Läs vidare: bästa tiden att bestiga Toubkal, månad för månad",
  },
};
