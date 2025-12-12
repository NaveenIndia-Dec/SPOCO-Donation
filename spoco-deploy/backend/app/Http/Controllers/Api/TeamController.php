<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Team;
use Illuminate\Http\Request;

class TeamController extends Controller
{
    public function index()
    {
        $teams = Team::orderBy('name', 'asc')->get();

        return response()->json($teams);
    }

    public function show($slug)
    {
        $team = Team::where('slug', $slug)
            ->orWhere('id', $slug)
            ->first();

        if (!$team) {
            return response()->json(['error' => 'Team not found'], 404);
        }

        return response()->json($team);
    }
}



