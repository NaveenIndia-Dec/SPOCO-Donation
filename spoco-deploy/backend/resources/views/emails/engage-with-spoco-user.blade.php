<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Thank You for Your Interest in Engaging with SPOCO</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>
        
        <h2 style="color: #f97316;">Thank You for Your Interest in Engaging with SPOCO</h2>
        
        <p>Dear {{ $data['name'] }},</p>
        
        <p>Thank you for your interest in engaging with SPOCO. We have received your request and will get back to you soon.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Your Request Details:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{ $data['name'] }}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> {{ $data['email'] }}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> {{ $data['phone'] }}</p>
            <p style="margin: 5px 0;"><strong>Company:</strong> {{ $data['company'] }}</p>
            <p style="margin: 5px 0;"><strong>Address:</strong> {{ $data['address'] }}</p>
            <p style="margin: 5px 0;"><strong>Activity Type:</strong> {{ $data['activity_type'] }}</p>
        </div>
        
        <p>Our team will review your request and respond to you shortly to coordinate your visit to SPOCO.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Team</strong><br>
            Sports Promotion and Development Co-operative Ltd
        </p>
    </div>
</body>
</html>

