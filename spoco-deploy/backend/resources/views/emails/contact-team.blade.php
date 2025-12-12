<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Contact Form Query - SPOCO</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>
        
        <h2 style="color: #f97316;">New Contact Form Query Received</h2>
        
        <p>Hello SPOCO Team,</p>
        
        <p>You have received a new contact form query from the SPOCO website. Please review the details below and respond to the user at your earliest convenience.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #f97316;">
            <h3 style="margin-top: 0; color: #f97316;">Contact Form Details:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{ $data['name'] }}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:{{ $data['email'] }}" style="color: #f97316;">{{ $data['email'] }}</a></p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> <a href="tel:{{ $data['phone'] }}" style="color: #f97316;">{{ $data['phone'] }}</a></p>
            @if(!empty($data['subject']))
            <p style="margin: 5px 0;"><strong>Subject:</strong> {{ $data['subject'] }}</p>
            @endif
            @if(!empty($data['message']))
            <p style="margin: 5px 0;"><strong>Message:</strong><br>{{ $data['message'] }}</p>
            @endif
            <p style="margin: 10px 0 0 0; padding-top: 10px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
                <strong>Submitted:</strong> {{ now()->format('d M Y, h:i A') }}
            </p>
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #ffc107;">
            <p style="margin: 0; color: #856404;">
                <strong>Action Required:</strong> Please respond to this query within 24-48 hours.
            </p>
        </div>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Website System</strong>
        </p>
    </div>
</body>
</html>

