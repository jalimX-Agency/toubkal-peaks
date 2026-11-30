<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Tour;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TripLanguageSwitchTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_address_of_one_language_finds_the_trip_in_another(): void
    {
        $this->seed();
        $tour = Tour::create(['category_id' => Category::query()->value('id'), 'status' => 'published', 'published_at' => now(), 'price_mode' => 'on_request', 'currency' => 'EUR', 'price_basis' => 'per_person']);
        foreach (['en' => 'ouirgane-valley-day-trip', 'it' => 'gita-valle-di-ouirgane', 'fr' => 'vallee-ouirgane'] as $locale => $slug) {
            $tour->translations()->create(['locale' => $locale, 'slug' => $slug, 'title' => $slug, 'translation_status' => 'machine']);
        }

        // what the language switcher asks for: the Italian address, in English or French
        foreach (['en' => 'ouirgane-valley-day-trip', 'fr' => 'vallee-ouirgane'] as $locale => $own) {
            $this->getJson("/api/v1/tours/gita-valle-di-ouirgane?locale={$locale}")->assertOk()
                ->assertJsonPath('data.slug', $own)->assertJsonPath('data.title', $own);
        }
        $this->getJson('/api/v1/tours/no-such-trip?locale=en')->assertNotFound();
    }
}
