<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/** A planned article. Its slug is the address the article will have, which is how the two are linked. */
class BlogTopic extends Model
{
    public const STATUSES = ['planned', 'published', 'failed', 'skipped'];

    protected $fillable = ['slug', 'title', 'category', 'notes', 'status', 'sort_order', 'last_report', 'last_run_at', 'published_at'];

    protected $attributes = ['status' => 'planned'];

    protected function casts(): array
    {
        return ['last_run_at' => 'datetime', 'published_at' => 'datetime'];
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /** Topics whose article was written by hand in the admin are done: the weekly task must not pick them. */
    public static function syncWithArticles(): void
    {
        static::query()->where('status', '!=', 'published')->whereIn('slug', BlogPost::query()->select('slug'))
            ->update(['status' => 'published', 'published_at' => now()]);
    }
}
