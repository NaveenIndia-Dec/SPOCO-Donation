<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Thank You for Contacting SPOCO</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>
        
        <h2 style="color: #f97316;">Thank You for Contacting SPOCO</h2>
        
        <p>Dear {{ $data['name'] }},</p>
        
        <p>Thank you for contacting SPOCO. We have received your enquiry and will get back to you soon.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Your Enquiry Details:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{ $data['name'] }}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> {{ $data['email'] }}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> {{ $data['phone'] }}</p>
            @if(!empty($data['subject']))
            <p style="margin: 5px 0;"><strong>Subject:</strong> {{ $data['subject'] }}</p>
            @endif
            @if(!empty($data['message']))
            <p style="margin: 5px 0;"><strong>Message:</strong> {{ $data['message'] }}</p>
            @endif
        </div>
        
        <p>Our team will review your enquiry and respond to you shortly.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Team</strong><br>
            Sports Promotion and Development Co-operative Ltd
        </p>
    </div>
</body>
</html>

