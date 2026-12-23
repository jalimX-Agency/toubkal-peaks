import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TourCard } from "@/components/TourCard";
import { CtaBand } from "@/components/home/CtaBand";
import { TopoHero } from "@/components/home/TopoHero";
import { Faq } from "@/components/home/Faq";
import { Guides } from "@/components/home/Guides";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Pillars, type PillarKey } from "@/components/home/Pillars";
import { Seasons } from "@/components/home/Seasons";
import { ClimbVideo } from "@/components/home/ClimbVideo";
import { TripadvisorBand } from "@/components/home/TripadvisorBand";
import { RiadBand } from "@/components/home/RiadBand";
import { ToubkalFeature } from "@/components/home/ToubkalFeature";
import { Testimonials } from "@/components/home/Testimonials";
import { TourExplorer } from "@/components/home/TourExplorer";
import { TrustStrip } from "@/components/home/TrustStrip";
import { hasLocale, localePath, locales } from "@/i18n/config";
import { explore } from "@/content/explore";
import { getDictionary } from "@/i18n/get-dictionary";
import { getReviews, getTeam, getTours } from "@/lib/api";
import { ORGANIZATION_ID, POSTAL_ADDRESS } from "@/lib/seo";
import { media, site } from "@/lib/site";
import type { TourCard as Tour } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: { absolute: dict.meta.homeTitle },
    description: dict.meta.homeDescription,
    alternates: {
      canonical: localePath(lang, "/"),
      languages: { ...Object.fromEntries(locales.map((l) => [l, localePath(l, "/")])), "x-default": "/" },
    },
    openGraph: { title: dict.meta.homeTitle, description: dict.meta.homeDescription, locale: lang, url: localePath(lang, "/"), images: [{ url: media.ogImage, width: 1200, height: 630, alt: site.name }] },
  };
}

function pillarOf(tour: Tour): PillarKey {
  const key = tour.category.key;
  if (key.startsWith("treks")) return "treks";
  if (key === "sahara-desert-tours") return "sahara";
  if (key === "day-trips-from-marrakech") return "dayTrips";
  return "cities";
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, tours, reviews, team] = await Promise.all([getDictionary(lang), getTours({ locale: lang, perPage: 100 }), getReviews(6), getTeam(lang)]);

  // the Toubkal section: how many climbs, and the lowest "from" price among them
  const toubkal = tours.data.filter((t) => t.categories.includes("treks.toubkal"));
  const priced = toubkal.filter((t) => t.price_mode === "tiers" && t.from_price !== null).sort((a, b) => a.from_price! - b.from_price!);
  const toubkalFrom = priced[0] ? { amount: priced[0].from_price!, currency: priced[0].currency } : null;

  const counts: Record<PillarKey, number> = { treks: 0, sahara: 0, cities: 0, dayTrips: 0 };
  for (const tour of tours.data) counts[pillarOf(tour)]++;

  const cards = Object.fromEntries(tours.data.map((tour) => [tour.id, <TourCard key={tour.id} tour={tour} lang={lang} dict={dict.tours} />]));

  const organization = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": ORGANIZATION_ID,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}${media.icon(512)}`,
    image: media.ogImage,
    email: site.email,
    telephone: site.phones[0],
    description: dict.meta.homeDescription,
    address: POSTAL_ADDRESS,
    areaServed: "Morocco",
    sameAs: Object.values(site.social).filter(Boolean),
    knowsLanguage: locales,
    ...(reviews.summary.count > 0 && reviews.summary.average
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.summary.average, reviewCount: reviews.summary.count } }
      : {}),
  };

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, alternateName: site.shortName, url: site.url, inLanguage: locales, publisher: { "@id": ORGANIZATION_ID } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]).replace(/</g, "\\u003c") }} />
      <TopoHero lang={lang} dict={dict.hero} camps={dict.ruler.camps} />
      <TrustStrip dict={dict.trust} tripCount={tours.data.length} />
      <Pillars lang={lang} dict={dict.pillars} counts={counts} />
      {/* hidden rather than empty if the API cannot be reached */}
      {tours.data.length > 0 && (
        <TourExplorer
          lang={lang}
          dict={dict.tours}
          tours={tours.data.map(({ id, category, categories, is_featured }) => ({ id, category, categories, is_featured }))}
          cards={cards}
        />
      )}
      <HowItWorks dict={dict.steps} />
      <ToubkalFeature lang={lang} dict={dict.toubkal} count={toubkal.length} fromPrice={toubkalFrom} guideLabel={explore[lang].guideLink} />
      <ClimbVideo lang={lang} dict={dict.climbVideo} />
      <RiadBand dict={dict.riad} />
      <Seasons dict={dict.seasons} />
      <Guides lang={lang} dict={dict.guides} members={team} />
      <Testimonials dict={dict.reviews} reviews={reviews.data} summary={reviews.summary} />
      <TripadvisorBand lang={lang} dict={dict.reviews.tripadvisor} />
      <Faq dict={dict.faq} />
      <CtaBand lang={lang} dict={dict.cta} message={dict.whatsapp.message} />
    </>
  );
}
