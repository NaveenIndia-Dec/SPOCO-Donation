<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Donation extends Model
{
    protected $fillable = [
        'donor_id',
        'cause_id',
        'team_id',
        'amount',
        'payment_method',
        'status',
        'transaction_id',
        'payu_transaction_id',
        'purpose',
        'is_recurring',
        'recurring_donation_id',
        'email_sent',
        'notes',
        'show_on_wall',
        'display_name',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'is_recurring' => 'boolean',
        'email_sent' => 'boolean',
        'show_on_wall' => 'boolean',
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

    public function recurringDonation(): BelongsTo
    {
        return $this->belongsTo(RecurringDonation::class);
    }
}



