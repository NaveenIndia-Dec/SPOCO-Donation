<?php

namespace App\Services;

use App\Models\Donation;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class PaymentService
{
    protected $merchantKey;
    protected $merchantSalt;
    protected $mode;

    public function __construct()
    {
        $this->mode = config('services.payu.mode', 'production');
        
        // Use test/sandbox keys in test or sandbox mode, production keys otherwise
        if ($this->mode === 'test' || $this->mode === 'sandbox') {
            // Force use test credentials - never fall back to production in test/sandbox mode
            $testKey = config('services.payu.test_key');
            $testSalt = config('services.payu.test_salt');
            
            if (empty($testKey) || empty($testSalt)) {
                throw new \Exception('PayU test/sandbox credentials (PAYU_KEY and PAYU_SALT) are required but not found in .env file. Please set PAYU_KEY and PAYU_SALT for test/sandbox mode.');
            }
            
            $this->merchantKey = $testKey;
            $this->merchantSalt = $testSalt;
            
            \Log::info('PayU: Using test/sandbox credentials', [
                'mode' => $this->mode,
                'key' => $this->merchantKey,
                'salt_length' => strlen($this->merchantSalt),
            ]);
        } else {
            $this->merchantKey = config('services.payu.merchant_key');
            $this->merchantSalt = config('services.payu.merchant_salt');
        }
    }

    public function initiatePayment(Donation $donation): array
    {
        $hash = $this->generateHash($donation);

        // Ensure frontend URL uses HTTPS to prevent security warnings
        $frontendUrl = config('app.frontend_url');
        if (!empty($frontendUrl) && strpos($frontendUrl, 'http://') === 0) {
            // Replace http:// with https:// for production
            $frontendUrl = str_replace('http://', 'https://', $frontendUrl);
            \Log::info('Switching frontend URL to HTTPS for PayU redirects', ['original' => config('app.frontend_url'), 'new' => $frontendUrl]);
        }

        // Get API URL for callback (server-to-server notification)
        $apiUrl = config('app.url') ?: config('app.frontend_url');
        if (!empty($apiUrl) && strpos($apiUrl, 'http://') === 0) {
            $apiUrl = str_replace('http://', 'https://', $apiUrl);
        }
        $callbackUrl = rtrim($apiUrl, '/') . '/api/v1/donations/callback';

        $data = [
            'key' => $this->merchantKey,
            'txnid' => $donation->transaction_id,
            'amount' => number_format($donation->amount, 2, '.', ''),
            'productinfo' => $donation->cause ? $donation->cause->name : 'SPOCO Donation',
            'firstname' => $donation->donor->name,
            'email' => $donation->donor->email,
            'phone' => $donation->donor->phone ?? '',
            'surl' => $frontendUrl . '/donation/success?txnid=' . $donation->transaction_id,
            'furl' => $frontendUrl . '/donation/failure?txnid=' . $donation->transaction_id,
            'hash' => $hash,
            // Add callback URL for PayU server-to-server notification (if supported by PayU)
            'notifyurl' => $callbackUrl,
        ];
        
        \Log::info('PayU payment data prepared', [
            'txnid' => $donation->transaction_id,
            'surl' => $data['surl'],
            'furl' => $data['furl'],
            'notifyurl' => $callbackUrl,
        ]);

        // Use test endpoint for both 'test' and 'sandbox' modes
        $paymentUrl = ($this->mode === 'test' || $this->mode === 'sandbox')
            ? 'https://test.payu.in/_payment'
            : 'https://secure.payu.in/_payment';

        return [
            'payment_url' => $paymentUrl,
            'form_data' => $data,
        ];
    }

    protected function generateHash(Donation $donation): string
    {
        // PayU hash formula: sha512(key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||SALT)
        // Format: key|txnid|amount|productinfo|firstname|email||||||||||SALT (11 pipes after email for empty udf1-udf5)
        
        $productInfo = ($donation->cause ? $donation->cause->name : 'SPOCO Donation');
        // Escape special characters in productinfo (no pipes allowed)
        $productInfo = str_replace('|', '', $productInfo);
        
        // Ensure firstname has no pipes
        $firstname = str_replace('|', '', $donation->donor->name);
        // Ensure email has no pipes
        $email = str_replace('|', '', $donation->donor->email);
        
        // Build hash string exactly as PayU expects
        // After email: 11 pipes (5 empty udf fields + 5 pipes before SALT + 1 separator = 11 pipes)
        $hashString = $this->merchantKey . '|' . 
                     $donation->transaction_id . '|' . 
                     number_format($donation->amount, 2, '.', '') . '|' . 
                     $productInfo . '|' . 
                     $firstname . '|' . 
                     $email . '|||||||||||' . 
                     $this->merchantSalt;

        // Log for debugging (remove in production)
        \Log::debug('PayU Hash Generation', [
            'hash_string' => $hashString,
            'merchant_key' => $this->merchantKey,
            'merchant_salt' => $this->merchantSalt,
            'generated_hash' => strtolower(hash('sha512', $hashString)),
        ]);

        return strtolower(hash('sha512', $hashString));
    }

    public function verifyHash(array $data): bool
    {
        $hashString = $this->merchantSalt . '|' . 
                     $data['status'] . '|||||||||||' . 
                     $data['email'] . '|' . 
                     $data['firstname'] . '|' . 
                     $data['productinfo'] . '|' . 
                     $data['amount'] . '|' . 
                     $data['txnid'] . '|' . 
                     $this->merchantKey;

        $calculatedHash = strtolower(hash('sha512', $hashString));

        return $calculatedHash === strtolower($data['hash']);
    }
}







