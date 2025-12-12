<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Thank You for Your Donation</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>
        
        <p>Dear {{ $donor->name }},</p>
        
        <p>We sincerely thank you for your generous contribution to SPOCO.<br>
        Your support helps us continue our mission of empowering young athletes and nurturing sporting talent across communities.</p>
        
        <p>Here are the details of your donation:</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Donor:</strong> {{ $donor->name }}</p>
            <p style="margin: 5px 0;"><strong>Donation:</strong> 
                @if($cause)
                    {{ $cause->name }}
                @elseif($donation->purpose)
                    {{ $donation->purpose }}
                @else
                    General Donation
                @endif
            </p>
            <p style="margin: 5px 0;"><strong>Donation Date:</strong> {{ $donation->created_at->format('d M Y') }}</p>
            <p style="margin: 5px 0;"><strong>Amount:</strong> ₹{{ number_format($donation->amount, 2) }}</p>
            <p style="margin: 5px 0;"><strong>Payment Method:</strong> {{ $donation->payment_method === 'payu' ? 'Online Payment (PayU)' : 'Bank Transfer' }}</p>
            <p style="margin: 5px 0;"><strong>Payment ID:</strong> {{ $donation->transaction_id }}</p>
        </div>
        
        <p style="margin: 20px 0;">
            <strong>Receipt Link:</strong> 
            <a href="{{ config('app.frontend_url') }}/donor/dashboard" style="color: #f97316; text-decoration: underline;">
                {{ config('app.frontend_url') }}/donor/dashboard
            </a>
        </p>
        <p style="margin: 10px 0;">
            <em>You can download your receipt from your donor dashboard after logging in.</em>
        </p>
        
        <p>Every contribution no matter the amount or purpose plays an important role in helping us promote sports, education, and opportunity for all.<br>
        Your belief in our vision truly makes a difference.</p>
        
        <p style="margin-top: 30px;">
            With heartfelt gratitude,<br>
            <strong>Team SPOCO</strong><br>
            Sports Promotion and Development Co-operative Ltd
        </p>
        
        <p style="margin-top: 20px; font-size: 12px; color: #666;">
            <strong>Registered Details:</strong><br>
            CSR1 | 12A | 80G | Registration No: DRL:7171:OF1983
        </p>
    </div>
</body>
</html>









