/** Facts about the business, taken from the client's current website. Single source for header, footer, schema. */
export const site = {
  name: "Toubkal Peaks Travel",
  shortName: "Toubkal Peaks",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "info@toubkal-peaks.com",
  reservationsEmail: "reservations@toubkal-peaks.com",
  /** PayPal page for deposits; the amount differs per customer and is sent with the team's confirmation. */
  paypal: "https://paypal.me/OmarAitlmouden",
  /** Wise payment page for deposits (its QR code is public/brand/wise-qr.jpg). */
  wise: "https://wise.com/pay/me/omara1819",
  whatsapp: "+212670414623",
  whatsappDisplay: "+212 670 414 623",
  phones: ["+212 670 414 623"],
  /** Office address, as given by the owner. */
  address: { street: "Dr Aremd, Commune Asni", region: "El Haouz", postalCode: "42150", city: "Marrakech" },
  /** Rating shown on the Tripadvisor page, as read on 1 November 2026: update when it changes. */
  tripadvisorRating: { score: 5, count: 175 },
  /** Company profiles. A profile with an empty address is not shown (Tripadvisor: the company page). */
  social: {
    tripadvisor: "https://www.tripadvisor.co.uk/Attraction_Review-g293734-d6425612-Reviews-Toubkal_Peaks_Travel-Marrakech_Marrakech_Safi.html",
    facebook: "https://www.facebook.com/toubkalpeakstravel",
    instagram: "https://www.instagram.com/toubkalpeakstravel",
  },
  city: "Marrakech",
  country: "MA",
  /** Google Analytics 4 measurement ID (a public identifier, visible in every page that uses it). */
  analyticsId: "G-ZX1EVLC8C0",
  /** Cloudflare Turnstile site key (public by design; the secret key lives only in the API server's .env). */
  turnstileSiteKey: "0x4AAAAAAF4nTS03oQgVBnTU",
  riadUrl: "https://riad-berber-towers.com/",
  /** Moroccan company registration, as given by the owner. */
  registration: [
    { label: "RC", value: "52029" },
    { label: "P", value: "46417602" },
    { label: "IF", value: "40494420" },
    { label: "CNSS", value: "9119076" },
    { label: "ICE", value: "000114960000080" },
  ],
};

const CDN = "https://cdn.toubkal-peaks.com";

/** Photos uploaded to Cloudflare R2 (site/ prefix). Alt texts live in the dictionaries. */
export const photos = {
  village: { src: `${CDN}/site/aroumd-village.jpg`, width: 2000, height: 1333 },
  terrace: { src: `${CDN}/site/terrace-toubkal.jpg`, width: 1600, height: 1200 },
  mule: { src: `${CDN}/site/mule-trek.jpg`, width: 2000, height: 1125 },
  hikers: { src: `${CDN}/site/hikers-view.jpg`, width: 1400, height: 1050 },
  dunes: { src: `${CDN}/site/dunes-group.jpg`, width: 1600, height: 650 },
  souk: { src: `${CDN}/site/marrakech-souk.jpg`, width: 1600, height: 650 },
  camel: { src: `${CDN}/site/atlas-camel-ride.jpg`, width: 1600, height: 650 },
};

/** Brand files, hero footage and the contour texture, all on R2 (site/ prefix). */
export const media = {
  logo: { src: `${CDN}/site/brand/logo-horizontal.png`, width: 595, height: 128 },
  logoOnDark: { src: `${CDN}/site/brand/logo-horizontal-on-dark.png`, width: 595, height: 128 },
  ogImage: `${CDN}/site/brand/og-default.jpg`,
  // the logo's illustration as an app icon; served by the website itself (public/brand)
  icon: (size: 192 | 512) => `/brand/icon-${size}.png`,
  iconMaskable: "/brand/icon-maskable-512.png",
  heroVideo: `${CDN}/site/video/hero-toubkal.mp4`,
  heroPoster: `${CDN}/site/video/hero-toubkal-poster.jpg`,
  topo: `${CDN}/site/textures/topo.svg`,
  /** A guest's phone footage of a two-day Toubkal climb (vertical, 1 min 56 s, with sound). */
  climbVideo: `${CDN}/site/video/toubkal-climb.mp4`,
  climbPoster: `${CDN}/site/video/toubkal-climb-poster.jpg`,
};

/** Riad Berber Towers, from the riad's own website, in the order of the riad dictionary's gallery. */
export const riadPhotos = [
  photos.terrace.src,
  ...["riad-outside-day", "riad-courtyard", "riad-tea", "riad-room", "riad-dinner", "riad-night"].map((name) => `${CDN}/site/riad/${name}.jpg`),
];

/** Background photos of the page heroes (category hubs and pages without a photo of their own), on R2 (site/trips/). */
export const TRIPS = `${CDN}/site/trips`;
export const pageHeroes: Record<string, string> = {
  "treks": `${TRIPS}/o189-trekking-group-on-a-mountain-path.jpg`,
  "treks.toubkal": `${TRIPS}/o57-trekkers-on-the-snowy-slopes-below-toubkal.jpg`,
  "treks.atlas-valleys-villages": `${TRIPS}/av2-berber-village-on-green-slopes-below-the-high-atlas.jpg`,
  "treks.regional-treks": `${TRIPS}/av11-rocky-slopes-of-the-tassaout-valley-in-the-central-high-atla.jpg`,
  "sahara-desert-tours": `${TRIPS}/sa4-camel-caravan-crossing-the-erg-chebbi.jpg`,
  "morocco-tours": `${TRIPS}/fs1-the-fes-medina-at-sunset.jpg`,
  "day-trips-from-marrakech": `${TRIPS}/oz2-the-ouzoud-waterfalls-at-sunset.jpg`,
  "trips": `${TRIPS}/sa6-camel-caravan-on-the-merzouga-dunes-at-sunset.jpg`,
  "about": `${TRIPS}/o192-hikers-and-mules-on-a-rocky-atlas-trail.jpg`,
  "book": `${TRIPS}/im1-imlil-valley-and-the-toubkal-massif-under-clouds-high-atlas.jpg`,
  "contact": `${TRIPS}/im3-mint-tea-on-a-guesthouse-table-with-a-view-of-the-atlas-peak.jpg`,
};

/** Free Pexels photos for what the client has no photos of yet (sources: media/pexels/sources.txt in the client folder). */
const STOCK = `${CDN}/site/stock`;
export const stock = {
  saharaDunes: { src: `${STOCK}/sahara-dunes.jpg`, width: 1800, height: 1200 },
  saharaCaravan: { src: `${STOCK}/sahara-caravan-dusk.jpg`, width: 1200, height: 1767 },
  saharaCamels: { src: `${STOCK}/sahara-camels-sunset.jpg`, width: 1200, height: 1800 },
  fesSkyline: { src: `${STOCK}/fes-skyline.jpg`, width: 1200, height: 1200 },
  fesTanneries: { src: `${STOCK}/fes-tanneries.jpg`, width: 1800, height: 1200 },
  koutoubia: { src: `${STOCK}/marrakech-koutoubia.jpg`, width: 1200, height: 1800 },
  medinaAlley: { src: `${STOCK}/marrakech-alley.jpg`, width: 1200, height: 1600 },
  atlasValley: { src: `${STOCK}/atlas-valley-peaks.jpg`, width: 1800, height: 1350 },
  atlasSnow: { src: `${STOCK}/atlas-snow-peaks.jpg`, width: 1800, height: 1200 },
  imlilValley: { src: `${STOCK}/imlil-valley.jpg`, width: 1200, height: 1600 },
  oukaimeden: { src: `${STOCK}/oukaimeden-snow.jpg`, width: 2000, height: 1333 },
  atlasFoothills: { src: `${STOCK}/atlas-foothills-village.jpg`, width: 1800, height: 1175 },
  aitBenhaddou: { src: `${STOCK}/ait-benhaddou-kasbah.jpg`, width: 1800, height: 1200 },
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp.replace("+", "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** PayPal page for paying a deposit (the amount is agreed with each customer). */
export const depositLink = () => site.paypal;
