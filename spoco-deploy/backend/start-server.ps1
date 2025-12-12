# SPOCO Donation Backend - Server Startup Script

Write-Host "Starting SPOCO Donation Backend Server..." -ForegroundColor Green

# Check if MySQL is running
Write-Host "`nChecking MySQL service..." -ForegroundColor Yellow
$mysqlService = Get-Service -Name "MySQL*" -ErrorAction SilentlyContinue
if (-not $mysqlService -or $mysqlService.Status -ne 'Running') {
    Write-Host "Warning: MySQL service is not running!" -ForegroundColor Red
    Write-Host "Please start MySQL service first:" -ForegroundColor Yellow
    Write-Host "  1. Open Services (Win + R, type 'services.msc')" -ForegroundColor Yellow
    Write-Host "  2. Find 'MySQL' service" -ForegroundColor Yellow
    Write-Host "  3. Right-click and select 'Start'" -ForegroundColor Yellow
    Write-Host "`nOr run: Start-Service MySQL*" -ForegroundColor Yellow
    $continue = Read-Host "`nPress Enter to continue anyway, or 'N' to exit"
    if ($continue -eq 'N') {
        exit
    }
} else {
    Write-Host "MySQL service is running ✓" -ForegroundColor Green
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "Error: .env file not found!" -ForegroundColor Red
    Write-Host "Please create .env file from .env.example" -ForegroundColor Yellow
    exit 1
}

# Check if database exists
Write-Host "`nChecking database connection..." -ForegroundColor Yellow
try {
    php artisan migrate:status | Out-Null
    Write-Host "Database connection successful ✓" -ForegroundColor Green
} catch {
    Write-Host "Warning: Database connection failed!" -ForegroundColor Yellow
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "  1. MySQL is running" -ForegroundColor Yellow
    Write-Host "  2. Database 'spoco_donation' exists" -ForegroundColor Yellow
    Write-Host "  3. Database credentials in .env are correct" -ForegroundColor Yellow
    $continue = Read-Host "`nPress Enter to continue anyway, or 'N' to exit"
    if ($continue -eq 'N') {
        exit
    }
}

# Clear caches
Write-Host "`nClearing caches..." -ForegroundColor Yellow
php artisan config:clear | Out-Null
php artisan cache:clear | Out-Null
Write-Host "Caches cleared ✓" -ForegroundColor Green

# Start server
Write-Host "`nStarting Laravel development server..." -ForegroundColor Green
Write-Host "Server will be available at: http://localhost:8000" -ForegroundColor Cyan
Write-Host "API endpoint: http://localhost:8000/api" -ForegroundColor Cyan
Write-Host "`nPress Ctrl+C to stop the server`n" -ForegroundColor Yellow

php artisan serve --host=127.0.0.1 --port=8000

Write-Host "Starting SPOCO Donation Backend Server..." -ForegroundColor Green

# Check if MySQL is running
Write-Host "`nChecking MySQL service..." -ForegroundColor Yellow
$mysqlService = Get-Service -Name "MySQL*" -ErrorAction SilentlyContinue
if (-not $mysqlService -or $mysqlService.Status -ne 'Running') {
    Write-Host "Warning: MySQL service is not running!" -ForegroundColor Red
    Write-Host "Please start MySQL service first:" -ForegroundColor Yellow
    Write-Host "  1. Open Services (Win + R, type 'services.msc')" -ForegroundColor Yellow
    Write-Host "  2. Find 'MySQL' service" -ForegroundColor Yellow
    Write-Host "  3. Right-click and select 'Start'" -ForegroundColor Yellow
    Write-Host "`nOr run: Start-Service MySQL*" -ForegroundColor Yellow
    $continue = Read-Host "`nPress Enter to continue anyway, or 'N' to exit"
    if ($continue -eq 'N') {
        exit
    }
} else {
    Write-Host "MySQL service is running ✓" -ForegroundColor Green
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "Error: .env file not found!" -ForegroundColor Red
    Write-Host "Please create .env file from .env.example" -ForegroundColor Yellow
    exit 1
}

# Check if database exists
Write-Host "`nChecking database connection..." -ForegroundColor Yellow
try {
    php artisan migrate:status | Out-Null
    Write-Host "Database connection successful ✓" -ForegroundColor Green
} catch {
    Write-Host "Warning: Database connection failed!" -ForegroundColor Yellow
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "  1. MySQL is running" -ForegroundColor Yellow
    Write-Host "  2. Database 'spoco_donation' exists" -ForegroundColor Yellow
    Write-Host "  3. Database credentials in .env are correct" -ForegroundColor Yellow
    $continue = Read-Host "`nPress Enter to continue anyway, or 'N' to exit"
    if ($continue -eq 'N') {
        exit
    }
}

# Clear caches
Write-Host "`nClearing caches..." -ForegroundColor Yellow
php artisan config:clear | Out-Null
php artisan cache:clear | Out-Null
Write-Host "Caches cleared ✓" -ForegroundColor Green

# Start server
Write-Host "`nStarting Laravel development server..." -ForegroundColor Green
Write-Host "Server will be available at: http://localhost:8000" -ForegroundColor Cyan
Write-Host "API endpoint: http://localhost:8000/api" -ForegroundColor Cyan
Write-Host "`nPress Ctrl+C to stop the server`n" -ForegroundColor Yellow

php artisan serve --host=127.0.0.1 --port=8000




