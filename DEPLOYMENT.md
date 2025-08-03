# SweetMummy Deployment Guide

This guide will help you deploy the SweetMummy platform to production.

## 🚀 Prerequisites

- VPS or cloud server (DigitalOcean, AWS, Google Cloud, etc.)
- Domain name (optional but recommended)
- Docker and Docker Compose installed on the server
- Basic knowledge of Linux command line

## 📋 Server Setup

### 1. Update System
```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Install Docker
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Add user to docker group
sudo usermod -aG docker $USER
```

### 3. Install Nginx (Optional - for SSL termination)
```bash
sudo apt install nginx certbot python3-certbot-nginx -y
```

## 🔧 Application Deployment

### 1. Clone Repository
```bash
git clone <your-repository-url>
cd SweetMummy
```

### 2. Configure Environment
```bash
# Copy environment template
cp env.example .env

# Edit environment variables for production
nano .env
```

### 3. Production Environment Variables
```env
# Set to production
NODE_ENV=production

# Use strong JWT secret
JWT_SECRET=your-very-long-and-secure-jwt-secret-key

# Database (use external database for production)
DATABASE_URL=postgresql://username:password@your-db-host:5432/sweetmummy

# Redis (use external Redis for production)
REDIS_URL=redis://your-redis-host:6379

# Frontend URL (your domain)
FRONTEND_URL=https://yourdomain.com

# Payment gateways (use production keys)
M_PESA_CONSUMER_KEY=your_production_mpesa_key
M_PESA_CONSUMER_SECRET=your_production_mpesa_secret
M_PESA_PASSKEY=your_production_mpesa_passkey
M_PESA_ENVIRONMENT=live

STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret
REACT_APP_STRIPE_PUBLIC_KEY=pk_live_your_stripe_public_key

# Email (use production SMTP)
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-email-password

# SMS (use production Twilio)
TWILIO_ACCOUNT_SID=your_production_twilio_sid
TWILIO_AUTH_TOKEN=your_production_twilio_token
TWILIO_PHONE_NUMBER=your_production_twilio_number
```

### 4. Create Required Directories
```bash
mkdir -p uploads
mkdir -p nginx/ssl
```

### 5. Build and Start
```bash
# Build and start all services
docker-compose up --build -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

## 🔒 SSL Configuration

### 1. Configure Nginx for SSL
```bash
# Create nginx site configuration
sudo nano /etc/nginx/sites-available/sweetmummy
```

Add the following configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 2. Enable Site and Get SSL Certificate
```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/sweetmummy /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## 📊 Monitoring and Maintenance

### 1. Set Up Log Rotation
```bash
# Create logrotate configuration
sudo nano /etc/logrotate.d/sweetmummy
```

Add:
```
/var/log/sweetmummy/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 root root
}
```

### 2. Set Up Backups
```bash
# Create backup script
nano backup.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/sweetmummy"

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup database
docker-compose exec -T postgres pg_dump -U sweetmummy_user sweetmummy > $BACKUP_DIR/db_$DATE.sql

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz uploads/

# Keep only last 7 days of backups
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

### 3. Set Up Cron Jobs
```bash
# Add to crontab
crontab -e
```

Add:
```cron
# Daily backup at 2 AM
0 2 * * * /path/to/backup.sh

# SSL certificate renewal
0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔄 Updates

### 1. Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose up --build -d

# Check status
docker-compose ps
```

### 2. Database Migrations
```bash
# Run migrations
docker-compose exec backend npm run migrate
```

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   sudo netstat -tulpn | grep :80
   
   # Stop conflicting service
   sudo systemctl stop nginx
   ```

2. **Database Connection Issues**
   ```bash
   # Check database logs
   docker-compose logs postgres
   
   # Test connection
   docker-compose exec postgres psql -U sweetmummy_user -d sweetmummy
   ```

3. **Memory Issues**
   ```bash
   # Check memory usage
   docker stats
   
   # Increase swap if needed
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   ```

### Useful Commands

```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend

# Restart specific service
docker-compose restart backend

# Check resource usage
docker stats

# Access database
docker-compose exec postgres psql -U sweetmummy_user -d sweetmummy

# Access backend container
docker-compose exec backend sh
```

## 📞 Support

For deployment issues:
1. Check the logs: `docker-compose logs -f`
2. Verify environment variables
3. Check network connectivity
4. Review this documentation
5. Create an issue in the repository

## 🔐 Security Checklist

- [ ] Strong JWT secret configured
- [ ] Production database with strong password
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] Regular backups set up
- [ ] Monitoring configured
- [ ] Security updates enabled
- [ ] Payment gateway production keys
- [ ] Email/SMS production credentials

---

**Note**: Always test in a staging environment before deploying to production. 