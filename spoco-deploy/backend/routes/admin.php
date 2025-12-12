<?php

use App\Http\Controllers\Admin\EventController;
use App\Http\Controllers\Admin\CauseController;
use App\Http\Controllers\Admin\GalleryController;
use Illuminate\Support\Facades\Route;

// Admin routes - protected with CRM authentication (fundraiser must be logged in)
// These routes are accessible via /api/admin/* (prefix is added in RouteServiceProvider)
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    // Events management
    Route::get('/events', [EventController::class, 'index']);
    Route::post('/events', [EventController::class, 'store']);
    Route::put('/events/{id}', [EventController::class, 'update']);
    Route::delete('/events/{id}', [EventController::class, 'destroy']);

    // Causes management
    Route::get('/causes', [CauseController::class, 'index']);
    Route::post('/causes', [CauseController::class, 'store']);
    Route::put('/causes/{id}', [CauseController::class, 'update']);
    Route::delete('/causes/{id}', [CauseController::class, 'destroy']);

    // Gallery management
    Route::get('/gallery/categories', [GalleryController::class, 'getCategories']);
    Route::post('/gallery/categories', [GalleryController::class, 'createCategory']);
    Route::get('/gallery', [GalleryController::class, 'index']);
    Route::post('/gallery', [GalleryController::class, 'store']);
    Route::put('/gallery/{id}', [GalleryController::class, 'update']);
    Route::delete('/gallery/{id}', [GalleryController::class, 'destroy']);
});

