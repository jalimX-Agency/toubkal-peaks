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

type Entry = { url: string; lastModified?: string; changeFrequency: "weekly" | "monthly"; priority: number; languages: Record<string, string> };

const url = (lang: Locale, path: string) => `${site.url}${localePath(lang, path)}`;
const everyLanguage = (path: (lang: Locale) => string) => Object.fromEntries(locales.map((l) => [l, url(l, path(l))]));

/** The versions of one trip or article, each with its other languages. */
function versions(entries: SitemapEntry[], priority: number): Entry[] {
  const groups = new Map<string, SitemapEntry[]>();
  for (const entry of entries) groups.set(entry.key, [...(groups.get(entry.key) ?? []), entry]);
  return [...groups.values()].flatMap((group) => {
    const languages = Object.fromEntries(group.map((e) => [e.locale, url(e.locale as Locale, e.path)]));
    return group.map((e) => ({
      url: url(e.locale as Locale, e.path),
      lastModified: e.updated ?? undefined,
      changeFrequency: "monthly" as const,
      priority,
      languages,
    }));
  });
}

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function toXml(entry: Entry): string {
  return [
    "<url>",
    `<loc>${escapeXml(entry.url)}</loc>`,
    ...Object.entries(entry.languages).map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}" />`),
    ...(entry.lastModified ? [`<lastmod>${escapeXml(entry.lastModified)}</lastmod>`] : []),
    `<changefreq>${entry.changeFrequency}</changefreq>`,
    `<priority>${entry.priority}</priority>`,
    "</url>",
  ].join("\n");
}

/**
 * Every public page in every language, each with its other-language versions (hreflang). A trip or an article is
 * listed in a language only once it is translated: until then that address shows the English text and points search
 * engines to the English page.
 *
 * A plain route handler, not Next.js' sitemap.ts file: Vercel serves that one as a file of the build, so a new
 * article stayed out of it until the next deployment. This one is refreshed by its cache tags, like llms.txt.
 */
export async function GET() {
  const { trips, articles } = await getSitemapEntries(locales);
  const fixed = [...PAGES, ...HUBS.map((h) => ({ path: `/${h.path}`, priority: 0.8 }))].flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: url(lang, path),
      changeFrequency: "weekly" as const,
      priority,
      languages: everyLanguage(() => path),
    })),
  );
  const entries = [...fixed, ...versions(trips, 0.7), ...versions(articles, 0.6)];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries.map(toXml),
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
