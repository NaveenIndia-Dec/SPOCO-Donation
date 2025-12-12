<?php

/**
 * Production CORS Configuration
 * 
 * Copy this file to cors.php for production or update cors.php with these settings
 */

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'https://yourdomain.com',
        'https://www.yourdomain.com',
        // Add additional domains if needed
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 3600,
    'supports_credentials' => true,
];


