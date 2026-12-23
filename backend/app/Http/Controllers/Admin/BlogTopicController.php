<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\BlogTopic;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/** The blog calendar in the admin: subjects, their order, and what the weekly task reported. */
class BlogTopicController extends Controller
{
    public function index(): JsonResponse
    {
        BlogTopic::syncWithArticles();

        return response()->json(['data' => BlogTopic::ordered()->get()]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate($this->rules());
        $topic = BlogTopic::create($data + ['sort_order' => (int) BlogTopic::max('sort_order') + 1]);
        BlogTopic::syncWithArticles();

        return response()->json(['data' => $topic->fresh()], 201);
    }

    public function update(Request $request, BlogTopic $topic): JsonResponse
    {
        $topic->update($request->validate([
            'title' => ['sometimes', 'string', 'max:200'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:3000'],
            'status' => ['sometimes', Rule::in(['planned', 'skipped'])],
        ]));

        return response()->json(['data' => $topic]);
    }

    /** One step up or down among the subjects still to be written. */
    public function move(Request $request, BlogTopic $topic): JsonResponse
    {
        $up = $request->validate(['direction' => ['required', Rule::in(['up', 'down'])]])['direction'] === 'up';
        DB::transaction(function () use ($topic, $up) {
            $ids = BlogTopic::where('status', 'planned')->ordered()->pluck('id')->all();
            $at = array_search($topic->id, $ids, true);
            $to = $at === false ? null : $at + ($up ? -1 : 1);
            if ($to === null || ! isset($ids[$to])) {
                return;
            }
            [$ids[$at], $ids[$to]] = [$ids[$to], $ids[$at]];
            foreach ($ids as $i => $id) {
                BlogTopic::whereKey($id)->update(['sort_order' => $i + 1]);
            }
        });

        return response()->json(['message' => 'Moved']);
    }

    public function destroy(BlogTopic $topic): JsonResponse
    {
        $topic->delete();

        return response()->json(['message' => 'Removed from the calendar.']);
    }

    private function rules(): array
    {
        return [
            'slug' => ['required', 'string', 'max:120', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/', Rule::unique('blog_topics', 'slug')],
            'title' => ['required', 'string', 'max:200'],
            'category' => ['nullable', Rule::in(BlogPost::CATEGORIES)],
            'notes' => ['nullable', 'string', 'max:3000'],
        ];
    }
}
