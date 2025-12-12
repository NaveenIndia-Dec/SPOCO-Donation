<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Models\GalleryCategory;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index(Request $request)
    {
        $categories = GalleryCategory::where('is_active', true)
            ->with(['activeGalleries' => function ($query) {
                $query->orderBy('display_order')->orderBy('created_at', 'desc');
            }])
            ->orderBy('display_order')
            ->orderBy('name')
            ->get();

        // Format data similar to current frontend structure
        $formattedData = $categories->map(function ($category) {
            return [
                'id' => $category->id,
                'category' => $category->name,
                'slug' => $category->slug,
                'images' => $category->activeGalleries->map(function ($gallery) {
                    return $gallery->image_path;
                })->toArray(),
                'titles' => $category->activeGalleries->map(function ($gallery) {
                    return $gallery->title ?: $gallery->description;
                })->toArray(),
            ];
        });

        return response()->json($formattedData);
    }
}





