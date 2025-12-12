<?php

namespace App\Services;

use App\Models\Donation;
use Illuminate\Support\Facades\Mail;

class EmailService
{
    public function sendThankYouEmail(Donation $donation): void
    {
        try {
            $donor = $donation->donor;
            $cause = $donation->cause;
            $team = $donation->team;

            $subject = 'Thank You for Your Donation to SPOCO';
            
            Mail::send('emails.thank-you', [
                'donation' => $donation,
                'donor' => $donor,
                'cause' => $cause,
                'team' => $team,
            ], function ($message) use ($donor, $subject) {
                $message->from('donate@spoco.org', 'SPOCO Donation')
                        ->to($donor->email, $donor->name)
                        ->cc('donate@spoco.org', 'SPOCO Team')
                        ->subject($subject);
            });

            $donation->update(['email_sent' => true]);
        } catch (\Exception $e) {
            \Log::error('Failed to send thank you email: ' . $e->getMessage(), [
                'donation_id' => $donation->id,
                'donor_email' => $donation->donor->email ?? 'unknown',
                'error' => $e->getMessage(),
            ]);
            throw $e;
        }
    }

    public function sendBankTransferInstructions(Donation $donation): void
    {
        $donor = $donation->donor;
        $cause = $donation->cause;
        $team = $donation->team;

        $subject = 'Bank Transfer Instructions - SPOCO Donation';
        
        Mail::send('emails.bank-transfer', [
            'donation' => $donation,
            'donor' => $donor,
            'cause' => $cause,
            'team' => $team,
            'bankDetails' => [
                'account_name' => config('services.bank.account_name'),
                'account_number' => config('services.bank.account_number'),
                'ifsc_code' => config('services.bank.ifsc_code'),
                'micr_code' => config('services.bank.micr_code'),
            ],
        ], function ($message) use ($donor, $subject) {
            $message->from('donate@spoco.org', 'SPOCO Donation')
                    ->to($donor->email, $donor->name)
                    ->cc('donate@spoco.org', 'SPOCO Team')
                    ->subject($subject);
        });

        $donation->update(['email_sent' => true]);
    }

    public function sendContactEmail(array $data): void
    {
        // Send confirmation email to user
        $userSubject = 'Thank You for Contacting SPOCO';
        Mail::send('emails.contact-user', [
            'data' => $data,
        ], function ($message) use ($userSubject, $data) {
            $message->from('donate@spoco.org', 'SPOCO Team')
                    ->to($data['email'], $data['name'])
                    ->subject($userSubject);
        });

        // Send notification email to SPOCO team
        $teamSubject = 'New Contact Form Query Received - SPOCO';
        Mail::send('emails.contact-team', [
            'data' => $data,
        ], function ($message) use ($teamSubject) {
            $message->from('donate@spoco.org', 'SPOCO Website')
                    ->to('donate@spoco.org', 'SPOCO Team')
                    ->subject($teamSubject);
        });
    }

    public function sendVolunteerRegistrationEmail(array $data): void
    {
        // Send thank you email to volunteer
        $userSubject = 'Thank You for Your Volunteer Registration - SPOCO';
        Mail::send('emails.volunteer-thank-you', [
            'data' => $data,
        ], function ($message) use ($userSubject, $data) {
            $message->from('donate@spoco.org', 'SPOCO Team')
                    ->to($data['email'], $data['name'])
                    ->subject($userSubject);
        });

        // Send notification email to SPOCO team
        $teamSubject = 'New Volunteer Registration Received - SPOCO';
        Mail::send('emails.volunteer-team', [
            'data' => $data,
        ], function ($message) use ($teamSubject) {
            $message->from('donate@spoco.org', 'SPOCO Website')
                    ->to('donate@spoco.org', 'SPOCO Team')
                    ->subject($teamSubject);
        });
    }

    public function sendScheduleDemoEmail(array $data): void
    {
        $subject = 'Schedule Demo Request - SPOCO';
        
        // Send to both user and donate@spoco.org
        Mail::send('emails.schedule-demo', [
            'data' => $data,
        ], function ($message) use ($subject, $data) {
            $message->from('donate@spoco.org', 'SPOCO Team')
                    ->to($data['email'], $data['name'])
                    ->cc('donate@spoco.org', 'SPOCO Team')
                    ->subject($subject);
        });
    }

    public function sendEngageWithSpocoEmail(array $data): void
    {
        // Send confirmation email to user
        $userSubject = 'Thank You for Your Interest in Engaging with SPOCO';
        Mail::send('emails.engage-with-spoco-user', [
            'data' => $data,
        ], function ($message) use ($userSubject, $data) {
            $message->from('donate@spoco.org', 'SPOCO Team')
                    ->to($data['email'], $data['name'])
                    ->subject($userSubject);
        });

        // Send notification email to SPOCO team
        $teamSubject = 'New Engage with SPOCO Request Received';
        Mail::send('emails.engage-with-spoco-team', [
            'data' => $data,
        ], function ($message) use ($teamSubject) {
            $message->from('donate@spoco.org', 'SPOCO Website')
                    ->to('donate@spoco.org', 'SPOCO Team')
                    ->subject($teamSubject);
        });
    }
}














