<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Volunteer Registration Received</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Logo -->
        <div style="text-align: center; margin-bottom: 30px;">
            <img src="{{ config('app.frontend_url') }}/SPOCO Main-Logo.png" alt="SPOCO Logo" style="max-width: 200px; height: auto;" />
        </div>

        <h2 style="color: #f97316;">New Volunteer Registration Received</h2>
        
        <p>Hello SPOCO Team,</p>
        
        <p>A new volunteer registration has been submitted through the website. Please find the details below:</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #f97316;">Volunteer Registration Details:</h3>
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
            <p style="margin: 5px 0;"><strong>Registration Date:</strong> {{ now()->format('d M Y, h:i A') }}</p>
        </div>
        
        <p>Please review this registration and contact the volunteer at your earliest convenience.</p>
        
        <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>SPOCO Website System</strong>
        </p>
    </div>
</body>
</html>

