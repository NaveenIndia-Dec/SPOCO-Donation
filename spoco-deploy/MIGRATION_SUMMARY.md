# VPS Migration - Quick Start

## Files Created for Migration

1. **VPS_MIGRATION_GUIDE.md** - Complete step-by-step migration guide
2. **QUICK_MIGRATION_REFERENCE.md** - Quick command reference
3. **migrate-to-vps.sh** - Automated server setup script
4. **backup-website.sh** - Backup script for current VPS
5. **restore-website.sh** - Restore script for new VPS

## Migration Process Overview

### Phase 1: Backup (On Current VPS)
1. Run `backup-website.sh` to create backups
2. Download backups to your local machine

### Phase 2: Setup New VPS
1. Run `migrate-to-vps.sh` to install all required software
2. Configure MySQL database
3. Upload backup files to new VPS

### Phase 3: Restore
1. Run `restore-website.sh` to extract files and restore database
2. Configure environment files (.env)
3. Build and start applications

### Phase 4: Configure Web Server
1. Set up Nginx configuration
2. Install SSL certificate
3. Update DNS records

## Required Information

Before starting migration, gather:

- **Current VPS:**
  - Database username and password
  - Database name
  - Website file path
  - SSH access credentials

- **New VPS:**
  - IP address
  - Root/sudo access
  - Domain name (donate.spoco.org)

- **Configuration:**
  - PayU merchant key and salt
  - SMTP email credentials
  - Database credentials for new server

## Time Estimate

- Backup: 15-30 minutes
- New VPS setup: 30-60 minutes
- Restore and configuration: 30-60 minutes
- Testing and DNS propagation: 1-24 hours

**Total: 2-3 hours active work + DNS propagation time**

## Support

Refer to:
- `VPS_MIGRATION_GUIDE.md` for detailed instructions
- `QUICK_MIGRATION_REFERENCE.md` for quick commands
- Check logs if issues occur:
  - Laravel: `/var/www/donate.spoco.org/backend/storage/logs/laravel.log`
  - Nginx: `/var/log/nginx/error.log`
  - PM2: `pm2 logs spoco-frontend`


