<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\EmailService;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;

class VolunteerController extends Controller
{
    protected $emailService;
    protected $recaptchaService;

    public function __construct(EmailService $emailService, RecaptchaService $recaptchaService)
    {
        $this->emailService = $emailService;
        $this->recaptchaService = $recaptchaService;
    }

    public function register(Request $request)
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
                'residential_phone' => 'nullable|string|max:20',
                'street_address' => 'nullable|string',
                'city' => 'nullable|string|max:255',
                'zip_code' => 'nullable|string|max:20',
                'state' => 'nullable|string|max:255',
                'country' => 'nullable|string|max:255',
                'occupation' => 'nullable|string|max:255',
                'volunteer_work' => 'nullable|string|max:255',
                'visiting_status' => 'nullable|string|max:255',
                'message' => 'nullable|string',
            ]);

            // Send email to donate@spoco.org
            $this->emailService->sendVolunteerRegistrationEmail($validated);

            return response()->json([
                'success' => true,
                'message' => 'Your volunteer registration has been submitted successfully.',
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed. Please check your input.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            \Log::error('Volunteer registration error: ' . $e->getMessage(), [
                'request_data' => $request->all(),
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to submit your registration. Please try again later or contact us directly.',
            ], 500);
        }
    }
}




