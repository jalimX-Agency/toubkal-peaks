<?php

namespace Tests\Feature;

use App\Models\BlogPost;
use App\Models\TeamMember;
use App\Models\Tour;
use App\Models\TourTranslation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ItalianContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_every_italian_trip_finds_its_trip_by_the_english_address(): void
    {
        $file = json_decode(file_get_contents(database_path('data/translations/it.json')), true);
        // one trip per entry, with the English address the entry names; the option is a plain string, as the server queue passes it
        $this->seed();
        foreach ($file['tours'] as $entry) {
            $tour = Tour::create(['category_id' => \App\Models\Category::query()->value('id'), 'status' => 'published', 'price_mode' => 'on_request', 'currency' => 'EUR', 'price_basis' => 'per_person']);
            $tour->translations()->create(['locale' => 'en', 'slug' => $entry['en_slug'], 'title' => $entry['en_slug'], 'translation_status' => 'source']);
        }

        $this->artisan('toubkal:import-translations', ['--locale' => 'it'])->assertSuccessful();

        $this->assertSame(count($file['tours']), TourTranslation::where('locale', 'it')->count());
    }

    public function test_italian_is_added_to_the_existing_team_and_article_without_touching_the_other_languages(): void
    {
        Storage::fake('public');
        $this->artisan('toubkal:import-team', ['--disk' => 'public'])->assertSuccessful();
        $this->artisan('toubkal:import-blog')->assertSuccessful();

        // as on the live site: set up before Italian existed, then edited in the admin
        TeamMember::all()->each(fn (TeamMember $m) => $m->update(['role' => collect($m->role)->except('it')->all(), 'bio' => collect($m->bio)->except('it')->all()]));
        $post = BlogPost::firstOrFail();
        $post->update(['title' => [...collect($post->title)->except('it')->all(), 'en' => 'Edited in admin'], 'content' => collect($post->content)->except('it')->all()]);

        $this->artisan('toubkal:import-team', ['--add-locale' => 'it'])->assertSuccessful();
        $this->artisan('toubkal:import-blog', ['--add-locale' => 'it'])->assertSuccessful();

        $this->assertSame(6, TeamMember::all()->filter(fn (TeamMember $m) => filled($m->bio['it'] ?? null) && filled($m->role['it'] ?? null))->count());
        $post->refresh();
        $this->assertSame('Edited in admin', $post->title['en']);
        $this->assertStringContainsString('/it/book', $post->content['it']);
        $this->assertSame(12, substr_count($post->content['it'], '<li class="is-'));
    }
}
