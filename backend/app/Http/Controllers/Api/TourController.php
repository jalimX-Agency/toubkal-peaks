<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\TourCardResource;
use App\Http\Resources\TourDetailResource;
use App\Models\Tour;
use App\Models\TourTranslation;
use App\Support\Locales;
use Illuminate\Http\Request;

class TourController extends Controller
{
    private const CARD_RELATIONS = ['translations', 'category.translations', 'category.parent.translations', 'extraCategories', 'hero', 'prices', 'media'];

    /**
     * Published tours as cards.
     * Query: locale, category (key such as "treks" or "treks.toubkal"; a parent includes its children),
     * featured=1, per_page (1-100, default 24).
     */
    public function index(Request $request)
    {
        $query = Tour::published()->with(self::CARD_RELATIONS)->orderBy('sort_order')->orderBy('id');

        if ($key = $request->query('category')) {
            $query->inCategory($key);
        }
        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }
        $perPage = min(max((int) $request->query('per_page', 24), 1), 100);

        return TourCardResource::collection($query->paginate($perPage)->withQueryString());
    }

    /**
     * One published tour by its URL slug. Falls back to the English content when the locale is not translated yet.
     * A slug of another language also finds the tour: that is the address the language switcher builds, and the
     * website then moves the visitor to this language's own address (from "alternates" / "path").
     */
    public function show(Request $request, string $slug)
    {
        $locale = Locales::fromRequest($request);

        $translation = TourTranslation::where('slug', $slug)
            ->orderByRaw('locale = ? desc', [$locale])
            ->orderByRaw('locale = ? desc', [config('locales.fallback')])
            ->orderBy('id')
            ->first();

        $tour = $translation
            ? Tour::published()->with(self::CARD_RELATIONS)->find($translation->tour_id)
            : null;

        abort_if($tour === null, 404, 'Tour not found.');

        return new TourDetailResource($tour);
    }
}
