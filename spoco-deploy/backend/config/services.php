<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'payu' => [
        'mode' => env('PAYU_MODE', 'production'), // 'test', 'sandbox', or 'production'
        'merchant_key' => env('PAYU_MERCHANT_KEY'),
        'merchant_salt' => env('PAYU_MERCHANT_SALT'),
        'test_key' => env('PAYU_TEST_KEY') ?: env('PAYU_KEY'), // Support PAYU_KEY for sandbox
        'test_salt' => env('PAYU_TEST_SALT') ?: env('PAYU_SALT'), // Support PAYU_SALT for sandbox
    ],

    'recaptcha' => [
        'site_key' => env('RECAPTCHA_SITE_KEY'),
        'secret_key' => env('RECAPTCHA_SECRET_KEY'),
    ],

];



