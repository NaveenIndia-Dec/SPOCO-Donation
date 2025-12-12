<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Donor;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\PersonalAccessToken;

class DonorAuthController extends Controller
{
    protected $recaptchaService;

    public function __construct(RecaptchaService $recaptchaService)
    {
        $this->recaptchaService = $recaptchaService;
    }

    public function register(Request $request)
    {
        // Validate reCAPTCHA
        if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
            return response()->json([
                'success' => false,
                'message' => 'reCAPTCHA verification failed. Please try again.',
            ], 422);
        }
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:8|confirmed',
            'name' => 'required|string|max:255',
        ]);

        $donor = Donor::where('email', $validated['email'])->first();

        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'No donation found with this email. Please make a donation first.',
            ], 404);
        }

        if ($donor->password) {
            return response()->json([
                'success' => false,
                'message' => 'Account already exists. Please login instead.',
            ], 400);
        }

        $donor->update([
            'password' => Hash::make($validated['password']),
            'name' => $validated['name'] ?? $donor->name,
        ]);

        $token = $donor->createToken('donor-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Account created successfully',
            'donor' => $donor,
            'token' => $token,
        ]);
    }

    public function login(Request $request)
    {
        // Validate reCAPTCHA
        if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
            return response()->json([
                'success' => false,
                'message' => 'reCAPTCHA verification failed. Please try again.',
            ], 422);
        }

        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $donor = Donor::where('email', $validated['email'])->first();

        if (!$donor || !$donor->password || !Hash::check($validated['password'], $donor->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $token = $donor->createToken('donor-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'donor' => $donor,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        // Get user from token
        $donor = null;
        if ($request->bearerToken()) {
            $token = PersonalAccessToken::findToken($request->bearerToken());
            if ($token) {
                $donor = $token->tokenable;
                $token->delete();
            }
        }
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid token',
            ], 401);
        }

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully',
        ]);
    }

    public function forgotPassword(Request $request)
    {
        // Validate reCAPTCHA
        if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
            return response()->json([
                'success' => false,
                'message' => 'reCAPTCHA verification failed. Please try again.',
            ], 422);
        }

        $validated = $request->validate([
            'email' => 'required|email',
        ]);

        $donor = Donor::where('email', $validated['email'])->first();

        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'No account found with this email.',
            ], 404);
        }

        $status = Password::broker('donors')->sendResetLink(
            $request->only('email')
        );

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json([
                'success' => true,
                'message' => 'Password reset link sent to your email.',
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Unable to send reset link. Please try again.',
        ], 400);
    }

    public function resetPassword(Request $request)
    {
        $validated = $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $status = Password::broker('donors')->reset(
            $validated,
            function ($donor, $password) {
                $donor->password = Hash::make($password);
                $donor->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json([
                'success' => true,
                'message' => 'Password reset successfully.',
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid or expired reset token.',
        ], 400);
    }

    public function me(Request $request)
    {
        // Get user from bearer token
        $donor = $this->getDonorFromToken($request);
        
        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated. Please login again.',
            ], 401);
        }
        
        return response()->json([
            'success' => true,
            'donor' => $donor->load('donations.cause', 'donations.team'),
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
}

