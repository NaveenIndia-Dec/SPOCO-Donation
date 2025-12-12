<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Donation;
use Illuminate\Http\Request;

class DonorWallController extends Controller
{
    public function index()
    {
        try {
            // Get completed donations where:
            // 1. The donation itself has show_on_wall = true, OR
            // 2. The donation has show_on_wall = null AND the donor has show_on_wall = true
            // BUT explicitly exclude donations where show_on_wall = false (admin removed them)
            $donations = Donation::where('status', 'completed')
                ->where(function ($query) {
                    $query->where('show_on_wall', true) // Explicitly set to show
                          ->orWhere(function ($q) {
                              // Fallback: donation not explicitly set (null), but donor opted in
                              $q->whereNull('show_on_wall')
                                ->whereHas('donor', function ($donorQ) {
                                    $donorQ->where('show_on_wall', true);
                                });
                          });
                })
                ->where('show_on_wall', '!=', false) // Exclude explicitly hidden donations
                ->with(['donor', 'cause', 'team'])
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($donation) {
                    // Safely get donor name - prefer donation's display_name, then donor's display_name, then donor's name
                    $donorName = $donation->display_name;
                    if (!$donorName && $donation->donor) {
                        $donorName = $donation->donor->display_name ?: $donation->donor->name;
                    }
                    if (!$donorName) {
                        $donorName = 'Anonymous';
                    }

                    return [
                        'id' => $donation->id,
                        'donor_name' => $donorName,
                        'amount' => $donation->amount,
                        'cause' => $donation->cause ? $donation->cause->name : null,
                        'team' => $donation->team ? $donation->team->name : null,
                        'purpose' => $donation->purpose,
                        'date' => $donation->created_at ? $donation->created_at->format('Y-m-d') : null,
                    ];
                })
                ->filter(function ($donation) {
                    // Filter out donations without valid donor names
                    return !empty($donation['donor_name']);
                })
                ->values();

            return response()->json($donations);
        } catch (\Exception $e) {
            \Log::error('DonorWallController error: ' . $e->getMessage());
            return response()->json([
                'error' => 'Failed to fetch donor wall',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 500);
        }
    }
}



