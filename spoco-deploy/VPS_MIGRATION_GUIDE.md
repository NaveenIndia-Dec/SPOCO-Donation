# VPS Migration Guide - SPOCO Donation Website (Commands Only)
## Rebuilding After Security Incident

**IMPORTANT:** This guide is for migrating when the current VPS is compromised and cannot be accessed. We'll rebuild from your local codebase.

---

## Prerequisites

- Local copy of website files (your current workspace)
- Access to new VPS via SSH (root or sudo)
- Domain name: donate.spoco.org
- Database will be recreated from migrations (data will need to be manually restored if available)

---

## PART 1: PREPARE LOCAL FILES FOR UPLOAD

### Step 1: Verify Local Files

**On Windows (Command Prompt - CMD):**
```cmd
REM Navigate to project directory
cd /d "E:\Cursor\Donate.spoco WP"

REM Verify backend folder exists
if exist "backend" (echo Backend folder exists) else (echo Backend folder NOT found)

REM Verify frontend folder exists
if exist "frontend" (echo Frontend folder exists) else (echo Frontend folder NOT found)

REM Verify content folders exist
if exist "About Us" (echo About Us folder exists) else (echo About Us folder NOT found)
if exist "Causes" (echo Causes folder exists) else (echo Causes folder NOT found)
if exist "Coaches" (echo Coaches folder exists) else (echo Coaches folder NOT found)
if exist "Events" (echo Events folder exists) else (echo Events folder NOT found)
if exist "Gallery" (echo Gallery folder exists) else (echo Gallery folder NOT found)
if exist "Home Page" (echo Home Page folder exists) else (echo Home Page folder NOT found)

REM Verify logo files exist
if exist "SPOCO Favicon logo.png" (echo Logo file exists) else (echo Logo file NOT found)
if exist "SPOCO Main-Logo.png" (echo Main logo exists) else (echo Main logo NOT found)

REM List all folders
dir /b /ad
```

**On Windows (PowerShell):**
```powershell
# Navigate to project directory
cd "E:\Cursor\Donate.spoco WP"

# Verify backend folder exists
Test-Path "backend"

# Verify frontend folder exists
Test-Path "frontend"

# Verify content folders exist
Test-Path "About Us"
Test-Path "Causes"
Test-Path "Coaches"
Test-Path "Events"
Test-Path "Gallery"
Test-Path "Home Page"

# Verify logo files exist
Test-Path "SPOCO Favicon logo.png"
Test-Path "SPOCO Main-Logo.png"

# List all folders to verify
Get-ChildItem -Directory | Select-Object Name
```

**On Linux/Mac:**
```bash
# Navigate to project directory
cd "/path/to/Donate.spoco WP"

# Verify essential folders exist
ls -d backend frontend "About Us" "Causes" "Coaches" "Events" "Gallery" "Home Page"

# Verify logo files
ls -la "SPOCO Favicon logo.png" "SPOCO Main-Logo.png"
```

**Required files/folders checklist:**
- ✅ `backend/` folder (Laravel application)
- ✅ `frontend/` folder (Next.js application)
- ✅ Content folders: About Us, Be a Volunteer, Causes, Coaches, Contact Us, CSR, Donation Types, Emails, Events, Footer, Gallery, Home Page, In the News, Join the cause, Our winners, Payment, Privacy Policy, Terms & Conditions
- ✅ Logo files: SPOCO Favicon logo.png, SPOCO Main-Logo.png

### Step 2: Create Deployment Package (Optional)

```bash
# On your local machine, create a clean package
# Navigate to your project root
cd "E:\Cursor\Donate.spoco WP"

# Create backend package (excluding vendor and node_modules)
tar -czf backend-deploy.tar.gz backend/ \
  --exclude='backend/vendor' \
  --exclude='backend/node_modules' \
  --exclude='backend/storage/logs/*.log' \
  --exclude='backend/storage/framework/cache/*' \
  --exclude='backend/storage/framework/sessions/*' \
  --exclude='backend/storage/framework/views/*' \
  --exclude='backend/.env'

# Create frontend package
tar -czf frontend-deploy.tar.gz frontend/ \
  --exclude='frontend/node_modules' \
  --exclude='frontend/.next' \
  --exclude='frontend/.env.local'

# Create content package
tar -czf content-deploy.tar.gz \
  "About Us" "Be a Volunteer" "Causes" "Coaches" "Contact Us" "CSR" \
  "Donation Types" "Emails" "Encourage a student" "Engage with SPOCO" \
  "Events" "Footer" "Gallery" "Home Page" "In the News" "Join the cause" \
  "Our winners" "Payment" "Privacy Policy" "Terms & Conditions" \
  "SPOCO Favicon logo.png" "SPOCO Main-Logo.png"
```

**Note:** If you're on Windows, you can use WinSCP, FileZilla, or PowerShell to upload files directly without creating tar files.

---

## PART 2: SETUP NEW VPS

### Step 1: Update System

```bash
sudo apt update
sudo apt upgrade -y
```

### Step 2: Install Nginx

```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### Step 3: Install MySQL

```bash
sudo apt install mysql-server -y
sudo systemctl enable mysql
sudo systemctl start mysql
```

### Step 4: Secure MySQL Installation

```bash
sudo mysql_secure_installation
```

### Step 5: Create Database and User

```bash
sudo mysql -u root -p
```

In MySQL prompt:
```sql
CREATE DATABASE spoco_donation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'spoco_user'@'localhost' IDENTIFIED BY 'YOUR_STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON spoco_donation.* TO 'spoco_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 6: Install PHP 8.1

```bash
sudo apt install software-properties-common -y
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install php8.1 php8.1-fpm php8.1-mysql php8.1-xml php8.1-mbstring php8.1-curl php8.1-zip php8.1-gd php8.1-bcmath -y
sudo systemctl enable php8.1-fpm
sudo systemctl start php8.1-fpm
```

### Step 7: Install Node.js 18

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 8: Install Composer

```bash
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
sudo chmod +x /usr/local/bin/composer
```

### Step 9: Install PM2

```bash
sudo npm install -g pm2
```

### Step 10: Install Certbot (SSL)

```bash
sudo apt install certbot python3-certbot-nginx -y
```

### Step 11: Create Website Directory

```bash
sudo mkdir -p /var/www/donate.spoco.org
sudo chown -R $USER:$USER /var/www/donate.spoco.org
cd /var/www/donate.spoco.org
```

---

## PART 3: UPLOAD FILES TO NEW VPS

### Option A: Using SCP (from Linux/Mac)

```bash
# From your local machine (if you created tar files)
scp backend-deploy.tar.gz user@new-vps-ip:/var/www/donate.spoco.org/
scp frontend-deploy.tar.gz user@new-vps-ip:/var/www/donate.spoco.org/
scp content-deploy.tar.gz user@new-vps-ip:/var/www/donate.spoco.org/
```

### Option B: Using SFTP/WinSCP/FileZilla (Recommended for Windows)

1. Connect to new VPS using WinSCP or FileZilla
2. Navigate to `/var/www/donate.spoco.org/`
3. Upload entire `backend/` folder
4. Upload entire `frontend/` folder
5. Upload all content folders and media files

### Option C: Using Git (If you have a repository)

```bash
# On new VPS
cd /var/www/donate.spoco.org
git clone YOUR_REPO_URL .
# Then remove .git folder if you don't want version control on server
```

### Step 1: Extract Files (if using tar)

```bash
cd /var/www/donate.spoco.org
tar -xzf backend-deploy.tar.gz
tar -xzf frontend-deploy.tar.gz
tar -xzf content-deploy.tar.gz
```

---

## PART 4: CONFIGURE BACKEND (Laravel)

### Step 1: Install Backend Dependencies

```bash
cd /var/www/donate.spoco.org/backend
composer install --no-dev --optimize-autoloader
```

### Step 2: Create .env File

```bash
nano .env
```

Paste and configure:
```env
APP_NAME="SPOCO Donation"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://donate.spoco.org

LOG_CHANNEL=stack
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=spoco_donation
DB_USERNAME=spoco_user
DB_PASSWORD=YOUR_DB_PASSWORD

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MAIL_MAILER=smtp
MAIL_HOST=mail.spoco.org
MAIL_PORT=465
MAIL_USERNAME=donate@spoco.org
MAIL_PASSWORD=Spoco@123
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=donate@spoco.org
MAIL_FROM_NAME="${APP_NAME}"

PAYU_MODE=production
PAYU_MERCHANT_KEY=EMQBaH
PAYU_MERCHANT_SALT=nDUjrFQVVpBw2ZzfuJ6i3oWUOidrL1KV
```

### Step 3: Generate Application Key

```bash
php artisan key:generate
```

### Step 4: Run Migrations (Create Database Structure)

```bash
php artisan migrate --force
```

This will create all database tables from your migration files.

### Step 5: Seed Initial Data (if you have seeders)

```bash
php artisan db:seed --force
```

### Step 6: Set Storage Permissions

```bash
sudo chown -R www-data:www-data /var/www/donate.spoco.org/backend/storage
sudo chown -R www-data:www-data /var/www/donate.spoco.org/backend/bootstrap/cache
sudo chmod -R 775 /var/www/donate.spoco.org/backend/storage
sudo chmod -R 775 /var/www/donate.spoco.org/backend/bootstrap/cache
```

### Step 7: Cache Configuration

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## PART 5: RESTORE DATA (If Available)

### Option 1: If You Have Database Backup Elsewhere

```bash
# If you have a database backup file from before the hack
mysql -u spoco_user -p spoco_donation < database_backup.sql
```

### Option 2: Manual Data Entry

You'll need to manually re-enter:
- CMS page content
- Events
- Causes
- Gallery items
- Settings
- Any other data that was in the database

### Option 3: Check for Other Backups

```bash
# Check if your hosting provider has automatic backups
# Check if you have backups in:
# - Google Drive / Dropbox
# - Email attachments
# - Local backups
# - Hosting control panel backups
```

---

## PART 6: CONFIGURE FRONTEND (Next.js)

### Step 1: Install Frontend Dependencies

```bash
cd /var/www/donate.spoco.org/frontend
npm install --production
```

### Step 2: Create .env.local File

```bash
nano .env.local
```

Add:
```env
NEXT_PUBLIC_API_URL=https://donate.spoco.org/api
NEXT_PUBLIC_DOMAIN=donate.spoco.org
NEXT_PUBLIC_GA_ID=G-BM1SM01P9W
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=1549451036251789
NEXT_PUBLIC_WHATSAPP_NUMBER=+919370374550
NODE_ENV=production
```

### Step 3: Build Frontend

```bash
NODE_OPTIONS='--max-old-space-size=3072' npm run build
```

### Step 4: Start Frontend with PM2

```bash
pm2 start npm --name "spoco-frontend" -- start
pm2 save
pm2 startup
# Follow the command that PM2 outputs to enable startup on boot
```

---

## PART 7: CONFIGURE NGINX

### Step 1: Create Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/donate.spoco.org
```

Paste this configuration:
```nginx
# Backend API (Laravel)
server {
    listen 80;
    server_name donate.spoco.org;
    
    root /var/www/donate.spoco.org/backend/public;
    index index.php;
    
    # Backend API
    location /api {
        try_files $uri $uri/ /index.php?$query_string;
        
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $document_root/index.php;
        include fastcgi_params;
    }
    
    # Frontend (Next.js)
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # Static files
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 200 60m;
        add_header Cache-Control "public, immutable";
    }
    
    # Media files
    location /public {
        alias /var/www/donate.spoco.org/frontend/public;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### Step 2: Enable Site

```bash
sudo ln -s /etc/nginx/sites-available/donate.spoco.org /etc/nginx/sites-enabled/
```

### Step 3: Test Nginx Configuration

```bash
sudo nginx -t
```

### Step 4: Reload Nginx

```bash
sudo systemctl reload nginx
```

---

## PART 8: CONFIGURE SSL (Let's Encrypt)

### Step 1: Install SSL Certificate

```bash
sudo certbot --nginx -d donate.spoco.org
```

Follow the prompts:
- Enter your email address
- Agree to terms
- Choose whether to redirect HTTP to HTTPS (recommended: Yes)

---

## PART 9: CONFIGURE FIREWALL

### Step 1: Allow Nginx and SSH

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

---

## PART 10: SECURITY HARDENING (Important After Hack)

### Step 1: Change All Passwords

```bash
# Change MySQL root password
sudo mysql_secure_installation

# Change database user password
sudo mysql -u root -p
ALTER USER 'spoco_user'@'localhost' IDENTIFIED BY 'NEW_STRONG_PASSWORD';
FLUSH PRIVILEGES;
EXIT;
```

### Step 2: Update .env with New Passwords

```bash
cd /var/www/donate.spoco.org/backend
nano .env
# Update DB_PASSWORD and other sensitive values
php artisan config:cache
```

### Step 3: Secure File Permissions

```bash
# Set proper ownership
sudo chown -R www-data:www-data /var/www/donate.spoco.org

# Set proper permissions
find /var/www/donate.spoco.org/backend -type f -exec chmod 644 {} \;
find /var/www/donate.spoco.org/backend -type d -exec chmod 755 {} \;
chmod -R 775 /var/www/donate.spoco.org/backend/storage
chmod -R 775 /var/www/donate.spoco.org/backend/bootstrap/cache
```

### Step 4: Disable Directory Listing in Nginx

```bash
sudo nano /etc/nginx/sites-available/donate.spoco.org
```

Add to server block:
```nginx
# Disable directory listing
autoindex off;
```

```bash
sudo nginx -t
sudo systemctl reload nginx
```

### Step 5: Set Up Fail2Ban (Optional but Recommended)

```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

---

## PART 11: TEST THE MIGRATION

### Step 1: Test Backend API

```bash
# Health check
curl https://donate.spoco.org/api/health

# Database check
curl https://donate.spoco.org/api/health/db
```

### Step 2: Test Frontend

Visit `https://donate.spoco.org` in your browser and verify:
- Homepage loads
- Navigation works
- Forms submit correctly
- API calls work

### Step 3: Test Critical Functions

- Test donation form
- Test contact form
- Test email sending
- Test payment integration (if possible in test mode first)

---

## PART 12: UPDATE DNS

### Step 1: Update DNS Records

In your domain registrar's DNS settings, update:
```
A Record: donate.spoco.org -> NEW_VPS_IP_ADDRESS
```

Wait for DNS propagation (usually 1-2 hours, can take up to 48 hours).

---

## MONITORING COMMANDS

### Check Service Status

```bash
# PM2 status
pm2 status
pm2 logs spoco-frontend

# Nginx status
sudo systemctl status nginx

# PHP-FPM status
sudo systemctl status php8.1-fpm

# MySQL status
sudo systemctl status mysql
```

### View Logs

```bash
# Laravel logs
tail -f /var/www/donate.spoco.org/backend/storage/logs/laravel.log

# Nginx error log
sudo tail -f /var/log/nginx/error.log

# Nginx access log
sudo tail -f /var/log/nginx/access.log

# PM2 logs
pm2 logs spoco-frontend
```

### Restart Services

```bash
# Restart frontend
pm2 restart spoco-frontend

# Restart Nginx
sudo systemctl restart nginx

# Restart PHP-FPM
sudo systemctl restart php8.1-fpm

# Restart MySQL
sudo systemctl restart mysql
```

---

## TROUBLESHOOTING COMMANDS

### Backend API Not Working

```bash
# Check PHP-FPM
sudo systemctl status php8.1-fpm

# Check file permissions
sudo chown -R www-data:www-data /var/www/donate.spoco.org/backend

# Clear Laravel cache
cd /var/www/donate.spoco.org/backend
php artisan config:clear
php artisan cache:clear
php artisan config:cache
```

### Frontend Not Loading

```bash
# Check PM2
pm2 status
pm2 logs spoco-frontend

# Test Next.js directly
curl http://localhost:3000

# Rebuild if needed
cd /var/www/donate.spoco.org/frontend
npm run build
pm2 restart spoco-frontend
```

### Database Connection Issues

```bash
# Test MySQL connection
mysql -u spoco_user -p spoco_donation

# Check MySQL service
sudo systemctl status mysql

# Check database exists
mysql -u root -p -e "SHOW DATABASES;"
```

### SSL Certificate Issues

```bash
# Test certificate renewal
sudo certbot renew --dry-run

# Check Nginx config
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

---

## POST-MIGRATION CHECKLIST

- [ ] Website loads at https://donate.spoco.org
- [ ] All pages accessible
- [ ] API endpoints working (/api/health, /api/health/db)
- [ ] Database structure created (migrations run)
- [ ] Data restored (if backup available) or manually entered
- [ ] Email sending works (test donation form)
- [ ] Payment integration tested
- [ ] SSL certificate installed and valid
- [ ] DNS updated and propagated
- [ ] All services running (PM2, Nginx, PHP-FPM, MySQL)
- [ ] Security hardening completed
- [ ] All passwords changed
- [ ] File permissions secured
- [ ] Logs checked for errors

---

## IMPORTANT NOTES

1. **Data Recovery:** Since the old server was hacked, you may need to:
   - Check if your hosting provider has backups
   - Check email for any database exports
   - Manually re-enter content through the admin panel
   - Check Google Cache/Archive.org for content recovery

2. **Security:** After migration, ensure:
   - All passwords are changed
   - File permissions are correct
   - .env files are not publicly accessible
   - Regular backups are set up on new server

3. **Backup Strategy:** Set up automated backups on new server:
   ```bash
   # Create backup script
   # Set up cron job for daily backups
   # Store backups off-server (S3, Google Drive, etc.)
   ```

4. **Old Server:** Once migration is complete:
   - Take the old server offline
   - Investigate the security breach
   - Notify users if data was compromised
   - Consider security audit

---

## SETTING UP AUTOMATED BACKUPS (Recommended)

### Create Backup Script

```bash
sudo nano /usr/local/bin/backup-spoco.sh
```

Add:
```bash
#!/bin/bash
BACKUP_DIR="/root/backups/spoco"
DATE=$(date +%Y%m%d-%H%M%S)
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u spoco_user -pYOUR_PASSWORD spoco_donation > $BACKUP_DIR/db-$DATE.sql

# Backup files
tar -czf $BACKUP_DIR/files-$DATE.tar.gz /var/www/donate.spoco.org

# Keep only last 7 days
find $BACKUP_DIR -type f -mtime +7 -delete
```

```bash
sudo chmod +x /usr/local/bin/backup-spoco.sh
```

### Set Up Cron Job

```bash
sudo crontab -e
```

Add:
```
0 2 * * * /usr/local/bin/backup-spoco.sh
```

This will backup daily at 2 AM.
