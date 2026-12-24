import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/Analytics";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { SocialLinks } from "@/components/SocialLinks";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { destinationBySlug } from "@/content/destinations";
import { explore } from "@/content/explore";
import { KEEP } from "@/lib/api";
import { depositLink, media, site, whatsappLink } from "@/lib/site";

/**
 * The current year, cached: reading the clock directly would make the whole footer dynamic. The footer is on every
 * page, and a page refreshes as often as its shortest-lived part: a daily year rewrote the whole site every day.
 */
async function currentYear() {
  "use cache";
  cacheLife(KEEP);
  return new Date().getFullYear();
}

export async function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = await currentYear();
  const href = (path: string) => localePath(lang, path);
  const trips = [
    { label: dict.nav.trips, path: "/trips" },
    { label: dict.pillars.items.treks.name, path: "/treks" },
    { label: dict.hubs["treks.toubkal"].title, path: "/treks/toubkal" },
    { label: dict.hubs["treks.atlas-valleys-villages"].title, path: "/treks/atlas-valleys-villages" },
    { label: dict.hubs["treks.regional-treks"].title, path: "/treks/regional-treks" },
    { label: dict.pillars.items.sahara.name, path: "/sahara-desert-tours" },
    { label: dict.pillars.items.cities.name, path: "/morocco-tours" },
    { label: dict.pillars.items.dayTrips.name, path: "/day-trips-from-marrakech" },
  ];
  const words = explore[lang];
  const places = [
    { label: words.destinations, path: "/destinations" },
    { label: words.guideLink, path: "/toubkal-guide" },
    { label: dict.blog.nav, path: "/blog" },
    ...["marrakech", "imlil", "merzouga", "essaouira", "fes"].map((slug) => ({ label: destinationBySlug(slug)!.text[lang].name, path: `/destinations/${slug}` })),
    { label: words.activities, path: "/destinations#activities" },
  ];
  const linkClass = "text-white/75 transition-colors hover:text-gold-light";

  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.07]" style={{ backgroundImage: `url(${media.topo})` }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 md:px-8 md:py-16 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-3">
          <Image src={media.logoOnDark.src} alt={site.name} width={595} height={128} className="h-12 w-auto" />
          <p className="mt-5 max-w-xs text-white/70">{dict.footer.tagline}</p>
          <LocaleSwitcher current={lang} label={dict.nav.language} tone="light" className="mt-6 -ml-1.5" />
        </div>

        <nav aria-label={dict.footer.trips} className="lg:col-span-3">
          <p className="eyebrow !text-gold-light">{dict.footer.trips}</p>
          <ul className="mt-4 space-y-2.5">
            {trips.map((l) => (
              <li key={l.path}>
                <Link href={href(l.path)} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={words.eyebrow} className="lg:col-span-2">
          <p className="eyebrow !text-gold-light">{words.eyebrow}</p>
          <ul className="mt-4 space-y-2.5">
            {places.map((l) => (
              <li key={l.path}>
                <Link href={href(l.path)} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="eyebrow !text-gold-light">{dict.footer.contact}</p>
          <ul className="mt-4 space-y-3">
            <li>
              <span className="block text-xs uppercase tracking-wider text-white/45">{dict.footer.phone}</span>
              {site.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className={`${linkClass} block`}>
                  {phone}
                </a>
              ))}
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-white/45">{dict.footer.email}</span>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-white/45">{dict.footer.reservations}</span>
              <a href={`mailto:${site.reservationsEmail}`} className={linkClass}>
                {site.reservationsEmail}
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-white/45">{dict.footer.deposit}</span>
              <a href={depositLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {dict.footer.depositLink}
              </a>
              <a href={site.wise} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-1 block`}>
                {dict.footer.wiseLink}
              </a>
            </li>
            <li>
              <a href={whatsappLink(dict.whatsapp.message)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-white/45">{dict.footer.address}</span>
              <address className="not-italic text-white/75">
                {site.address.street}, {site.address.region}
                <br />
                {site.address.postalCode} {dict.footer.basedIn}
              </address>
            </li>
            <li>
              <SocialLinks />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mono mx-auto max-w-7xl px-4 pt-5 text-xs leading-relaxed text-white/45 md:px-8">
          <span className="uppercase tracking-wider">{dict.footer.registration}</span> · {site.registration.filter((r) => r.label !== "ICE").map((r) => `${r.label} ${r.value}`).join(" · ")}
        </p>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-white/55 md:px-8">
          <span>
            © {year} {site.name}. {dict.footer.rights}
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href={href("/about")} className="transition-colors hover:text-white">
              {dict.nav.about}
            </Link>
            <Link href={href("/legal-notice")} className="transition-colors hover:text-white">
              {dict.footer.legal}
            </Link>
            <Link href={href("/privacy-policy")} className="transition-colors hover:text-white">
              {dict.footer.privacy}
            </Link>
            <CookieSettingsButton label={dict.cookies.settings} className="transition-colors hover:text-white" />
          </span>
        </div>
      </div>
    </footer>
  );
}
