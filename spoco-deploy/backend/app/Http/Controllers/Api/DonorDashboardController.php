<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;

class DonorDashboardController extends Controller
{
    public function profile(Request $request)
    {
        // Get user from bearer token
        $donor = $this->getDonorFromToken($request);
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please login again.',
            ], 401);
        }
        
        $donor->load('donations.cause', 'donations.team');
        
        return response()->json([
            'success' => true,
            'donor' => $donor,
        ]);
    }
    
    private function getDonorFromToken(Request $request)
    {
        if (!$request->bearerToken()) {
            return null;
        }
        
        $token = PersonalAccessToken::findToken($request->bearerToken());
        if (!$token) {
            return null;
        }
        
        // Verify the token belongs to a Donor model
        if ($token->tokenable_type !== 'App\Models\Donor') {
            return null;
        }
        
        return $token->tokenable;
    }

    public function donations(Request $request)
    {
        // Get user from bearer token
        $donor = $this->getDonorFromToken($request);
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please login again.',
            ], 401);
        }
        
        $donations = $donor->donations()
            ->with(['cause', 'team'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'donations' => $donations,
        ]);
    }

    public function downloadReceipt(Request $request, $donationId)
    {
        // Get user from bearer token
        $donor = $this->getDonorFromToken($request);
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please login again.',
            ], 401);
        }
        
        $donation = $donor->donations()
            ->with(['cause', 'team'])
            ->findOrFail($donationId);

        if ($donation->status !== 'completed') {
            return response()->json([
                'success' => false,
                'message' => 'Receipt available only for completed donations.',
            ], 400);
        }

        // Return receipt data for frontend to generate/download
        return response()->json([
            'success' => true,
            'receipt' => [
                'donation' => $donation,
                'donor' => $donor,
                'date' => $donation->created_at->format('d M Y'),
                'receipt_number' => 'SPOCO-' . $donation->transaction_id,
            ],
        ]);
    }

    public function changePassword(Request $request)
    {
        // Get user from bearer token
        $donor = $this->getDonorFromToken($request);
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please login again.',
            ], 401);
        }

        // Validate request
        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
        ], [
            'current_password.required' => 'Current password is required.',
            'new_password.required' => 'New password is required.',
            'new_password.min' => 'New password must be at least 8 characters.',
            'new_password.confirmed' => 'New password confirmation does not match.',
        ]);

        // Check if donor has a password set
        if (!$donor->password) {
            return response()->json([
                'success' => false,
                'message' => 'No password set for this account. Please use password reset instead.',
            ], 400);
        }

        // Verify current password
        if (!Hash::check($validated['current_password'], $donor->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Current password is incorrect.',
            ], 400);
        }

        // Update password
        $donor->update([
            'password' => Hash::make($validated['new_password']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password changed successfully.',
        ]);
    }
}

