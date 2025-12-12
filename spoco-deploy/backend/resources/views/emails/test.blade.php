<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Test Email</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #f97316;">SPOCO - Test Email</h2>
        <p>{{ $testMessage ?? 'This is a test email from SPOCO donation system.' }}</p>
        <p>If you received this email, the SMTP configuration is working correctly.</p>
        <p style="margin-top: 30px;">
            <strong>Email Configuration:</strong><br>
            From: donate@spoco.org<br>
            SMTP Host: mail.spoco.org<br>
            Port: 465<br>
            Encryption: TLS
        </p>
    </div>
</body>
</html>

