<?php

use App\Http\Controllers\Api\CauseController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DonationController;
use App\Http\Controllers\Api\DonorAuthController;
use App\Http\Controllers\Api\DonorDashboardController;
use App\Http\Controllers\Api\DonorWallController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\TeamController;
use App\Http\Controllers\Api\VolunteerController;
use App\Http\Controllers\Api\EngageWithSpocoController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Mail;

// Simple health check endpoint (no database required)
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'message' => 'Server is running',
        'timestamp' => now()->toDateTimeString(),
    ]);
});

// Database health check endpoint
Route::get('/health/db', function () {
    try {
        \DB::connection()->getPdo();
        return response()->json([
            'status' => 'ok',
            'database' => 'connected',
            'timestamp' => now()->toDateTimeString(),
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'status' => 'error',
            'database' => 'disconnected',
            'error' => $e->getMessage(),
            'message' => 'Database connection failed. Please check MySQL service and database configuration.',
        ], 500);
    }
});

// Test email endpoint
Route::post('/test-email', function () {
    try {
        $testEmail = request()->input('email', 'nmcwebdev@gmail.com');
        
        // Use the default mailer explicitly
        Mail::mailer(config('mail.default'))->send('emails.test', [
            'testMessage' => 'This is a test email from SPOCO donation system.',
        ], function ($message) use ($testEmail) {
            $message->from('donate@spoco.org', 'SPOCO Donation')
                    ->to($testEmail)
                    ->subject('SPOCO - Test Email');
        });
        
        return response()->json([
            'success' => true,
            'message' => 'Test email sent successfully to ' . $testEmail,
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Failed to send test email: ' . $e->getMessage(),
            'error' => config('app.debug') ? $e->getTraceAsString() : null,
        ], 500);
    }
});

Route::prefix('v1')->group(function () {
    // Public routes
    Route::get('/causes', [CauseController::class, 'index']);
    Route::get('/causes/urgent', [CauseController::class, 'urgent']);
    Route::get('/causes/{slug}', [CauseController::class, 'show']);
    
    Route::get('/teams', [TeamController::class, 'index']);
    Route::get('/teams/{slug}', [TeamController::class, 'show']);
    
    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/{slug}', [EventController::class, 'show']);
    
    Route::get('/gallery', [GalleryController::class, 'index']);
    
    Route::get('/donor-wall', [DonorWallController::class, 'index']);
    
    // Contact form
    Route::post('/contact', [ContactController::class, 'store']);
    Route::options('/contact', function () {
        return response()->json([], 200);
    });
    
    // Volunteer registration
    Route::post('/volunteer-register', [VolunteerController::class, 'register']);
    Route::options('/volunteer-register', function () {
        return response()->json([], 200);
    });
    
    // Engage with SPOCO form
    Route::post('/engage-with-spoco', [EngageWithSpocoController::class, 'store']);
    Route::options('/engage-with-spoco', function () {
        return response()->json([], 200);
    });
    
    // Donation routes
    Route::post('/donations/initiate', [DonationController::class, 'initiate']);
    Route::options('/donations/initiate', function () {
        return response()->json([], 200);
    });
    
    // PayU callback - accepts both GET and POST
    Route::match(['get', 'post'], '/donations/callback', [DonationController::class, 'callback']);
    Route::options('/donations/callback', function () {
        return response()->json([], 200);
    });
    
    Route::get('/donations/{transactionId}', [DonationController::class, 'show']);
    
    // Donor authentication routes
    Route::post('/donor/register', [DonorAuthController::class, 'register']);
    Route::post('/donor/login', [DonorAuthController::class, 'login']);
    Route::post('/donor/forgot-password', [DonorAuthController::class, 'forgotPassword']);
    Route::post('/donor/reset-password', [DonorAuthController::class, 'resetPassword']);
    
    // Protected donor routes - authentication handled in controllers
    Route::prefix('donor')->group(function () {
        Route::get('/me', [DonorAuthController::class, 'me']);
        Route::post('/logout', [DonorAuthController::class, 'logout']);
        Route::get('/profile', [DonorDashboardController::class, 'profile']);
        Route::post('/change-password', [DonorDashboardController::class, 'changePassword']);
        Route::get('/donations', [DonorDashboardController::class, 'donations']);
        Route::get('/donations/{donationId}/receipt', [DonorDashboardController::class, 'downloadReceipt']);
    });
});







