<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\EmailService;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;

class EngageWithSpocoController extends Controller
{
    protected $emailService;
    protected $recaptchaService;

    public function __construct(EmailService $emailService, RecaptchaService $recaptchaService)
    {
        $this->emailService = $emailService;
        $this->recaptchaService = $recaptchaService;
    }

    public function store(Request $request)
    {
        try {
            // Validate reCAPTCHA
            if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
                return response()->json([
                    'success' => false,
                    'message' => 'reCAPTCHA verification failed. Please try again.',
                ], 422);
            }
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email',
                'phone' => 'required|string|max:20',
                'company' => 'nullable|string|max:255',
                'address' => 'required|string',
                'activity_type' => 'required|string|max:255',
            ]);

            $this->emailService->sendEngageWithSpocoEmail($validated);

            return response()->json([
                'success' => true,
                'message' => 'Your request has been submitted successfully. We will contact you soon.',
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed. Please check your input.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            \Log::error('Engage with SPOCO form error: ' . $e->getMessage(), [
                'request_data' => $request->all(),
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to submit your request. Please try again later or contact us directly.',
            ], 500);
        }
    }
}

