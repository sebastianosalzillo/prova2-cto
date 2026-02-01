# 🚀 Deployment Guide - One Piece MMORPG

This guide covers deploying your One Piece MMORPG to various platforms.

## 📋 Prerequisites

- Node.js 18+ installed
- Git repository set up
- Account on chosen hosting platform

## 🌐 Local Development

### Quick Start
```bash
# Method 1: Use the game script (starts both server and client)
npm run game

# Method 2: Start separately
# Terminal 1 - Start game server
cd server && npm install && npm start

# Terminal 2 - Start web client
npm run dev
```

The game will be available at:
- Client: http://localhost:3000
- Server: http://localhost:3001

## ☁️ Deploying to Vercel (Client)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
vercel
```

### Step 3: Set Environment Variables
In Vercel dashboard:
- Add `NEXT_PUBLIC_SOCKET_URL` with your game server URL

### Notes
- Vercel is perfect for the Next.js client
- You'll need to deploy the game server separately
- Free tier available

## 🐳 Docker Deployment

### Create Docker Files

**Dockerfile** (for client):
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Dockerfile.server** (for game server):
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY server/package*.json ./
RUN npm install

COPY server/ .

EXPOSE 3001

CMD ["npm", "start"]
```

**docker-compose.yml**:
```yaml
version: '3.8'

services:
  client:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SOCKET_URL=http://gameserver:3001
    depends_on:
      - gameserver

  gameserver:
    build:
      context: .
      dockerfile: Dockerfile.server
    ports:
      - "3001:3001"
```

### Run with Docker Compose
```bash
docker-compose up --build
```

## 🖥️ VPS Deployment (DigitalOcean, Linode, AWS EC2)

### Step 1: Set Up Server
```bash
# SSH into your VPS
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install PM2 for process management
npm install -g pm2
```

### Step 2: Clone and Set Up
```bash
# Clone your repository
git clone https://github.com/yourusername/onepiece-mmorpg.git
cd onepiece-mmorpg

# Install dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..

# Build the client
npm run build
```

### Step 3: Configure Environment
```bash
# Create .env.local
echo "NEXT_PUBLIC_SOCKET_URL=http://your-server-ip:3001" > .env.local
```

### Step 4: Start with PM2
```bash
# Start game server
pm2 start server/gameServer.js --name "onepiece-server"

# Start Next.js client
pm2 start npm --name "onepiece-client" -- start

# Save PM2 configuration
pm2 save

# Set PM2 to start on boot
pm2 startup
```

### Step 5: Set Up Nginx (Optional)
```bash
# Install Nginx
apt install -y nginx

# Create Nginx configuration
nano /etc/nginx/sites-available/onepiece
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /socket.io/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/onepiece /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

## 🔒 SSL/HTTPS Setup

### Using Let's Encrypt (Free)
```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get certificate
certbot --nginx -d your-domain.com

# Auto-renewal is set up automatically
```

Update your `.env.local`:
```
NEXT_PUBLIC_SOCKET_URL=https://your-domain.com
```

## 🌍 Game Server Hosting Options

### Option 1: Same VPS as Client
- Deploy both on one server
- Lower cost
- Shared resources

### Option 2: Separate Game Server
- Better performance
- Scalable
- Deploy on platforms like:
  - Railway.app
  - Render.com
  - Heroku
  - Fly.io

### Option 3: Dedicated Game Server
- Best performance
- Game server hosting providers
- Examples: GameServers.com, OVHcloud

## 📊 Monitoring & Logs

### PM2 Commands
```bash
# View status
pm2 status

# View logs
pm2 logs

# Monitor resources
pm2 monit

# Restart services
pm2 restart all
```

### Nginx Logs
```bash
# Access logs
tail -f /var/log/nginx/access.log

# Error logs
tail -f /var/log/nginx/error.log
```

## 🔧 Troubleshooting

### WebSocket Connection Issues
1. Check firewall allows port 3001
2. Verify CORS settings in server
3. Ensure WebSocket upgrade headers are set in Nginx

### Build Failures
1. Check Node.js version (18+)
2. Clear npm cache: `npm cache clean --force`
3. Delete node_modules and reinstall

### Performance Issues
1. Enable PM2 cluster mode:
   ```bash
   pm2 start server/gameServer.js -i max
   ```
2. Optimize Next.js build
3. Use CDN for static assets

## 🔐 Security Best Practices

1. **Firewall Configuration**
   ```bash
   ufw allow 22
   ufw allow 80
   ufw allow 443
   ufw allow 3001
   ufw enable
   ```

2. **Environment Variables**
   - Never commit .env files
   - Use secure passwords
   - Rotate secrets regularly

3. **Update Dependencies**
   ```bash
   npm audit fix
   npm update
   ```

4. **Rate Limiting**
   - Add rate limiting to Socket.IO
   - Use Nginx rate limiting

## 📈 Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple game server instances
- Redis for shared state (future implementation)

### Vertical Scaling
- Increase VPS resources
- Optimize code and queries
- Use caching strategies

## 💾 Database Setup (Future)

When adding database support:

1. **PostgreSQL**
   ```bash
   apt install postgresql
   ```

2. **MongoDB**
   ```bash
   # Add MongoDB repository
   # Install MongoDB
   ```

3. **Update Environment Variables**
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/onepiece
   ```

## 📱 Mobile Support

The game works on mobile browsers but controls are optimized for desktop.

Future mobile app considerations:
- React Native version
- Touch controls
- Responsive UI adjustments

## 🎮 Production Checklist

- [ ] Environment variables configured
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] PM2 set to start on boot
- [ ] Nginx configured and tested
- [ ] Backups configured
- [ ] Monitoring set up
- [ ] Domain DNS configured
- [ ] Game tested in production
- [ ] Error tracking enabled (Sentry, etc.)

## 🆘 Support

For deployment issues:
1. Check server logs
2. Verify all services are running
3. Test WebSocket connection
4. Review Nginx configuration

## 🔄 Updates & Maintenance

```bash
# Pull latest changes
git pull origin main

# Update dependencies
npm install
cd server && npm install && cd ..

# Rebuild
npm run build

# Restart services
pm2 restart all
```

---

**Your One Piece MMORPG is now ready to sail the internet seas! 🏴‍☠️**
