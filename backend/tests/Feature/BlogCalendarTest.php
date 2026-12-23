<?php

namespace Tests\Feature;

use App\Models\BlogTopic;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class BlogCalendarTest extends TestCase
{
    use RefreshDatabase;

    private const KEY = 'test-key-that-is-longer-than-thirty-two-characters';

    private array $auth = ['Authorization' => 'Bearer '.self::KEY];

    private function article(string $slug): array
    {
        return ['slug' => $slug, 'title' => 'A title', 'content' => '<p>Text</p>', 'titleSv' => 'En titel', 'contentSv' => '<p>Text på svenska</p>'];
    }

    public function test_the_calendar_needs_the_key(): void
    {
        $this->getJson('/api/blog-topics/next', $this->auth)->assertNotFound();
        config(['services.blog.key' => self::KEY]);
        $this->getJson('/api/blog-topics/next')->assertUnauthorized();
        $this->postJson('/api/blog-topics/report', [])->assertUnauthorized();
    }

    public function test_the_weekly_task_takes_the_next_subject_publishes_it_and_reports(): void
    {
        config(['services.blog.key' => self::KEY]);
        [$first, $second] = BlogTopic::ordered()->limit(2)->pluck('slug')->all();
        $total = BlogTopic::count();

        $this->getJson('/api/blog-topics/next', $this->auth)->assertOk()->assertJsonPath('slug', $first)->assertJsonPath('remaining', $total);
        $this->postJson('/api/blog-posts', $this->article($first), $this->auth)->assertCreated();
        $this->assertSame('published', BlogTopic::where('slug', $first)->value('status'));
        $this->getJson("/api/v1/blog-posts/{$first}?locale=sv")->assertOk()->assertJsonPath('data.title', 'En titel');

        $this->postJson('/api/blog-topics/report', ['slug' => $first, 'status' => 'published', 'report' => 'Done.'], $this->auth)->assertOk();
        $this->getJson('/api/blog-topics/next', $this->auth)->assertOk()->assertJsonPath('slug', $second);

        $this->postJson('/api/blog-topics/report', ['slug' => $second, 'status' => 'later', 'report' => ''], $this->auth)->assertStatus(400)->assertJsonStructure(['issues' => ['status', 'report']]);
        $this->postJson('/api/blog-topics/report', ['slug' => 'nope', 'status' => 'failed', 'report' => 'x'], $this->auth)->assertNotFound()->assertJsonPath('error', 'Unknown topic');

        BlogTopic::query()->update(['status' => 'skipped']);
        $this->getJson('/api/blog-topics/next', $this->auth)->assertNotFound()->assertJsonPath('error', 'No planned topic left');
    }

    public function test_an_article_is_still_published_when_the_calendar_is_missing(): void
    {
        config(['services.blog.key' => self::KEY]);
        Schema::drop('blog_topics');
        $this->postJson('/api/blog-posts', $this->article('some-article'), $this->auth)->assertCreated();
    }

    public function test_the_team_manages_the_calendar(): void
    {
        $this->getJson('/api/v1/admin/blog-topics')->assertUnauthorized();
        Sanctum::actingAs(User::factory()->create());
        [$a, $b] = BlogTopic::ordered()->limit(2)->pluck('id')->all();

        $this->postJson("/api/v1/admin/blog-topics/{$b}/move", ['direction' => 'up'])->assertOk();
        $this->getJson('/api/v1/admin/blog-topics')->assertOk()->assertJsonPath('data.0.id', $b)->assertJsonPath('data.1.id', $a);

        $id = $this->postJson('/api/v1/admin/blog-topics', ['slug' => 'new-subject', 'title' => 'New subject'])->assertCreated()->json('data.id');
        $this->postJson('/api/v1/admin/blog-topics', ['slug' => 'new-subject', 'title' => 'Again'])->assertUnprocessable()->assertJsonValidationErrors('slug');
        $this->patchJson("/api/v1/admin/blog-topics/{$id}", ['status' => 'skipped', 'notes' => 'Later'])->assertOk()->assertJsonPath('data.status', 'skipped');
        $this->deleteJson("/api/v1/admin/blog-topics/{$id}")->assertOk();
        $this->assertNull(BlogTopic::find($id));
    }

    public function test_the_old_addresses_lead_to_a_page_not_to_another_redirect(): void
    {
        $rows = DB::table('redirects')->where('notes', 'like', 'Missing page reported%')->get();
        $this->assertGreaterThan(25, $rows->count());
        foreach ($rows as $row) {
            $this->assertMatchesRegularExpression('#^/.+/$#', $row->from_path);
            $this->assertDatabaseMissing('redirects', ['from_path' => $row->to_path.'/']);
        }
    }
}
