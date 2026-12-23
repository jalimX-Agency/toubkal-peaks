<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogTopic;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

/** The blog calendar as the weekly writing task sees it (key: BLOG_API_KEY). */
class BlogTopicController extends Controller
{
    public function next(): JsonResponse
    {
        BlogTopic::syncWithArticles();
        $planned = BlogTopic::where('status', 'planned')->ordered();
        $topic = (clone $planned)->first();

        return $topic
            ? response()->json(['slug' => $topic->slug, 'title' => $topic->title, 'category' => $topic->category, 'notes' => (string) $topic->notes, 'remaining' => $planned->count()])
            : response()->json(['error' => 'No planned topic left'], 404);
    }

    public function report(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'slug' => ['required', 'string'],
            'status' => ['required', Rule::in(['published', 'failed', 'skipped'])],
            'report' => ['required', 'string', 'max:10000'],
        ]);
        if ($validator->fails()) {
            return response()->json(['error' => 'Invalid report', 'issues' => $validator->errors()->toArray()], 400);
        }
        $topic = BlogTopic::where('slug', $request->input('slug'))->first();
        if (! $topic) {
            return response()->json(['error' => 'Unknown topic'], 404);
        }
        $status = $request->input('status');
        $topic->update([
            'status' => $status,
            'last_report' => $request->input('report'),
            'last_run_at' => now(),
            'published_at' => $status === 'published' ? ($topic->published_at ?? now()) : $topic->published_at,
        ]);

        return response()->json(['slug' => $topic->slug, 'status' => $topic->status]);
    }
}
