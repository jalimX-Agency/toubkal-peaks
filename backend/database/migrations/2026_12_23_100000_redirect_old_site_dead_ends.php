<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Addresses Google Search Console still reports as missing (December 2026): old WordPress pages without a redirect, and
 * redirects that led to trips which are no longer online. Each goes to the closest page. If one of those trips is put
 * back online, its own address works again by itself: redirects are only read when no page matches.
 */
return new class extends Migration
{
    private const NOTE = 'Missing page reported by Search Console, December 2026';

    private const VILLAGES = '/treks/atlas-valleys-villages';

    private const REGIONAL = '/treks/regional-treks';

    private const SKI = '/treks/regional-treks/8-days-skiing-in-moroccos-high-atlas';

    private const SAGHRO = '/treks/regional-treks/7-days-jbel-saghro-trekking-moroccos-rugged-desert-mountains';

    private const TOUBKAL_WEEK = '/treks/toubkal/7-days-berber-heartland-toubkal-summit-trek';

    private const OUIRGANE = '/treks/atlas-valleys-villages/2-days-ouirgane-valley-hike-guest-house-stay';

    private const RIAD_NIGHTS = '/treks/atlas-valleys-villages/4-days-atlas-mountains-hike-by-day-berber-riad-by-night';

    private const FOUR_VILLAGES = '/treks/atlas-valleys-villages/4-days-berber-villages-trek-atlas';

    private const REDIRECTS = [
        // led to trips that are offline now
        '/chefchaouen-trek/' => self::REGIONAL,
        '/4-days-discovery-amizmiz-villages/' => self::VILLAGES,
        '/amizmiz-to-ouirgane-hike/' => self::VILLAGES,
        '/trekking-in-morocco/discovery-amazmiz-trek/' => self::VILLAGES,
        '/tinmel-mosque-12-century/' => '/day-trips-from-marrakech',
        '/day-trips-from-marrakech/tinmel-mosque-a-12th-century-almohad-treasure/' => '/day-trips-from-marrakech',
        '/fr/day-trips-from-marrakech/mosquee-de-tinmel-tresor-almohade-du-12e-siecle/' => '/fr/day-trips-from-marrakech',
        '/es/day-trips-from-marrakech/mezquita-de-tinmel-tesoro-almohade-del-siglo-xii/' => '/es/day-trips-from-marrakech',
        '/de/day-trips-from-marrakech/moschee-von-tinmel-almohaden-schatz-aus-dem-12-jahrhundert/' => '/de/day-trips-from-marrakech',
        // old pages that never had a redirect
        '/8-days-skiing-tour/' => self::SKI,
        '/8-ski-touring-adventure-in-toubkal-high-atlas/' => self::SKI,
        '/8-days-ski-touring-adventure-in-morocco-high-atlas/' => self::SKI,
        '/7-days-mgoun-summit-trek/' => '/treks/regional-treks/7-days-mount-mgoun-summit-trek',
        '/6-days-oukaimeden-trek/' => self::VILLAGES,
        '/5-days-atlas-lodges/' => '/treks/toubkal/5-days-atlas-mountains-lodges-trek',
        '/7-days-atlas-toubkal-circle/' => self::TOUBKAL_WEEK,
        '/5-days-dades-trek/' => '/treks/regional-treks/5-days-dades-valley-trek',
        '/4-days-atlas-berber-villages-trek/' => self::FOUR_VILLAGES,
        '/berber-villages-trek-atlas-4-days/' => self::FOUR_VILLAGES,
        '/3-days-hike-by-day-berber-riad-by-night/' => self::RIAD_NIGHTS,
        '/4-days-fes-to-marrakech/' => '/sahara-desert-tours/4-days-sahara-desert-trip-from-fes-to-marrakech',
        '/ouirgane-valley/' => self::OUIRGANE,
        '/2-days-atlas-mountain-1-night-ouirgane-valley-hike-from-marrakech/' => self::OUIRGANE,
        '/6-days-jbel-sirwa-trek/' => '/treks/regional-treks/7-days-jbel-sirwa-trek',
        '/azzaden-valley-trek-2-days/' => '/treks/atlas-valleys-villages/2-days-azzaden-valley-trek',
        '/10-day-morocco-highlights-cities-sahara-atlantic-coast/' => '/morocco-tours/10-days-morocco-highlights-cities-sahara-atlantic-coast',
        '/5-days-happy-valley-program/' => '/treks/regional-treks/5-days-ait-bougmez-happy-valley-trek',
        '/jebel-saghro-trekking/' => self::SAGHRO,
        '/jebel-saghro-trekking-7-days/' => self::SAGHRO,
        '/jbel-saghro/' => self::SAGHRO,
        '/2-days-amazing-hike/' => self::VILLAGES,
        '/desert/' => '/sahara-desert-tours',
    ];

    public function up(): void
    {
        foreach (self::REDIRECTS as $from => $to) {
            DB::table('redirects')->updateOrInsert(
                ['from_path' => $from],
                ['to_path' => $to, 'status_code' => 301, 'is_active' => true, 'notes' => self::NOTE, 'updated_at' => now(), 'created_at' => now()],
            );
        }
        cache()->forget('api.redirects.v1');
    }

    public function down(): void
    {
        DB::table('redirects')->where('notes', self::NOTE)->delete();
        cache()->forget('api.redirects.v1');
    }
};
