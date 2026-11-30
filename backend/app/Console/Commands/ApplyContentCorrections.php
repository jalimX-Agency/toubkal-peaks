<?php

namespace App\Console\Commands;

use App\Models\Tour;
use App\Models\TourTranslation;
use Illuminate\Console\Command;

class ApplyContentCorrections extends Command
{
    protected $signature = 'toubkal:apply-corrections
        {--file= : Corrections file (default: database/data/corrections/en.json)}
        {--locale= : Use database/data/corrections/{locale}.json (fr, es, de...) instead of --file}
        {--set= : Use database/data/corrections/{set}.json, a named set such as "typos"}
        {--dry-run : Report what would change without saving}';

    protected $description = 'Fix known errors in the imported tour content; a field is only replaced while it still holds the original text';

    public function handle(): int
    {
        $locale = $this->option('locale');
        if ($locale !== null && ! preg_match('/^[a-z]{2}$/', $locale)) {
            $this->error("Invalid locale: {$locale}");

            return self::FAILURE;
        }
        $file = $locale ? database_path("data/corrections/{$locale}.json") : ($this->option('file') ?: database_path('data/corrections/en.json'));
        if (! is_file($file)) {
            $this->error("File not found: {$file}");

            return self::FAILURE;
        }
        $set = $this->option('set');
        if ($set !== null) {
            $file = database_path('data/corrections/'.basename($set).'.json');
            if (! is_file($file)) {
                $this->error("File not found: {$file}");

                return self::FAILURE;
            }
        }
        $data = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
        $locale = $data['locale'] ?? config('locales.fallback');
        $tourIds = Tour::withTrashed()->pluck('id', 'legacy_wp_id');

        $counts = ['applied' => 0, 'already done' => 0, 'edited since (kept)' => 0, 'unknown tour' => 0];
        foreach ($data['corrections'] ?? [] as $c) {
            if (isset($c['replace'])) {
                $counts[$this->replaceText($c)]++;

                continue;
            }
            if ($c['field'] === 'prices') {
                $counts[$this->correctPrices($tourIds[$c['id']] ?? null, $c)]++;

                continue;
            }
            if ($c['field'] === 'settings') {
                $counts[$this->correctSettings($tourIds[$c['id']] ?? null, $c)]++;

                continue;
            }

            $translation = isset($tourIds[$c['id']])
                ? TourTranslation::where(['tour_id' => $tourIds[$c['id']], 'locale' => $locale])->first()
                : null;
            if ($translation === null) {
                $counts['unknown tour']++;

                continue;
            }

            $current = $translation->{$c['field']};
            if ($current == $c['after']) {
                $counts['already done']++;
            } elseif ($current == $c['before']) {
                $translation->{$c['field']} = $c['after'];
                $this->option('dry-run') || $translation->save();
                $counts['applied']++;
            } else {
                // Someone changed this field in the admin after the import: their version wins.
                $counts['edited since (kept)']++;
                $this->warn("Kept tour {$c['id']} {$c['field']}: edited since the import.");
            }
        }

        $this->table(array_keys($counts), [array_values($counts)]);

        return self::SUCCESS;
    }

    /**
     * A small fix inside a text field: each [wrong, right] pair is replaced wherever the wrong words still are, so the
     * rest of the field (including edits made in the admin) stays. The trip is named by its English address.
     */
    private function replaceText(array $c): string
    {
        $tourId = TourTranslation::where(['locale' => config('locales.fallback'), 'slug' => $c['en_slug']])->value('tour_id');
        $translation = $tourId ? TourTranslation::where(['tour_id' => $tourId, 'locale' => $c['locale']])->first() : null;
        if ($translation === null) {
            return 'unknown tour';
        }

        $changed = false;
        $fix = function ($value) use (&$fix, &$changed, $c) {
            if (is_array($value)) {
                return array_map($fix, $value);
            }
            if (! is_string($value)) {
                return $value;
            }
            foreach ($c['replace'] as [$wrong, $right]) {
                if (str_contains($value, $wrong)) {
                    $value = str_replace($wrong, $right, $value);
                    $changed = true;
                }
            }

            return $value;
        };
        $new = $fix($translation->{$c['field']});
        if (! $changed) {
            $this->line("Nothing to change: {$c['locale']} {$c['en_slug']} {$c['field']}");

            return 'already done';
        }
        $translation->{$c['field']} = $new;
        $this->option('dry-run') || $translation->save();

        return 'applied';
    }

    /**
     * Trip settings shared by every language (difficulty, highest altitude, duration), as in the admin's
     * Settings tab. Same rule as the texts: replaced only while they still hold the "before" values.
     */
    private function correctSettings(?int $tourId, array $c): string
    {
        $tour = $tourId ? Tour::withTrashed()->find($tourId) : null;
        if ($tour === null) {
            return 'unknown tour';
        }

        $keys = array_values(array_intersect(array_keys($c['after']), ['difficulty', 'max_altitude_m', 'duration_days', 'duration_nights']));
        $current = $tour->only($keys);
        if ($current == array_intersect_key($c['after'], array_flip($keys))) {
            return 'already done';
        }
        if ($current != array_intersect_key($c['before'], array_flip($keys))) {
            $this->warn("Kept tour {$c['id']} settings: edited since the import.");

            return 'edited since (kept)';
        }
        $tour->fill(array_intersect_key($c['after'], array_flip($keys)));
        $this->option('dry-run') || $tour->save();

        return 'applied';
    }

    /**
     * Price tiers as [people from, people to, price per person] rows. Replaced only while they still match
     * "before"; the tour is then marked as price-checked, like a save in the admin.
     */
    private function correctPrices(?int $tourId, array $c): string
    {
        $tour = $tourId ? Tour::withTrashed()->with('prices')->find($tourId) : null;
        if ($tour === null) {
            return 'unknown tour';
        }

        $rows = fn ($prices) => $prices->sortBy('min_pax')->map(fn ($p) => [(int) $p->min_pax, $p->max_pax === null ? null : (int) $p->max_pax, (float) $p->price_per_person])->values()->all();
        $current = $rows($tour->prices);
        if ($current == $c['after']) {
            return 'already done';
        }
        if ($current != $c['before']) {
            $this->warn("Kept tour {$c['id']} prices: edited since the import.");

            return 'edited since (kept)';
        }
        if (! $this->option('dry-run')) {
            $tour->prices()->delete();
            foreach ($c['after'] as [$min, $max, $price]) {
                $tour->prices()->create(['min_pax' => $min, 'max_pax' => $max, 'price_per_person' => $price]);
            }
            $tour->update(['price_reviewed_at' => now()]);
        }

        return 'applied';
    }
}
