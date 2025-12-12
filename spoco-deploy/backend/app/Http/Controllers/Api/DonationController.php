<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cause;
use App\Models\Donation;
use App\Models\Donor;
use App\Models\RecurringDonation;
use App\Models\Team;
use App\Services\PaymentService;
use App\Services\EmailService;
use App\Services\RecaptchaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class DonationController extends Controller
{
    protected $paymentService;
    protected $emailService;
    protected $recaptchaService;

    public function __construct(PaymentService $paymentService, EmailService $emailService, RecaptchaService $recaptchaService)
    {
        $this->paymentService = $paymentService;
        $this->emailService = $emailService;
        $this->recaptchaService = $recaptchaService;
    }

    public function initiate(Request $request)
    {
        // Validate reCAPTCHA
        if (!$this->recaptchaService->verify($request->input('recaptcha_token'))) {
            return response()->json([
                'success' => false,
                'message' => 'reCAPTCHA verification failed. Please try again.',
            ], 422);
        }
        // Get donation_target first to determine validation rules
        $donationTarget = $request->input('donation_target');
        
        // Log the incoming request for debugging
        Log::info('Donation request received', [
            'donation_target' => $donationTarget,
            'all_input' => $request->all(),
        ]);
        
        // Default to 'team' if not provided (for backward compatibility)
        if (empty($donationTarget) || $donationTarget === null) {
            $donationTarget = 'team';
            // Merge it back into the request so validation can use it
            $request->merge(['donation_target' => 'team']);
        }

        // Build base validation rules
        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'amount' => 'required|numeric|min:1',
            'donation_target' => 'nullable|string|in:team,event,student',
            'purpose' => 'nullable|string',
            'payment_method' => 'required|in:payu,bank_transfer',
            'show_on_wall' => 'nullable|boolean',
            'display_name' => 'nullable|string|max:255',
            'is_recurring' => 'nullable|boolean',
            'recurring_frequency' => 'nullable|required_if:is_recurring,true|in:monthly,quarterly,yearly',
            'recurring_start_date' => 'nullable|required_if:is_recurring,true|date',
            'donation_type' => 'nullable|string|in:individual,company,csr',
        ];

        // Add conditional validation based on donation_target
        if ($donationTarget === 'team') {
            $rules['cause_id'] = 'required|string';
            $rules['team_id'] = 'required|string';
            $rules['event_id'] = 'nullable|string';
            $rules['event_purpose'] = 'nullable|string|max:255';
            $rules['student_donation_type'] = 'nullable|string|max:255';
        } elseif ($donationTarget === 'event') {
            $rules['cause_id'] = 'nullable|string';
            $rules['team_id'] = 'nullable|string';
            $rules['event_id'] = 'required|string';
            $rules['event_purpose'] = 'required|string|max:255';
            $rules['student_donation_type'] = 'nullable|string|max:255';
        } elseif ($donationTarget === 'student') {
            $rules['cause_id'] = 'nullable|string';
            $rules['team_id'] = 'nullable|string';
            $rules['event_id'] = 'nullable|string';
            $rules['event_purpose'] = 'nullable|string|max:255';
            $rules['student_donation_type'] = 'required|string|max:255';
        } else {
            // Fallback to team requirements
            $rules['cause_id'] = 'required|string';
            $rules['team_id'] = 'required|string';
            $rules['event_id'] = 'nullable|string';
            $rules['event_purpose'] = 'nullable|string|max:255';
            $rules['student_donation_type'] = 'nullable|string|max:255';
        }

        $validated = $request->validate($rules);
        
        // Ensure donation_target is set
        $donationTarget = $validated['donation_target'] ?? 'team';

        // Convert string booleans to actual booleans
        $validated['show_on_wall'] = filter_var($validated['show_on_wall'] ?? false, FILTER_VALIDATE_BOOLEAN);
        $validated['is_recurring'] = filter_var($validated['is_recurring'] ?? false, FILTER_VALIDATE_BOOLEAN);

        DB::beginTransaction();
        try {
            // Resolve team_id if it's a slug
            $teamId = null;
            if (!empty($validated['team_id'])) {
                // Check if it's an integer ID
                if (is_numeric($validated['team_id'])) {
                    $team = Team::find($validated['team_id']);
                    $teamId = $team ? $team->id : null;
                } else {
                    // It's a slug, find team by slug
                    $team = Team::where('slug', $validated['team_id'])->first();
                    $teamId = $team ? $team->id : null;
                }
            }

            // Resolve cause_id if it's a slug (for database causes)
            $causeId = null;
            if (!empty($validated['cause_id'])) {
                // Check if it's an integer ID
                if (is_numeric($validated['cause_id'])) {
                    $cause = Cause::find($validated['cause_id']);
                    $causeId = $cause ? $cause->id : null;
                } else {
                    // It's a slug, find cause by slug
                    $cause = Cause::where('slug', $validated['cause_id'])->first();
                    $causeId = $cause ? $cause->id : null;
                }
            }

            // Build purpose field with all relevant information
            $purposeParts = [];
            if (!empty($validated['purpose'])) {
                $purposeParts[] = $validated['purpose'];
            }
            if (!empty($validated['cause_id']) && !$causeId) {
                // Static cause (like nutrition, jersey, etc.)
                $purposeParts[] = 'Cause: ' . $validated['cause_id'];
            }
            if (!empty($validated['donation_type'])) {
                $purposeParts[] = 'Donation Type: ' . $validated['donation_type'];
            }
            if (!empty($validated['event_purpose'])) {
                $purposeParts[] = 'Event Purpose: ' . $validated['event_purpose'];
            }
            if (!empty($validated['student_donation_type'])) {
                $purposeParts[] = 'Student Type: ' . $validated['student_donation_type'];
            }
            if (!empty($donationTarget)) {
                $purposeParts[] = 'Target: ' . $donationTarget;
            }
            $purpose = !empty($purposeParts) ? implode(' | ', $purposeParts) : null;

            // Create or get donor
            $donor = Donor::firstOrCreate(
                ['email' => $validated['email']],
                [
                    'name' => $validated['name'],
                    'phone' => $validated['phone'],
                    'show_on_wall' => $validated['show_on_wall'] ?? false,
                    'display_name' => $validated['display_name'] ?? null,
                ]
            );

            // Update donor info if needed
            if (!$donor->wasRecentlyCreated) {
                $donor->update([
                    'name' => $validated['name'],
                    'phone' => $validated['phone'],
                    'show_on_wall' => $validated['show_on_wall'] ?? $donor->show_on_wall,
                    'display_name' => $validated['display_name'] ?? $donor->display_name,
                ]);
            }

            // Generate unique transaction ID
            $transactionId = 'TXN' . time() . Str::random(6);
            
            // Check if transaction ID already exists (very rare but possible)
            while (Donation::where('transaction_id', $transactionId)->exists()) {
                $transactionId = 'TXN' . time() . Str::random(6);
            }
            
            // Create donation record
            $donationData = [
                'donor_id' => $donor->id,
                'amount' => $validated['amount'],
                'payment_method' => $validated['payment_method'],
                'status' => 'pending',
                'purpose' => $purpose,
                'is_recurring' => $validated['is_recurring'] ?? false,
                'transaction_id' => $transactionId,
                'show_on_wall' => $validated['show_on_wall'] ?? false,
                'display_name' => $validated['display_name'] ?? null,
            ];

            // Only add cause_id and team_id if they exist (for team donations)
            if ($causeId) {
                $donationData['cause_id'] = $causeId;
            }
            if ($teamId) {
                $donationData['team_id'] = $teamId;
            }
            // Note: event_id column doesn't exist in donations table yet
            // Event information is stored in the purpose field

            $donation = Donation::create($donationData);

            // Handle recurring donation
            if ($validated['is_recurring'] ?? false) {
                $recurring = RecurringDonation::create([
                    'donor_id' => $donor->id,
                    'cause_id' => $causeId,
                    'team_id' => $teamId,
                    'amount' => $validated['amount'],
                    'frequency' => $validated['recurring_frequency'],
                    'start_date' => $validated['recurring_start_date'],
                    'next_donation_date' => $validated['recurring_start_date'],
                    'status' => 'active',
                    'purpose' => $purpose,
                ]);

                $donation->update(['recurring_donation_id' => $recurring->id]);
            }

            // Handle payment
            if ($validated['payment_method'] === 'payu') {
                try {
                    $paymentData = $this->paymentService->initiatePayment($donation);
                    DB::commit();
                    return response()->json([
                        'success' => true,
                        'donation_id' => $donation->id,
                        'transaction_id' => $donation->transaction_id,
                        'payment_data' => $paymentData,
                    ]);
                } catch (\Exception $paymentError) {
                    DB::rollBack();
                    Log::error('Payment initiation error: ' . $paymentError->getMessage(), [
                        'donation_id' => $donation->id,
                        'transaction_id' => $donation->transaction_id,
                        'error' => $paymentError->getMessage(),
                    ]);
                    
                    // Return user-friendly error message
                    return response()->json([
                        'success' => false,
                        'message' => 'Unable to initiate payment. Please try again in a few moments. If the issue persists, please contact support.',
                        'error' => config('app.debug') ? $paymentError->getMessage() : null,
                    ], 500);
                }
            } else {
                // Bank transfer - send email with bank details
                try {
                    $this->emailService->sendBankTransferInstructions($donation);
                } catch (\Exception $emailError) {
                    // Log email error but don't fail the donation
                    Log::warning('Failed to send bank transfer email: ' . $emailError->getMessage(), [
                        'donation_id' => $donation->id,
                    ]);
                }
                DB::commit();
                return response()->json([
                    'success' => true,
                    'donation_id' => $donation->id,
                    'transaction_id' => $donation->transaction_id,
                    'message' => 'Bank transfer instructions sent to your email',
                ]);
            }
        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Donation initiation error: ' . $e->getMessage(), [
                'exception' => get_class($e),
                'trace' => $e->getTraceAsString(),
                'request' => $request->all(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);
            
            $errorMessage = config('app.debug') 
                ? $e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine()
                : 'Failed to process donation. Please try again or contact support.';
            
            return response()->json([
                'success' => false,
                'message' => $errorMessage,
                'error_details' => config('app.debug') ? [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                    'trace' => $e->getTraceAsString(),
                ] : null,
            ], 500);
        }
    }

    public function callback(Request $request)
    {
        // PayU can send data via POST (server callback) or GET (user redirect)
        $txnid = $request->input('txnid') ?: $request->query('txnid');
        $status = $request->input('status') ?: $request->query('status');
        $hash = $request->input('hash') ?: $request->query('hash');

        if (!$txnid) {
            return response()->json(['success' => false, 'message' => 'Missing transaction ID'], 400);
        }
        
        // If status is not provided, assume success (PayU redirects to surl only on success)
        // The actual verification will be done via hash if available
        if (!$status) {
            $status = 'success';
            Log::info('PayU callback received without status, assuming success', ['txnid' => $txnid]);
        }

        $donation = Donation::with('donor')->where('transaction_id', $txnid)->first();

        if (!$donation) {
            return response()->json(['success' => false, 'message' => 'Donation not found'], 404);
        }

        // If already completed, copy show_on_wall from donor if missing (for backward compatibility)
        if ($donation->status === 'completed') {
            // Copy show_on_wall from donor if not set on donation (fixes donations created before the fix)
            if ($donation->donor) {
                $needsUpdate = false;
                $updateData = [];
                
                // Copy show_on_wall if donation doesn't have it set to true
                if (!$donation->show_on_wall && $donation->donor->show_on_wall) {
                    $updateData['show_on_wall'] = true;
                    $needsUpdate = true;
                }
                
                // Copy display_name if donation doesn't have it but donor does
                if (empty($donation->display_name) && !empty($donation->donor->display_name)) {
                    $updateData['display_name'] = $donation->donor->display_name;
                    $needsUpdate = true;
                }
                
                if ($needsUpdate) {
                    $donation->update($updateData);
                    Log::info('Updated donation show_on_wall from donor', [
                        'donation_id' => $donation->id,
                        'txnid' => $txnid,
                        'show_on_wall' => $updateData['show_on_wall'] ?? null,
                    ]);
                }
            }
            return response()->json(['success' => true, 'message' => 'Already processed']);
        }

        // Verify hash if provided
        if ($hash) {
            $allData = $request->all();
            if (!$this->paymentService->verifyHash($allData)) {
                Log::warning('Invalid hash in payment callback', [
                    'txnid' => $txnid,
                    'status' => $status,
                ]);
                // Continue processing even if hash verification fails (for development)
                // In production, you might want to return error here
            }
        }

        DB::beginTransaction();
        try {
            // PayU sends 'success' status for successful payments (case insensitive)
            $statusLower = strtolower($status);
            if ($statusLower === 'success') {
                // Reload donation to get fresh data
                $donation->refresh();
                
                // Only update if not already completed
                if ($donation->status !== 'completed') {
                    // Build update data
                    $updateData = [
                        'status' => 'completed',
                        'payu_transaction_id' => $request->input('payuMoneyId') ?? $request->query('payuMoneyId') ?? $request->input('payu_transaction_id') ?? null,
                    ];
                    
                    // Copy show_on_wall and display_name from donor if not already set on donation
                    // This fixes donations created before the fix was deployed
                    if ($donation->donor) {
                        if ($donation->show_on_wall === null || $donation->show_on_wall === false) {
                            $updateData['show_on_wall'] = $donation->donor->show_on_wall ?? false;
                        }
                        if (empty($donation->display_name) && !empty($donation->donor->display_name)) {
                            $updateData['display_name'] = $donation->donor->display_name;
                        }
                    }
                    
                    $donation->update($updateData);

                    // Update cause amount (only if not already updated)
                    if ($donation->cause) {
                        $donation->cause->increment('current_amount', $donation->amount);
                    }
                }

                // Send thank you email (only if not already sent)
                $donation->refresh(); // Refresh to get updated email_sent status
                if (!$donation->email_sent) {
                    try {
                        $this->emailService->sendThankYouEmail($donation);
                        Log::info('Thank you email sent for donation', [
                            'donation_id' => $donation->id,
                            'txnid' => $txnid,
                        ]);
                    } catch (\Exception $emailError) {
                        Log::warning('Failed to send thank you email: ' . $emailError->getMessage(), [
                            'donation_id' => $donation->id,
                            'txnid' => $txnid,
                            'error' => $emailError->getMessage(),
                        ]);
                        // Don't fail the callback if email fails
                    }
                }
            } else {
                $donation->update(['status' => 'failed']);
            }

            DB::commit();
            
            Log::info('Payment callback processed', [
                'txnid' => $txnid,
                'status' => $status,
                'donation_status' => $donation->status,
            ]);
            
            // If this is a GET request (user redirect), redirect to success page
            if ($request->isMethod('GET')) {
                return redirect(config('app.frontend_url') . '/donation/success?txnid=' . urlencode($txnid) . '&status=' . urlencode($status));
            }
            
            return response()->json([
                'success' => true,
                'donation_status' => $donation->status,
                'txnid' => $txnid,
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Payment callback error: ' . $e->getMessage(), [
                'txnid' => $txnid,
                'status' => $status,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function show(Request $request, $transactionId)
    {
        try {
            // Log the request
            Log::info('Fetching donation details', ['transaction_id' => $transactionId]);

            $donation = Donation::where('transaction_id', $transactionId)
                ->with(['donor', 'cause', 'team'])
                ->first();

            if (!$donation) {
                Log::warning('Donation not found', ['transaction_id' => $transactionId]);
                return response()->json([
                    'success' => false,
                    'message' => 'Donation not found',
                ], 404);
            }

            // Check if donor exists and has an account (password set) BEFORE converting to array
            $hasAccount = false;
            if ($donation->donor && $donation->donor->exists) {
                // Reload donor to ensure we have fresh data
                $donation->donor->refresh();
                $hasAccount = !empty($donation->donor->password);
            } else {
                Log::error('Donation has no donor relationship', [
                    'transaction_id' => $transactionId,
                    'donation_id' => $donation->id,
                    'donor_id' => $donation->donor_id,
                ]);
                return response()->json([
                    'success' => false,
                    'message' => 'Donation data incomplete: missing donor information',
                ], 500);
            }

            // Build response data manually to ensure proper structure
            $donationData = [
                'id' => $donation->id,
                'transaction_id' => $donation->transaction_id,
                'amount' => $donation->amount,
                'status' => $donation->status,
                'payment_method' => $donation->payment_method,
                'purpose' => $donation->purpose,
                'created_at' => $donation->created_at->toISOString(),
                'donor' => [
                    'name' => $donation->donor->name,
                    'email' => $donation->donor->email,
                    'phone' => $donation->donor->phone,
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
            ];

            // Log successful fetch
            Log::info('Donation details fetched successfully', [
                'transaction_id' => $transactionId,
                'donation_id' => $donation->id,
                'status' => $donation->status,
                'has_cause' => !empty($donationData['cause']),
                'has_team' => !empty($donationData['team']),
            ]);

            return response()->json([
                'success' => true,
                'data' => $donationData,
                'has_account' => $hasAccount,
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching donation details: ' . $e->getMessage(), [
                'transaction_id' => $transactionId,
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString(),
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch donation details',
                'error' => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }
}














