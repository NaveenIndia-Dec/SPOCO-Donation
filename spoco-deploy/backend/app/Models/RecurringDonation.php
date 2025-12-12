<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RecurringDonation extends Model
{
    protected $fillable = [
        'donor_id',
        'cause_id',
        'team_id',
        'amount',
        'frequency',
        'start_date',
        'next_donation_date',
        'end_date',
        'status',
        'total_donations',
        'purpose',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'start_date' => 'date',
        'next_donation_date' => 'date',
        'end_date' => 'date',
        'total_donations' => 'integer',
    ];

    public function donor(): BelongsTo
    {
        return $this->belongsTo(Donor::class);
    }

    public function cause(): BelongsTo
    {
        return $this->belongsTo(Cause::class);
    }

    public function team(): BelongsTo
    {
        return $this->belongsTo(Team::class);
    }

    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class);
    }
}



