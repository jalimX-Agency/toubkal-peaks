<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Tour;
use App\Support\ArtisanQueue;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TypoCorrectionsTest extends TestCase
{
    use RefreshDatabase;

    public function test_only_the_wrong_words_are_replaced_and_running_it_twice_changes_nothing(): void
    {
        $this->seed();
        $tour = Tour::create(['category_id' => Category::query()->value('id'), 'status' => 'published', 'price_mode' => 'on_request', 'currency' => 'EUR', 'price_basis' => 'per_person']);
        $tour->translations()->create(['locale' => 'en', 'slug' => 'full-day-horse-back-riding', 'title' => 'Riding', 'translation_status' => 'source',
            'included' => ['Horse riding with hamlets & Horse assistance', 'A line added by the team']]);

        // exactly as the server queue calls it
        [$command, $arguments] = (new ArtisanQueue('unused'))->parse('toubkal:apply-corrections --set=typos');
        $this->artisan($command, $arguments)->assertSuccessful();
        $this->artisan($command, $arguments)->assertSuccessful();

        $this->assertSame(['Horse riding with helmets & Horse assistance', 'A line added by the team'], $tour->translations()->where('locale', 'en')->first()->included);
    }
}
