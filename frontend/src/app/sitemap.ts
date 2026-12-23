import type { MetadataRoute } from "next";
import { localePath, locales, type Locale } from "@/i18n/config";
import { activities } from "@/content/activities";
import { destinations } from "@/content/destinations";
import { getSitemapEntries, type SitemapEntry } from "@/lib/api";
import { HUBS } from "@/lib/hubs";
import { site } from "@/lib/site";

/** Pages that exist in every language, with how much they matter for search. */
const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/trips", priority: 0.9 },
  { path: "/book", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
  { path: "/destinations", priority: 0.7 },
  { path: "/toubkal-guide", priority: 0.8 },
  { path: "/blog", priority: 0.7 },
  ...destinations.map((d) => ({ path: `/destinations/${d.slug}`, priority: 0.7 })),
  ...activities.map((a) => ({ path: `/activities/${a.slug}`, priority: 0.6 })),
];

const url = (lang: Locale, path: string) => `${site.url}${localePath(lang, path)}`;
const everyLanguage = (path: (lang: Locale) => string) => Object.fromEntries(locales.map((l) => [l, url(l, path(l))]));

/** The versions of one trip or article, each with its other languages. */
function versions(entries: SitemapEntry[], priority: number): MetadataRoute.Sitemap {
  const groups = new Map<string, SitemapEntry[]>();
  for (const entry of entries) groups.set(entry.key, [...(groups.get(entry.key) ?? []), entry]);
  return [...groups.values()].flatMap((group) => {
    const languages = Object.fromEntries(group.map((e) => [e.locale, url(e.locale as Locale, e.path)]));
    return group.map((e) => ({
      url: url(e.locale as Locale, e.path),
      lastModified: e.updated ?? undefined,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}

/**
 * Every public page in every language, each with its other-language versions (hreflang). A trip or an article is
 * listed in a language only once it is translated: until then that address shows the English text and points search
 * engines to the English page.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { trips, articles } = await getSitemapEntries(locales);
  const fixed = [...PAGES, ...HUBS.map((h) => ({ path: `/${h.path}`, priority: 0.8 }))].flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: url(lang, path),
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages: everyLanguage(() => path) },
    })),
  );
  return [...fixed, ...versions(trips, 0.7), ...versions(articles, 0.6)];
}
