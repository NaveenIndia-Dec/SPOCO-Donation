<?php

namespace App\Http\Controllers\Crm;

use App\Http\Controllers\Controller;
use App\Models\Fundraiser;
use App\Models\FundraiserDonor;
use App\Models\Donor;
use App\Models\Donation;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class FundraiserController extends Controller
{
    protected $recaptchaService;

    public function __construct(RecaptchaService $recaptchaService)
    {
        $this->recaptchaService = $recaptchaService;
    }

    public function login(Request $request)
    {
        // Validate reCAPTCHA
        if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
            return response()->json([
                'success' => false,
                'message' => 'reCAPTCHA verification failed. Please try again.',
            ], 422);
        }
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $fundraiser = Fundraiser::where('email', $request->email)
            ->where('is_active', true)
            ->first();

        if (!$fundraiser || !Hash::check($request->password, $fundraiser->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials',
            ], 401);
        }

        $token = $fundraiser->createToken('crm-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'token' => $token,
            'fundraiser' => [
                'id' => $fundraiser->id,
                'name' => $fundraiser->name,
                'email' => $fundraiser->email,
            ],
        ]);
    }

    public function dashboard(Request $request)
    {
        $fundraiser = $request->user();

        // Get donor IDs for this fundraiser (for CRM tracking stats)
        $fundraiserDonorIds = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->pluck('donor_id')
            ->toArray();

        // FundraiserDonor stats (for CRM tracking)
        $totalDonors = FundraiserDonor::where('fundraiser_id', $fundraiser->id)->count();
        $committedDonors = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->where('status', 'committed')
            ->count();
        $donatedCount = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->where('status', 'donated')
            ->count();
        $pendingFollowups = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->whereNotNull('follow_up_date')
            ->where('follow_up_date', '<=', now())
            ->whereNotIn('status', ['donated', 'declined'])
            ->count();

        // Actual Donation stats (ALL completed donations, not just fundraiser-linked ones)
        $totalDonations = Donation::count();
        $completedDonations = Donation::where('status', 'completed')->count();
        $totalAmountRaised = Donation::where('status', 'completed')->sum('amount');
        
        // Count actual donors with completed donations (for Total Donors stat)
        $actualDonorsCount = Donor::whereHas('donations', function($query) {
            $query->where('status', 'completed');
        })->count();

        // Get ALL donors who have made completed donations (not just fundraiser-linked)
        $fundraiserId = $fundraiser->id;
        $actualDonors = Donor::whereHas('donations', function($query) {
                $query->where('status', 'completed');
            })
            ->with(['donations' => function($query) {
                $query->where('status', 'completed')
                      ->orderBy('created_at', 'desc');
            }])
            ->orderBy('created_at', 'desc')
            ->limit(50)
            ->get()
            ->map(function($donor) use ($fundraiserId) {
                return [
                    'id' => $donor->id,
                    'name' => $donor->name,
                    'email' => $donor->email,
                    'phone' => $donor->phone,
                    'donation_count' => $donor->donations->count(),
                    'total_donated' => (float) $donor->donations->sum('amount'), // Ensure it's a float
                    'last_donation_date' => $donor->donations->first()?->created_at,
                    'is_tracked' => FundraiserDonor::where('donor_id', $donor->id)
                        ->where('fundraiser_id', $fundraiserId)
                        ->exists(),
                    'donations' => $donor->donations->take(5)->map(function($donation) {
                        return [
                            'id' => $donation->id,
                            'amount' => $donation->amount,
                            'status' => $donation->status,
                            'transaction_id' => $donation->transaction_id,
                            'created_at' => $donation->created_at,
                        ];
                    }),
                ];
            });

        // Recent FundraiserDonor records (for CRM tracking)
        $recentDonors = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->with('donor')
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        return response()->json([
            'stats' => [
                'total_donors' => $actualDonorsCount, // Show actual donors with donations, not CRM-tracked
                'crm_tracked_donors' => $totalDonors, // Keep for reference if needed
                'committed_donors' => $committedDonors,
                'donated' => $donatedCount,
                'pending_followups' => $pendingFollowups,
                // Actual donation stats
                'total_donations' => $totalDonations,
                'completed_donations' => $completedDonations,
                'total_amount_raised' => (float) $totalAmountRaised,
            ],
            'recent_donors' => $recentDonors,
            'actual_donors' => $actualDonors, // Donors with actual donations
        ]);
    }

    public function donors(Request $request)
    {
        $fundraiser = $request->user();

        $donors = FundraiserDonor::where('fundraiser_id', $fundraiser->id)
            ->with('donor')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($donors);
    }

    public function storeDonor(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
            'team_id' => 'nullable|exists:teams,id',
            'cause_id' => 'nullable|exists:causes,id',
            'event_id' => 'nullable|exists:events,id',
            'donation_type' => 'nullable|string|in:individual,company,csr',
            'donation_target' => 'nullable|string|in:team,event,student',
            'purpose' => 'nullable|string|max:500',
            'event_purpose' => 'nullable|string|max:255',
            'student_donation_type' => 'nullable|string|max:255',
            'amount' => 'nullable|numeric|min:0',
            'is_recurring' => 'nullable|boolean',
            'recurring_frequency' => 'nullable|string|in:monthly,quarterly,yearly',
            'recurring_start_date' => 'nullable|date',
            'show_on_wall' => 'nullable|boolean',
            'display_name' => 'nullable|string|max:255',
        ]);

        $fundraiser = $request->user();

        DB::beginTransaction();
        try {
            // Find or create donor
            $donor = Donor::firstOrCreate(
                ['email' => $request->email],
                [
                    'name' => $request->name,
                    'phone' => $request->phone,
                    'show_on_wall' => $request->show_on_wall ?? false,
                    'display_name' => $request->display_name ?? null,
                ]
            );

            // Update donor info if it exists
            if ($donor->wasRecentlyCreated === false) {
                $donor->update([
                    'name' => $request->name,
                    'phone' => $request->phone ?? $donor->phone,
                    'show_on_wall' => $request->show_on_wall ?? $donor->show_on_wall,
                    'display_name' => $request->display_name ?? $donor->display_name,
                ]);
            }

            // Create or update fundraiser-donor relationship
            $fundraiserDonor = FundraiserDonor::firstOrCreate(
                [
                    'fundraiser_id' => $fundraiser->id,
                    'donor_id' => $donor->id,
                ],
                [
                    'status' => 'contacted',
                    'notes' => $request->notes,
                ]
            );

            // Build purpose field with all relevant information
            $purposeParts = [];
            if (!empty($request->purpose)) {
                $purposeParts[] = $request->purpose;
            }
            if (!empty($request->event_purpose)) {
                $purposeParts[] = 'Event Purpose: ' . $request->event_purpose;
            }
            if (!empty($request->student_donation_type)) {
                $purposeParts[] = 'Student Type: ' . $request->student_donation_type;
            }
            if (!empty($request->donation_type)) {
                $purposeParts[] = 'Donation Type: ' . $request->donation_type;
            }
            if (!empty($request->donation_target)) {
                $purposeParts[] = 'Target: ' . $request->donation_target;
            }
            $purpose = !empty($purposeParts) ? implode(' | ', $purposeParts) : null;

            // Update notes, team_id, cause_id, event_id, and purpose
            $updateData = [];
            if ($request->has('notes')) {
                $updateData['notes'] = $request->notes;
            }
            if ($request->has('team_id')) {
                $updateData['team_id'] = $request->team_id;
            }
            if ($request->has('cause_id')) {
                $updateData['cause_id'] = $request->cause_id;
            }
            if ($request->has('event_id')) {
                $updateData['event_id'] = $request->event_id;
            }
            if (!empty($purpose)) {
                $updateData['purpose'] = $purpose;
            }

            if (!empty($updateData)) {
                $fundraiserDonor->update($updateData);
            }

            // If amount is provided, create a donation record
            if ($request->has('amount') && $request->amount > 0) {
                $donationData = [
                    'donor_id' => $donor->id,
                    'amount' => $request->amount,
                    'purpose' => $purpose,
                    'payment_method' => 'manual',
                    'status' => 'pending',
                    'is_recurring' => $request->is_recurring ?? false,
                ];

                if ($request->team_id) {
                    $donationData['team_id'] = $request->team_id;
                }
                if ($request->cause_id) {
                    $donationData['cause_id'] = $request->cause_id;
                }
                if ($request->event_id) {
                    $donationData['event_id'] = $request->event_id;
                }

                $donation = Donation::create($donationData);

                // Handle recurring donation if needed
                if ($request->is_recurring && $request->recurring_frequency && $request->recurring_start_date) {
                    $recurring = \App\Models\RecurringDonation::create([
                        'donor_id' => $donor->id,
                        'cause_id' => $request->cause_id,
                        'team_id' => $request->team_id,
                        'amount' => $request->amount,
                        'frequency' => $request->recurring_frequency,
                        'start_date' => $request->recurring_start_date,
                        'next_donation_date' => $request->recurring_start_date,
                        'status' => 'active',
                        'purpose' => $purpose,
                    ]);

                    $donation->update(['recurring_donation_id' => $recurring->id]);
                }
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Donor added successfully',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to add donor: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function updateDonorStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:contacted,interested,committed,donated,declined',
            'notes' => 'nullable|string',
            'follow_up_date' => 'nullable|date',
        ]);

        $fundraiser = $request->user();

        $fundraiserDonor = FundraiserDonor::where('id', $id)
            ->where('fundraiser_id', $fundraiser->id)
            ->firstOrFail();

        $fundraiserDonor->update([
            'status' => $request->status,
            'notes' => $request->notes ?? $fundraiserDonor->notes,
            'follow_up_date' => $request->follow_up_date ?? $fundraiserDonor->follow_up_date,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Donor status updated successfully',
        ]);
    }

    public function generatePaymentLink(Request $request, $id)
    {
        $request->validate([
            'amount' => 'required|numeric|min:1',
            'cause_id' => 'nullable|exists:causes,id',
            'team_id' => 'nullable|exists:teams,id',
        ]);

        $fundraiser = $request->user();

        $fundraiserDonor = FundraiserDonor::where('id', $id)
            ->where('fundraiser_id', $fundraiser->id)
            ->with('donor')
            ->firstOrFail();

        // Generate a unique payment link with pre-filled donor info
        $baseUrl = config('app.frontend_url', 'http://localhost:3000');
        $params = http_build_query([
            'email' => $fundraiserDonor->donor->email,
            'name' => $fundraiserDonor->donor->name,
            'amount' => $request->amount,
            'cause_id' => $request->cause_id,
            'team_id' => $request->team_id,
        ]);

        $paymentLink = $baseUrl . '/donate?' . $params;

        return response()->json([
            'success' => true,
            'link' => $paymentLink,
        ]);
    }

    public function getDonorDetails(Request $request, $donorId)
    {
        $fundraiser = $request->user();

        // Get donor with all donations and related data
        $donor = Donor::with([
            'donations' => function($query) {
                $query->with(['cause', 'team'])
                      ->orderBy('created_at', 'desc');
            }
        ])->find($donorId);

        if (!$donor) {
            return response()->json([
                'success' => false,
                'message' => 'Donor not found',
            ], 404);
        }

        // Check if donor is tracked by this fundraiser
        $isTracked = FundraiserDonor::where('donor_id', $donor->id)
            ->where('fundraiser_id', $fundraiser->id)
            ->first();

        // Format donations with all details
        $donations = $donor->donations->map(function($donation) use ($donor) {
            return [
                'id' => $donation->id,
                'amount' => (float) $donation->amount,
                'payment_method' => $donation->payment_method,
                'status' => $donation->status,
                'transaction_id' => $donation->transaction_id,
                'payu_transaction_id' => $donation->payu_transaction_id,
                'purpose' => $donation->purpose,
                'show_on_wall' => $donation->show_on_wall,
                'display_name' => $donation->display_name,
                'donor' => [
                    'show_on_wall' => $donor->show_on_wall,
                    'display_name' => $donor->display_name,
                ],
                'cause' => $donation->cause ? [
                    'id' => $donation->cause->id,
                    'name' => $donation->cause->name,
                    'slug' => $donation->cause->slug,
                ] : null,
                'team' => $donation->team ? [
                    'id' => $donation->team->id,
                    'name' => $donation->team->name,
                    'slug' => $donation->team->slug,
                ] : null,
                'created_at' => $donation->created_at,
                'is_recurring' => $donation->is_recurring,
                'notes' => $donation->notes,
            ];
        });

        $totalDonated = $donor->donations->where('status', 'completed')->sum('amount');
        $completedCount = $donor->donations->where('status', 'completed')->count();

        return response()->json([
            'success' => true,
            'donor' => [
                'id' => $donor->id,
                'name' => $donor->name,
                'email' => $donor->email,
                'phone' => $donor->phone,
                'address' => $donor->address,
                'pan_number' => $donor->pan_number,
                'created_at' => $donor->created_at,
            ],
            'donations' => $donations,
            'stats' => [
                'total_donations' => $donor->donations->count(),
                'completed_donations' => $completedCount,
                'total_donated' => (float) $totalDonated,
            ],
            'is_tracked' => $isTracked ? [
                'id' => $isTracked->id,
                'status' => $isTracked->status,
                'notes' => $isTracked->notes,
                'follow_up_date' => $isTracked->follow_up_date,
            ] : null,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully',
        ]);
    }

    public function toggleDonationWallVisibility(Request $request, $donationId)
    {
        $donation = Donation::findOrFail($donationId);

        // Only allow removal (setting to false), not adding
        // Because donors already chose their preference when donating
        $donation->update([
            'show_on_wall' => false, // Explicitly set to false to hide from wall
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Donation removed from donor wall successfully',
            'donation' => $donation->fresh(['donor', 'cause', 'team']),
        ]);
    }
}



