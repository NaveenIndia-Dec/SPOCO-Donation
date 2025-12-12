<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Bank Transfer Instructions - SPOCO</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>

        <h2 style="color: #f97316;">Bank Transfer Instructions</h2>
        
        <p>Dear {{ $donor->name }},</p>
        
        <p>Thank you for choosing to donate via bank transfer. Please use the following bank details to complete your donation:</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #f97316;">
            <h3 style="margin-top: 0; color: #f97316;">Bank Account Details:</h3>
            <p style="margin: 5px 0;"><strong>Account Name:</strong> {{ $bankDetails['account_name'] }}</p>
            <p style="margin: 5px 0;"><strong>Account Number:</strong> {{ $bankDetails['account_number'] }}</p>
            <p style="margin: 5px 0;"><strong>IFSC Code:</strong> {{ $bankDetails['ifsc_code'] }}</p>
            @if(!empty($bankDetails['micr_code']))
            <p style="margin: 5px 0;"><strong>MICR Code:</strong> {{ $bankDetails['micr_code'] }}</p>
            @endif
        </div>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Donation Details:</h3>
            <p style="margin: 5px 0;"><strong>Amount:</strong> ₹{{ number_format($donation->amount, 2) }}</p>
            <p style="margin: 5px 0;"><strong>Transaction ID:</strong> {{ $donation->transaction_id }}</p>
            @if($cause)
            <p style="margin: 5px 0;"><strong>Cause:</strong> {{ $cause->name }}</p>
            @endif
            @if($team)
            <p style="margin: 5px 0;"><strong>Team:</strong> {{ $team->name }}</p>
            @endif
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #ffc107;">
            <p style="margin: 0; color: #856404;">
                <strong>Important:</strong> Please include the Transaction ID ({{ $donation->transaction_id }}) in the payment remarks/reference while making the transfer. This will help us identify and confirm your donation quickly.
            </p>
        </div>
        
        <p>Once we receive your payment, we will confirm your donation and send you a receipt. This may take 1-2 business days.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Team</strong><br>
            Sports Promotion and Development Co-operative Ltd<br>
            Registration No: DRL:7171:OF1983
        </p>
    </div>
</body>
</html>

