<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use App\Models\GalleryCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    // Gallery Categories Management
    public function getCategories()
    {
        $categories = GalleryCategory::orderBy('display_order')->orderBy('name')->get();
        return response()->json($categories);
    }

    public function createCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'display_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        // Generate slug from name
        $slug = Str::slug($validated['name']);
        $originalSlug = $slug;
        $counter = 1;

        // Ensure slug is unique
        while (GalleryCategory::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        $category = GalleryCategory::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Gallery category created successfully',
            'category' => $category,
        ], 201);
    }

    // Gallery Images Management
    public function index(Request $request)
    {
        $query = Gallery::with('category');

        if ($request->has('category_id')) {
            $query->where('gallery_category_id', $request->category_id);
        }

        $galleries = $query->orderBy('display_order')->orderBy('created_at', 'desc')->get();

        return response()->json($galleries);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'gallery_category_id' => 'required|exists:gallery_categories,id',
            'image' => 'required|image|mimes:jpeg,jpg,png,gif,webp|max:10240', // 10MB max
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'display_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        // Get category for folder organization
        $category = GalleryCategory::find($validated['gallery_category_id']);
        $categorySlug = $category ? Str::slug($category->name) : 'misc';

        // Handle file upload
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $file->getClientOriginalExtension();
            
            // Create unique filename
            $filename = Str::slug($originalName) . '-' . time() . '.' . $extension;
            
            // Store in public/Gallery/{CategoryName}/
            $path = $file->storeAs('Gallery/' . $categorySlug, $filename, 'public');
            
            // Path relative to public folder for frontend access
            $imagePath = '/storage/' . $path;
        } else {
            return response()->json([
                'success' => false,
                'message' => 'No image file uploaded',
            ], 422);
        }

        $gallery = Gallery::create([
            'gallery_category_id' => $validated['gallery_category_id'],
            'image_path' => $imagePath,
            'title' => $validated['title'] ?? null,
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        $gallery->load('category');

        return response()->json([
            'success' => true,
            'message' => 'Gallery image added successfully',
            'gallery' => $gallery,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $gallery = Gallery::findOrFail($id);

        $validated = $request->validate([
            'gallery_category_id' => 'required|exists:gallery_categories,id',
            'image' => 'nullable|image|mimes:jpeg,jpg,png,gif,webp|max:10240', // 10MB max, optional
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'display_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        $updateData = [
            'gallery_category_id' => $validated['gallery_category_id'],
            'title' => $validated['title'] ?? null,
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
        ];

        // Handle new file upload if provided
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($gallery->image_path) {
                $oldPath = str_replace('/storage/', '', $gallery->image_path);
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }

            $file = $request->file('image');
            $category = GalleryCategory::find($validated['gallery_category_id']);
            $categorySlug = $category ? Str::slug($category->name) : 'misc';
            
            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $file->getClientOriginalExtension();
            $filename = Str::slug($originalName) . '-' . time() . '.' . $extension;
            
            $path = $file->storeAs('Gallery/' . $categorySlug, $filename, 'public');
            $updateData['image_path'] = '/storage/' . $path;
        }

        $gallery->update($updateData);
        $gallery->load('category');

        return response()->json([
            'success' => true,
            'message' => 'Gallery image updated successfully',
            'gallery' => $gallery,
        ]);
    }

    public function destroy($id)
    {
        $gallery = Gallery::findOrFail($id);
        $gallery->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gallery image deleted successfully',
        ]);
    }
}


