<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cause;
use Illuminate\Http\Request;

class CauseController extends Controller
{
    public function index()
    {
        $causes = Cause::where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($causes);
    }

    public function urgent()
    {
        $causes = Cause::where('is_active', true)
            ->where('is_urgent', true)
            ->orderBy('deadline', 'asc')
            ->get();

        return response()->json($causes);
    }

    public function show($slug)
    {
        $cause = Cause::where('slug', $slug)
            ->orWhere('id', $slug)
            ->first();

        if (!$cause) {
            return response()->json(['error' => 'Cause not found'], 404);
        }

        return response()->json($cause);
    }
}



