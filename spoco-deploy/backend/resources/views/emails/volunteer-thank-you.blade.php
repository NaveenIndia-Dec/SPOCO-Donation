<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Thank You for Your Volunteer Registration</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>

        <h2 style="color: #f97316;">Thank You for Your Volunteer Registration!</h2>
        
        <p>Dear {{ $data['name'] }},</p>
        
        <p>Thank you for your interest in volunteering with SPOCO (Sports Promotion and Development Co-operative). We have received your registration and truly appreciate your willingness to contribute to our mission of empowering young athletes.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Your Registration Details:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{ $data['name'] }}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> {{ $data['email'] }}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> {{ $data['phone'] ?? 'N/A' }}</p>
            @if(!empty($data['residential_phone']))
            <p style="margin: 5px 0;"><strong>Residential Phone:</strong> {{ $data['residential_phone'] }}</p>
            @endif
            @if(!empty($data['street_address']))
            <p style="margin: 5px 0;"><strong>Street Address:</strong> {{ $data['street_address'] }}</p>
            @endif
            @if(!empty($data['city']))
            <p style="margin: 5px 0;"><strong>City:</strong> {{ $data['city'] }}</p>
            @endif
            @if(!empty($data['zip_code']))
            <p style="margin: 5px 0;"><strong>Zip Code:</strong> {{ $data['zip_code'] }}</p>
            @endif
            @if(!empty($data['state']))
            <p style="margin: 5px 0;"><strong>State:</strong> {{ $data['state'] }}</p>
            @endif
            @if(!empty($data['country']))
            <p style="margin: 5px 0;"><strong>Country:</strong> {{ $data['country'] }}</p>
            @endif
            @if(!empty($data['occupation']))
            <p style="margin: 5px 0;"><strong>Occupation:</strong> {{ $data['occupation'] }}</p>
            @endif
            @if(!empty($data['volunteer_work']))
            <p style="margin: 5px 0;"><strong>Volunteer Work:</strong> {{ $data['volunteer_work'] }}</p>
            @endif
            @if(!empty($data['visiting_status']))
            <p style="margin: 5px 0;"><strong>Visiting Status:</strong> {{ $data['visiting_status'] }}</p>
            @endif
        </div>
        
        <p>Our team will review your registration and get back to you shortly with next steps. We are excited about the possibility of working together to make a positive impact in the lives of young athletes.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Team</strong><br>
            Sports Promotion and Development Co-operative Ltd<br>
            Registration No: DRL:7171:OF1983
        </p>
    </div>
</body>
</html>

