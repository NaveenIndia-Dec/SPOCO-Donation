<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Schedule Demo Request</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>
        
        <h2 style="color: #f97316;">Schedule Demo Request - SPOCO</h2>
        
        <p>Dear {{ $data['name'] }},</p>
        
        <p>Thank you for your interest in scheduling a demo with SPOCO. We have received your request and will contact you soon.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Your Request Details:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{ $data['name'] }}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> {{ $data['email'] }}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> {{ $data['phone'] }}</p>
            @if(!empty($data['team']))
            <p style="margin: 5px 0;"><strong>Team:</strong> {{ $data['team'] }}</p>
            @endif
            @if(!empty($data['preferred_date']))
            <p style="margin: 5px 0;"><strong>Preferred Date:</strong> {{ \Carbon\Carbon::parse($data['preferred_date'])->format('d M Y') }}</p>
            @endif
            @if(!empty($data['preferred_time']))
            <p style="margin: 5px 0;"><strong>Preferred Time:</strong> {{ $data['preferred_time'] }}</p>
            @endif
            @if(!empty($data['discussion_topic']))
            <p style="margin: 5px 0;"><strong>Discussion Topic:</strong> {{ $data['discussion_topic'] }}</p>
            @endif
            @if(!empty($data['message']))
            <p style="margin: 5px 0;"><strong>Additional Message:</strong> {{ $data['message'] }}</p>
            @endif
        </div>
        
        <p>Our team will review your request and get back to you shortly to confirm the demo schedule.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Team</strong><br>
            Sports Promotion and Development Co-operative Ltd
        </p>
    </div>
</body>
</html>



