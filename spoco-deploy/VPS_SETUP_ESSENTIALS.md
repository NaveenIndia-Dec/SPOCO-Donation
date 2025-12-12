# VPS Setup - Essential Commands Only

## MANDATORY INSTALLATIONS

Run these commands on your new VPS (one by one):

### 1. Update System
```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Install Nginx (Web Server)
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 3. Install MySQL (Database)
```bash
sudo apt install mysql-server -y
sudo systemctl enable mysql
sudo systemctl start mysql
```

### 4. Secure MySQL
```bash
sudo mysql_secure_installation
```
(Follow prompts: Set root password, remove test database, etc.)

### 5. Install PHP 8.1 and Extensions
```bash
sudo apt install software-properties-common -y
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install php8.1 php8.1-fpm php8.1-mysql php8.1-xml php8.1-mbstring php8.1-curl php8.1-zip php8.1-gd php8.1-bcmath -y
sudo systemctl enable php8.1-fpm
sudo systemctl start php8.1-fpm
```

### 6. Install Node.js 18
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### 7. Install Composer (PHP Package Manager)
```bash
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
sudo chmod +x /usr/local/bin/composer
```

### 8. Install PM2 (Process Manager for Node.js)
```bash
sudo npm install -g pm2
```

### 9. Install Certbot (For SSL Certificate)
```bash
sudo apt install certbot python3-certbot-nginx -y
```

---

## CREATE WEBSITE DIRECTORY

```bash
sudo mkdir -p /var/www/donate.spoco.org
sudo chown -R $USER:$USER /var/www/donate.spoco.org
cd /var/www/donate.spoco.org
```

---

## CREATE DATABASE

```bash
sudo mysql -u root -p
```

In MySQL prompt, run:
```sql
CREATE DATABASE spoco_donation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'spoco_user'@'localhost' IDENTIFIED BY 'YOUR_STRONG_PASSWORD_HERE';
GRANT ALL PRIVILEGES ON spoco_donation.* TO 'spoco_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Important:** Replace `YOUR_STRONG_PASSWORD_HERE` with a strong password. Remember this password - you'll need it for the .env file.

---

## CONFIGURE FIREWALL

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

---

## NEXT STEPS AFTER INSTALLATION

1. **Upload your website files** to `/var/www/donate.spoco.org/`
   - Use WinSCP, FileZilla, or SCP to upload:
     - `backend/` folder
     - `frontend/` folder
     - All content folders (About Us, Causes, etc.)
     - Logo files

2. **Configure Backend** (after files are uploaded):
   ```bash
   cd /var/www/donate.spoco.org/backend
   composer install --no-dev --optimize-autoloader
   cp .env.example .env  # or create .env file
   nano .env  # Edit with your database credentials
   php artisan key:generate
   php artisan migrate --force
   ```

3. **Configure Frontend** (after files are uploaded):
   ```bash
   cd /var/www/donate.spoco.org/frontend
   npm install --production
   nano .env.local  # Create and configure
   NODE_OPTIONS='--max-old-space-size=3072' npm run build
   pm2 start npm --name "spoco-frontend" -- start
   pm2 save
   ```

4. **Configure Nginx** - See VPS_MIGRATION_GUIDE.md PART 6

5. **Install SSL** - See VPS_MIGRATION_GUIDE.md PART 7

---

## VERIFY INSTALLATIONS

After running all commands, verify everything is installed:

```bash
# Check Nginx
nginx -v
sudo systemctl status nginx

# Check MySQL
mysql --version
sudo systemctl status mysql

# Check PHP
php -v
sudo systemctl status php8.1-fpm

# Check Node.js
node -v
npm -v

# Check Composer
composer --version

# Check PM2
pm2 --version
```

All should show version numbers and services should be "active (running)".

---

## QUICK CHECKLIST

- [ ] System updated
- [ ] Nginx installed and running
- [ ] MySQL installed and running
- [ ] PHP 8.1 installed and running
- [ ] Node.js 18 installed
- [ ] Composer installed
- [ ] PM2 installed
- [ ] Certbot installed
- [ ] Website directory created: `/var/www/donate.spoco.org`
- [ ] Database created: `spoco_donation`
- [ ] Database user created: `spoco_user`
- [ ] Firewall configured

Once all checkboxes are done, you're ready to upload your website files!


