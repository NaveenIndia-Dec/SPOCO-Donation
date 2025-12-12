# Quick Migration Reference

## On OLD VPS (Current Server)

### 1. Backup Everything
```bash
# Edit backup script with your credentials
nano backup-website.sh

# Make executable and run
chmod +x backup-website.sh
./backup-website.sh

# Download backups to local machine
scp -r ~/spoco-backup-* user@your-local-ip:/path/to/save/
```

## On NEW VPS (Target Server)

### 1. Initial Server Setup
```bash
# Make migration script executable
chmod +x migrate-to-vps.sh

# Run setup script
sudo ./migrate-to-vps.sh

# Set up MySQL database (run manually)
sudo mysql -u root -p
# Then in MySQL:
CREATE DATABASE spoco_donation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'spoco_user'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON spoco_donation.* TO 'spoco_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2. Upload and Restore
```bash
# Upload backups from local machine to new VPS
scp -r spoco-backup-* user@new-vps-ip:~/

# Make restore script executable
chmod +x restore-website.sh

# Run restore
sudo ./restore-website.sh
```

### 3. Configure Backend
```bash
cd /var/www/donate.spoco.org/backend

# Update .env file with new server details
nano .env

# Generate app key
php artisan key:generate

# Run migrations (if needed)
php artisan migrate --force

# Cache config
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Set permissions
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache
```

### 4. Configure Frontend
```bash
cd /var/www/donate.spoco.org/frontend

# Update .env.local
nano .env.local

# Build frontend
NODE_OPTIONS='--max-old-space-size=3072' npm run build

# Start with PM2
pm2 start npm --name "spoco-frontend" -- start
pm2 save
pm2 startup
```

### 5. Configure Nginx
```bash
# Create Nginx config
sudo nano /etc/nginx/sites-available/donate.spoco.org
# (Copy config from VPS_MIGRATION_GUIDE.md)

# Enable site
sudo ln -s /etc/nginx/sites-available/donate.spoco.org /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6. SSL Certificate
```bash
sudo certbot --nginx -d donate.spoco.org
```

### 7. Update DNS
Point your domain's A record to the new VPS IP address.

## Quick Commands Reference

### Check Services
```bash
# PM2
pm2 status
pm2 logs spoco-frontend

# Nginx
sudo systemctl status nginx
sudo nginx -t

# PHP-FPM
sudo systemctl status php8.1-fpm

# MySQL
sudo systemctl status mysql
```

### View Logs
```bash
# Laravel
tail -f /var/www/donate.spoco.org/backend/storage/logs/laravel.log

# Nginx
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# PM2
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
```

## Common Issues

### Frontend not loading
```bash
cd /var/www/donate.spoco.org/frontend
pm2 restart spoco-frontend
pm2 logs spoco-frontend
```

### Backend API errors
```bash
cd /var/www/donate.spoco.org/backend
php artisan config:clear
php artisan cache:clear
php artisan config:cache
```

### Permission issues
```bash
sudo chown -R www-data:www-data /var/www/donate.spoco.org/backend/storage
sudo chmod -R 775 /var/www/donate.spoco.org/backend/storage
```


