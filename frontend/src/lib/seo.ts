import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import type { TourDetail } from "@/lib/types";

const DESCRIPTION_MAX = 158;
const TITLE_MAX = 65;
const BRAND_SUFFIX = ` | ${site.shortName}`;

/** Shared identity of the company in the structured data: every page points to the same organisation. */
export const ORGANIZATION_ID = `${site.url}/#organization`;

/** The office is in the village of Aremd (commune of Asni), not in the city of Marrakech. */
export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: "Asni",
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.country,
};

/** Cuts at the end of a sentence when one ends late enough, otherwise at a word, never in the middle of one. */
export function shorten(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "));
  if (sentence >= max * 0.55) return cut.slice(0, sentence + 1);
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:–—-]+$/, "")}…`;
}

/** Notes of the programme ("Transfer: 1.5 hrs", "Meals: Dinner", "- -") say nothing about the trip. */
const isProse = (s: string) => s.length >= 60 && !/^[\s\-–•]/.test(s) && !/^[^.!?]{1,30}:\s/.test(s);

/**
 * What a search result says about a trip: the team's own description if there is one, otherwise the summary, the
 * highlights or the first real sentence of the programme, always ending with the starting price.
 */
export function tripDescription(tour: TourDetail, lang: Locale, trip: Dictionary["trip"]): string {
  if (tour.seo.custom) return tour.seo.description;
  const { mode, from_price, currency } = tour.pricing;
  const price = mode === "tiers" && from_price ? ` ${trip.priceFrom} ${formatPrice(from_price, currency, lang)} ${trip.perPerson}.` : "";
  const room = DESCRIPTION_MAX - price.length;
  const prose = [tour.summary ?? "", ...tour.itinerary.flatMap((d) => d.body)].map((s) => s.trim());
  const highlights = tour.highlights.map((h) => h.replace(/[.;,\s]+$/, "")).filter((h) => h.length < 90).slice(0, 4).join(", ");
  const base = isProse(prose[0]) ? prose[0] : highlights.length >= 60 ? `${tour.title}: ${highlights}` : prose.find(isProse) ?? (highlights ? `${tour.title}: ${highlights}` : tour.title);
  const text = shorten(base, room);
  return `${text}${/[.!?…]$/.test(text) ? "" : "."}${price}`;
}

/** The brand is left out when it would only push the end of a long title out of the search result. */
export const tripTitle = (title: string) =>
  title.length > TITLE_MAX && title.endsWith(BRAND_SUFFIX) ? title.slice(0, -BRAND_SUFFIX.length) : title;
