<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\EmailService;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;

class ContactController extends Controller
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
            // Check if this is a schedule demo request (has preferred_date, preferred_time, discussion_topic)
            $isScheduleDemo = $request->has('preferred_date') && $request->has('preferred_time') && $request->has('discussion_topic');
            
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email',
                'phone' => 'required|string|max:20',
                'subject' => 'nullable|string|max:255',
                'message' => $isScheduleDemo ? 'nullable|string' : 'required|string',
                'type' => 'nullable|string',
                'team' => 'nullable|string',
                'enquiry_type' => 'nullable|string',
                'preferred_date' => 'nullable|date',
                'preferred_time' => 'nullable|string',
                'discussion_topic' => 'nullable|string',
            ]);

            // Determine if this is a schedule demo request
            if (!empty($validated['preferred_date']) && !empty($validated['preferred_time']) && !empty($validated['discussion_topic'])) {
                // This is a schedule demo form submission
                $this->emailService->sendScheduleDemoEmail($validated);
                $message = 'Your demo request has been submitted successfully. We will contact you soon.';
            } else {
                // Regular contact form
                $this->emailService->sendContactEmail($validated);
                $message = 'Your enquiry has been submitted successfully. We will get back to you soon.';
            }

            return response()->json([
                'success' => true,
                'message' => $message,
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed. Please check your input.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            \Log::error('Contact form submission error: ' . $e->getMessage(), [
                'request_data' => $request->all(),
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to submit your enquiry. Please try again later or contact us directly.',
            ], 500);
        }
    }
}







