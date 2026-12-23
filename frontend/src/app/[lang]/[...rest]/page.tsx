import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HubPage } from "@/components/hub/HubPage";
import { TripPage } from "@/components/trip/TripPage";
import { hasLocale, localePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getRedirects, getTour, getTours } from "@/lib/api";
import { HUBS, hubByPath } from "@/lib/hubs";
import { tripDescription, tripTitle } from "@/lib/seo";
import { media, pageHeroes } from "@/lib/site";

// Hubs are prerendered; each trip renders on its first request, then stays cached.
export const instant = false;

/**
 * Every page below the language root that comes from the catalogue: category hubs (/treks, /treks/toubkal, ...)
 * and trips (/treks/toubkal/2-days-mount-toubkal-trek). Anything else answers 404 inside the site layout.
 *
 * Only the hubs are built ahead: prerendering the ~240 trip pages in every language made a build send hundreds
 * of API requests in a minute, and the host answers bursts with 429. A trip page is built by its first visitor
 * (one or two API calls) and then served from the cache like the others.
 */
export async function generateStaticParams() {
  return locales.flatMap((lang) => HUBS.map((h) => ({ lang, rest: h.path.split("/") })));
}

/** The address as the redirects table stores it: lower case, language prefix except English, slashes around. */
function oldPath(lang: Locale, rest: string[]) {
  const decode = (part: string) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part; // a malformed address simply matches nothing (404)
    }
  };
  const path = rest.map(decode).join("/").toLowerCase();
  return `${lang === "en" ? "" : `/${lang}`}/${path}/`;
}

async function resolve(lang: Locale, rest: string[]) {
  const path = rest.join("/");
  const hub = hubByPath(path);
  if (hub) return { kind: "hub" as const, hub, path };
  if (rest.length < 2) return null;
  const tour = await getTour(rest[rest.length - 1], lang);
  return tour ? { kind: "tour" as const, tour, path } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[...rest]">): Promise<Metadata> {
  const { lang, rest } = await params;
  if (!hasLocale(lang)) return {};
  const [dict, page] = await Promise.all([getDictionary(lang), resolve(lang, rest)]);
  if (!page) return {};

  if (page.kind === "hub") {
    const { title, intro } = dict.hubs[page.hub.key];
    return {
      title,
      description: intro,
      alternates: {
        canonical: localePath(lang, page.hub.path),
        languages: { ...Object.fromEntries(locales.map((l) => [l, localePath(l, page.hub.path)])), "x-default": localePath("en", page.hub.path) },
      },
      openGraph: { title, description: intro, url: localePath(lang, page.hub.path), images: [pageHeroes[page.hub.key] ?? media.ogImage] },
    };
  }

  const { tour } = page;
  // until a trip is translated, the other languages show the English text: point search engines at the English page
  const canonical = localePath(tour.locale === lang ? lang : "en", tour.path);
  const description = tripDescription(tour, lang, dict.trip);
  const addresses = Object.fromEntries(tour.alternates.filter((a) => hasLocale(a.locale)).map((a) => [a.locale, localePath(a.locale as Locale, a.path)]));
  return {
    title: { absolute: tripTitle(tour.seo.title) },
    description,
    alternates: {
      canonical,
      languages: addresses.en ? { ...addresses, "x-default": addresses.en } : addresses,
    },
    openGraph: {
      title: tour.title,
      description,
      url: canonical,
      images: tour.images.hero ? [{ url: tour.images.hero.url, alt: tour.images.hero.alt || tour.title }] : undefined,
    },
  };
}

export default async function CataloguePage({ params }: PageProps<"/[lang]/[...rest]">) {
  const { lang, rest } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, page] = await Promise.all([getDictionary(lang), resolve(lang, rest)]);
  if (!page) {
    // an old address (the previous WordPress site, a slug renamed in the admin) goes to its new page
    const to = (await getRedirects())[oldPath(lang, rest)];
    if (to) permanentRedirect(to === "/" ? to : to.replace(/\/+$/, ""));
    notFound();
  }

  if (page.kind === "hub") {
    const tours = await getTours({ locale: lang, category: page.hub.key, perPage: 60 });
    return <HubPage hub={page.hub} lang={lang} dict={dict} tours={tours.data} />;
  }

  // a trip reached through an old or wrong category path goes to its real address
  if (page.tour.path !== page.path) permanentRedirect(localePath(lang, page.tour.path));
  return <TripPage tour={page.tour} lang={lang} dict={dict} />;
}
