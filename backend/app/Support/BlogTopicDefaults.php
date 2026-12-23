<?php

namespace App\Support;

/**
 * The first blog calendar: questions people type in Google before booking (taken from the site's own Search Console
 * data), each with trips or guides on the site to send them to. Order matters: the weekly task takes the first one left.
 */
final class BlogTopicDefaults
{
    /** @return list<array{slug: string, title: string, category: string, notes: string}> */
    public static function all(): array
    {
        $rows = [
            ['how-much-does-it-cost-to-climb-mount-toubkal', 'How much does it cost to climb Mount Toubkal?', 'toubkal', 'Use only the prices shown on our own Toubkal trip pages, by group size, and say what they include. Explain what makes the price change. No invented figures for guides, refuge or permits.'],
            ['climbing-mount-toubkal-in-winter', 'Climbing Mount Toubkal in winter: snow, equipment and safety', 'toubkal', 'December to March. Crampons, ice axe, short days, avalanche and weather decisions left to the guide. Link the Toubkal treks and the best-time article.'],
            ['skiing-in-morocco', 'Skiing in Morocco: Oukaimeden and ski touring around Toubkal', 'atlas', 'People ask whether you can ski in Morocco at all. Season, snow reliability, resort versus ski touring. Link the skiing activity page and the 8-day ski trip.'],
            ['2-day-or-3-day-mount-toubkal-trek', '2-day or 3-day Mount Toubkal trek: which should you choose?', 'toubkal', 'Direct comparison table: hours of walking, acclimatisation, who each suits, price from our pages.'],
            ['ourika-valley-day-trip-from-marrakech', 'Ourika Valley day trip from Marrakech: what to see and how to plan it', 'atlas', 'Hour-by-hour day. Must not repeat the Ourika destination page: link to it. Link both Ourika day trips.'],
            ['do-you-need-a-guide-to-climb-mount-toubkal', 'Do you need a guide to climb Mount Toubkal?', 'toubkal', 'Yes, a licensed guide is required. Explain the checks, what a guide does, how to recognise a licensed one. Check the current rule in a reliable source.'],
            ['how-fit-do-you-need-to-be-to-climb-toubkal', 'How fit do you need to be to climb Mount Toubkal?', 'toubkal', 'Simple self-test and an 8-week preparation plan. No medical advice: send people with a health condition to their doctor.'],
            ['imlil-day-trip-from-marrakech', 'Imlil day trip from Marrakech: how to get there and what to do', 'atlas', 'Transport options, walks by level, lunch. Link the Imlil destination page and the Imlil and Toubkal National Park day trips.'],
            ['mount-toubkal-packing-list', 'Mount Toubkal packing list: summer and winter', 'toubkal', 'Two lists. Take the equipment lists from our Toubkal trip pages. Mention that crampons, ice axe and helmet can be arranged as the trip pages say.'],
            ['trekking-berber-villages-high-atlas', 'Trekking between Berber villages in the High Atlas', 'atlas', 'Search: villages berberes haut atlas, berber villages trek. What the walking, nights and meals are like. Link the Atlas valleys treks (2, 3, 4 and 6 days).'],
            ['merzouga-or-erg-chegaga', 'Merzouga or Erg Chegaga: which Sahara dunes should you choose?', 'desert', 'Comparison table: distance from Marrakech, days needed, access, crowds. Link both destination pages and desert trips.'],
            ['altitude-sickness-on-mount-toubkal', 'Altitude on Mount Toubkal: symptoms and how to prevent them', 'toubkal', 'Cautious and sourced (health authority). Never give doses or drug advice. Three days versus two.'],
            ['ait-benhaddou-day-trip-from-marrakech', 'Ait Benhaddou and Ouarzazate in one day from Marrakech: is it worth it?', 'cities', 'Honest about the hours on the road. Alternative: stop there on a desert trip.'],
            ['jbel-saghro-trek-guide', 'Jbel Saghro trek: the best winter hike in Morocco', 'atlas', 'We already rank around position 10 for jbel saghro. Season October to April, terrain, itinerary from our 7-day trip.'],
            ['azzaden-valley-trek', 'Azzaden Valley: the quiet trek next to Toubkal', 'atlas', 'We rank near the first page for azzaden valley trek. Route, passes, villages. Link the 2-day trek and the longer ones that cross it.'],
            ['fes-to-marrakech-through-the-desert', 'From Fes to Marrakech through the desert: 2, 3 or 4 days?', 'desert', 'Comparison of the three durations we offer, stops, driving hours.'],
            ['mgoun-summit-trek-guide', 'M\'Goun: how to climb Morocco\'s other 4,000 m summit', 'atlas', 'Season, difficulty compared with Toubkal, the Ait Bougmez valley approach.'],
            ['best-time-to-visit-the-sahara-in-morocco', 'Best time to visit the Sahara in Morocco: month by month', 'desert', 'Month calendar. Same model as our best-time-to-climb-Toubkal article, which is the best performing page of the site.'],
            ['ouirgane-valley-guide', 'Ouirgane: walks, lake and villages an hour from Marrakech', 'atlas', 'We rank around position 11 for ouirgane valley. Altitude, walks, day trip or overnight.'],
            ['10-days-in-morocco-itinerary', '10 days in Morocco: three itineraries that work', 'practical', 'Built only from our 9 to 12-day tours. Who each suits. Driving hours stated honestly.'],
            ['ait-bougmez-happy-valley-guide', 'Ait Bougmez, the Happy Valley: what to see and how to trek there', 'atlas', 'We rank on the first page for happy valley morocco.'],
            ['morocco-with-children', 'Morocco with children: easy walks, desert nights and pace', 'practical', 'Ages, driving hours, day trips that suit families, the 13-day family tour.'],
            ['roses-valley-trek-when-to-go', 'Valley of Roses in Morocco: when it blooms and how to trek there', 'atlas', 'Bloom usually in spring: check a source and stay cautious. Link the 6-day trek.'],
            ['jbel-sirwa-trek-guide', 'Jbel Sirwa: trekking a volcano between the Atlas and the Anti-Atlas', 'atlas', 'We rank around position 10 for jbel sirwa. Season, terrain, 7-day trip.'],
            ['ouzoud-waterfalls-day-trip-from-marrakech', 'Ouzoud waterfalls from Marrakech: how to plan the day', 'practical', 'Distance, walk, when to go. Compare honestly with Ourika.'],
            ['chefchaouen-fes-and-the-north-of-morocco', 'Northern Morocco: Chefchaouen, Fes and Tangier in one trip', 'cities', 'Link the northern Morocco tour and the tour from Tangier.'],
        ];

        return array_map(fn (array $r) => array_combine(['slug', 'title', 'category', 'notes'], $r), $rows);
    }
}
