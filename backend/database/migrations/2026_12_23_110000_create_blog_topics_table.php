<?php

use App\Support\BlogTopicDefaults;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/** The blog calendar: what the weekly writing task publishes next, and what it reported. */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_topics', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 120)->unique();
            $table->string('title', 200);
            $table->string('category', 40)->nullable();
            $table->text('notes')->nullable();
            $table->string('status', 20)->default('planned')->index();   // planned | published | failed | skipped
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('last_report')->nullable();
            $table->timestamp('last_run_at')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        foreach (BlogTopicDefaults::all() as $i => $topic) {
            DB::table('blog_topics')->insert($topic + ['status' => 'planned', 'sort_order' => $i + 1, 'created_at' => now(), 'updated_at' => now()]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_topics');
    }
};
