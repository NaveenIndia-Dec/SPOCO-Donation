<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class RecaptchaService
{
    private $secretKey;
    private $verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';

    public function __construct()
    {
        $this->secretKey = config('services.recaptcha.secret_key');
    }

    /**
     * Verify reCAPTCHA token
     *
     * @param string|null $token
     * @param string|null $remoteIp
     * @return bool
     */
    public function verify(?string $token, ?string $remoteIp = null): bool
    {
        // If reCAPTCHA is not configured, skip validation (for development)
        if (empty($this->secretKey)) {
            Log::warning('reCAPTCHA secret key not configured. Skipping validation.');
            return true; // Allow in development if not configured
        }

        // If token is missing, validation fails
        if (empty($token)) {
            Log::warning('reCAPTCHA token is missing');
            return false;
        }

        try {
            $response = Http::asForm()->post($this->verifyUrl, [
                'secret' => $this->secretKey,
                'response' => $token,
                'remoteip' => $remoteIp ?? request()->ip(),
            ]);

            $result = $response->json();

            if ($result['success'] ?? false) {
                Log::info('reCAPTCHA verification successful', [
                    'score' => $result['score'] ?? null,
                    'action' => $result['action'] ?? null,
                ]);
                return true;
            }

            Log::warning('reCAPTCHA verification failed', [
                'error_codes' => $result['error-codes'] ?? [],
            ]);

            return false;
        } catch (\Exception $e) {
            Log::error('reCAPTCHA verification error', [
                'message' => $e->getMessage(),
            ]);
            // In case of network error, you might want to allow the request
            // or reject it based on your security requirements
            return false;
        }
    }
}



