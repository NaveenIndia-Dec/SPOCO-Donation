<?php

use App\Http\Controllers\Crm\FundraiserController;
use Illuminate\Support\Facades\Route;

// CRM Authentication routes
Route::post('/crm/login', [FundraiserController::class, 'login']);
Route::options('/crm/login', function () {
    return response()->json([], 200);
});

// Protected CRM routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/crm/dashboard', [FundraiserController::class, 'dashboard']);
    Route::get('/crm/donors', [FundraiserController::class, 'donors']);
    Route::get('/crm/donors/actual/{donorId}', [FundraiserController::class, 'getDonorDetails']); // Get actual donor details
    Route::post('/crm/donors', [FundraiserController::class, 'storeDonor']);
    Route::put('/crm/donors/{id}/status', [FundraiserController::class, 'updateDonorStatus']);
    Route::post('/crm/donors/{id}/payment-link', [FundraiserController::class, 'generatePaymentLink']);
    Route::put('/crm/donations/{donationId}/wall-visibility', [FundraiserController::class, 'toggleDonationWallVisibility']);
    Route::post('/crm/logout', [FundraiserController::class, 'logout']);
});

