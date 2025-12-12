<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Cause;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CauseController extends Controller
{
    public function index()
    {
        $causes = Cause::orderBy('created_at', 'desc')->get();

        return response()->json($causes);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'goal_amount' => 'nullable|numeric|min:0',
            'current_amount' => 'nullable|numeric|min:0',
            'supports_recurring' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',
            'is_urgent' => 'nullable|boolean',
            'deadline' => 'nullable|date',
            'image' => 'nullable|string|max:500',
        ]);

        // Generate slug from name
        $slug = Str::slug($validated['name']);
        $originalSlug = $slug;
        $counter = 1;

        // Ensure slug is unique
        while (Cause::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        $cause = Cause::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'goal_amount' => $validated['goal_amount'] ?? 0,
            'current_amount' => $validated['current_amount'] ?? 0,
            'supports_recurring' => $validated['supports_recurring'] ?? false,
            'is_active' => $validated['is_active'] ?? true,
            'is_urgent' => $validated['is_urgent'] ?? false,
            'deadline' => $validated['deadline'] ?? null,
            'image' => $validated['image'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Cause created successfully',
            'cause' => $cause,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $cause = Cause::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'goal_amount' => 'nullable|numeric|min:0',
            'current_amount' => 'nullable|numeric|min:0',
            'supports_recurring' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',
            'is_urgent' => 'nullable|boolean',
            'deadline' => 'nullable|date',
            'image' => 'nullable|string|max:500',
        ]);

        // Update slug if name changed
        if ($cause->name !== $validated['name']) {
            $slug = Str::slug($validated['name']);
            $originalSlug = $slug;
            $counter = 1;

            while (Cause::where('slug', $slug)->where('id', '!=', $id)->exists()) {
                $slug = $originalSlug . '-' . $counter;
                $counter++;
            }
            $validated['slug'] = $slug;
        }

        $cause->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Cause updated successfully',
            'cause' => $cause,
        ]);
    }

    public function destroy($id)
    {
        $cause = Cause::findOrFail($id);
        $cause->delete();

        return response()->json([
            'success' => true,
            'message' => 'Cause deleted successfully',
        ]);
    }
}




