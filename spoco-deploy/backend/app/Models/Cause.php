<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cause extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'goal_amount',
        'current_amount',
        'supports_recurring',
        'is_active',
        'is_urgent',
        'deadline',
        'image',
    ];

    protected $casts = [
        'goal_amount' => 'decimal:2',
        'current_amount' => 'decimal:2',
        'supports_recurring' => 'boolean',
        'is_active' => 'boolean',
        'is_urgent' => 'boolean',
        'deadline' => 'date',
    ];

    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class);
    }

    public function recurringDonations(): HasMany
    {
        return $this->hasMany(RecurringDonation::class);
    }
}



