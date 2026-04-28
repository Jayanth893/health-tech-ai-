# HealthMate AI - Production Deployment Guide

## Overview
This guide covers deploying HealthMate AI as a production-ready healthcare startup application with secure hosting, database deployment, AI integration, authentication, performance optimization, and monitoring.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Database Deployment](#database-deployment)
4. [Backend Deployment](#backend-deployment)
5. [Frontend Deployment](#frontend-deployment)
6. [Domain & SSL Configuration](#domain--ssl-configuration)
7. [Monitoring & Error Tracking](#monitoring--error-tracking)
8. [Performance Optimization](#performance-optimization)
9. [Security Hardening](#security-hardening)
10. [CI/CD Pipeline](#cicd-pipeline)

---

## Prerequisites

### Required Accounts
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Database hosting
- [Vercel](https://vercel.com) or [Netlify](https://netlify.com) - Frontend hosting
- [Render](https://render.com) or [Railway](https://railway.app) - Backend hosting
- [GitHub](https://github.com) - Code repository & CI/CD
- [Sentry](https://sentry.io) - Error monitoring (optional)
- [Cloudflare](https://cloudflare.com) - DNS & CDN (optional)

### Required Tools
- Node.js 18+ and npm
- Git
- Docker (optional, for containerization)
- SSL certificate (for custom domain)

---

## Environment Setup

### 1. Environment Variables

Create `.env.production` file:

```bash
# Server Configuration
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://yourdomain.com

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthmate_ai?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
JWT_EXPIRE=7d

# Email Configuration (for OTP & notifications)
EMAIL_SERVICE=gmail
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=https://your-backend-url.com/api/auth/google/callback

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Error Monitoring (Sentry)
SENTRY_DSN=your-sentry-dsn
SENTRY_ENVIRONMENT=production

# AI Configuration
AI_API_KEY=your-ai-api-key-if-using-external-ai
AI_MODEL_VERSION=1.0.0
```

### 2. Frontend Environment Variables

Create `.env.production` in frontend:

```bash
VITE_API_URL=https://your-backend-url.com
VITE_APP_NAME=HealthMate AI
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

---

## Database Deployment

### MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up and create a free tier account

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose "M0 Free" tier (512MB storage)
   - Select a region closest to your users
   - Cluster name: `healthmate-ai`

3. **Configure Security**
   - Create a database user with username and password
   - Whitelist IP addresses (use `0.0.0.0/0` for development, specific IPs for production)
   - Enable SCRAM authentication

4. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Select Node.js version
   - Copy the connection string
   - Replace `<password>` with your database password

5. **Create Indexes**
   - Connect to your database using MongoDB Compass
   - Run the index creation scripts from `server/models/` files

6. **Enable Backups**
   - Go to Cluster → Backup
   - Enable automated backups (free tier: daily backups)
   - Set retention period to 30 days

---

## Backend Deployment

### Option 1: Render (Recommended)

1. **Create Render Account**
   - Sign up at [render.com](https://render.com)
   - Connect your GitHub repository

2. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `healthmate-ai-backend`
     - **Region**: Choose closest to your database
     - **Branch**: `main`
     - **Root Directory**: `server`
     - **Build Command**: `npm install`
     - **Start Command**: `node index.js`
     - **Instance Type**: Free (or Starter for production)

3. **Add Environment Variables**
   - Add all variables from `.env.production`
   - Never commit secrets to Git

4. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy on push to main branch

### Option 2: Railway

1. **Create Railway Account**
   - Sign up at [railway.app](https://railway.app)
   - Connect GitHub repository

2. **Create MongoDB Service**
   - Click "New Project" → "Provision MongoDB"
   - Railway will host MongoDB for you

3. **Create Backend Service**
   - Click "New Project" → "Deploy from GitHub"
   - Select your repository
   - Configure:
     - **Root Directory**: `server`
     - **Build Command**: `npm install`
     - **Start Command**: `node index.js`

4. **Add Environment Variables**
   - Add all required variables
   - Railway will automatically expose MongoDB connection string

### Option 3: VPS (DigitalOcean, AWS, etc.)

1. **Provision Server**
   - Ubuntu 22.04 LTS
   - Minimum: 2GB RAM, 1 CPU, 40GB SSD

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm nginx mongodb
   ```

3. **Setup Application**
   ```bash
   git clone your-repo
   cd health-care-ai/server
   npm install
   npm install -g pm2
   ```

4. **Configure PM2**
   ```bash
   pm2 start index.js --name healthmate-backend
   pm2 save
   pm2 startup
   ```

5. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## Frontend Deployment

### Vercel Deployment (Recommended)

1. **Create Vercel Account**
   - Sign up at [vercel.com](https://vercel.com)
   - Connect your GitHub repository

2. **Deploy**
   - Click "Add New Project"
   - Select your repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `.`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`

3. **Add Environment Variables**
   - Add `VITE_API_URL` pointing to your backend URL

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically deploy on push to main branch

### Netlify Deployment

1. **Create Netlify Account**
   - Sign up at [netlify.com](https://netlify.com)
   - Connect GitHub repository

2. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

3. **Add Environment Variables**
   - Add `VITE_API_URL`

4. **Deploy**
   - Click "Deploy site"

---

## Domain & SSL Configuration

### Custom Domain Setup

1. **Purchase Domain**
   - Buy from Namecheap, GoDaddy, or Cloudflare

2. **Configure DNS**
   - Point A record to Vercel/Netlify IP
   - Or use CNAME for subdomains

3. **SSL Certificate**
   - Vercel/Netlify provides free SSL via Let's Encrypt
   - Automatic HTTPS enabled by default

### Cloudflare Setup (Optional)

1. **Add Site to Cloudflare**
   - Add your domain
   - Change nameservers to Cloudflare

2. **Configure DNS**
   - Add CNAME records for frontend and backend

3. **Enable Features**
   - Auto SSL/TLS
   - CDN caching
   - DDoS protection
   - Page Rules for optimization

---

## Monitoring & Error Tracking

### Sentry Integration

1. **Create Sentry Project**
   - Sign up at [sentry.io](https://sentry.io)
   - Create new project: Node.js

2. **Install Sentry SDK**
   ```bash
   npm install @sentry/node @sentry/tracing
   ```

3. **Initialize Sentry in Backend**
   ```javascript
   const Sentry = require("@sentry/node");
   const { ProfilingIntegration } = require("@sentry/profiling-node");

   Sentry.init({
     dsn: process.env.SENTRY_DSN,
     integrations: [
       new ProfilingIntegration(),
     ],
     tracesSampleRate: 1.0,
     environment: process.env.NODE_ENV,
   });
   ```

4. **Frontend Sentry**
   ```bash
   npm install @sentry/react
   ```

5. **Initialize in React**
   ```javascript
   import * as Sentry from "@sentry/react";

   Sentry.init({
     dsn: process.env.VITE_SENTRY_DSN,
     integrations: [new Sentry.BrowserTracing()],
     tracesSampleRate: 1.0,
     environment: "production",
   });
   ```

### Health Monitoring

1. **Uptime Monitoring**
   - Use UptimeRobot or Pingdom
   - Monitor backend health endpoint: `/api/health`

2. **Database Monitoring**
   - MongoDB Atlas provides built-in monitoring
   - Monitor connections, queries, performance

3. **Application Performance**
   - Use New Relic or Datadog (optional)
   - Monitor API response times, error rates

---

## Performance Optimization

### Backend Optimization

1. **Enable Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Database Connection Pooling**
   ```javascript
   mongoose.connect(process.env.MONGODB_URI, {
     maxPoolSize: 10,
     minPoolSize: 2,
     socketTimeoutMS: 45000,
   });
   ```

3. **Implement Caching**
   ```bash
   npm install redis
   ```
   - Cache frequently accessed data
   - Cache API responses

4. **Optimize Queries**
   - Use indexes on frequently queried fields
   - Use `.select()` to limit returned fields
   - Use `.lean()` for read-only operations

### Frontend Optimization

1. **Code Splitting**
   - React already does this with Vite
   - Lazy load routes with `React.lazy()`

2. **Image Optimization**
   - Use WebP format
   - Implement lazy loading
   - Use CDN for images

3. **Bundle Size**
   - Analyze with `npm run build`
   - Use `vite-bundle-visualizer`
   - Remove unused dependencies

4. **Service Worker**
   - Implement PWA for offline support
   - Cache static assets

---

## Security Hardening

### Backend Security

1. **Helmet.js** (Already implemented)
   - Sets security HTTP headers
   - Protects against well-known vulnerabilities

2. **Rate Limiting** (Already implemented)
   - Prevents DDoS attacks
   - Limits API calls per IP

3. **Input Validation**
   - Validate all user inputs
   - Sanitize data before storage
   - Use Joi or Zod for validation

4. **SQL Injection Prevention**
   - MongoDB is NoSQL, less vulnerable
   - Still sanitize user inputs

5. **XSS Protection**
   - Sanitize user-generated content
   - Use DOMPurify in frontend

6. **CORS Configuration**
   - Only allow trusted origins
   - Use environment variable for frontend URL

### Frontend Security

1. **Content Security Policy**
   - Add CSP headers
   - Restrict script sources

2. **Secure Cookies**
   - Use `HttpOnly` and `Secure` flags
   - Set `SameSite` to `Strict`

3. **Authentication**
   - Store JWT in localStorage (for SPA)
   - Implement token refresh mechanism
   - Logout on token expiration

---

## CI/CD Pipeline

### GitHub Actions Setup

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy HealthMate AI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Run tests
        run: npm test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Render
        run: |
          curl -X POST https://api.render.com/v1/services/${{ secrets.RENDER_SERVICE_ID }}/deploys \
            -H "Authorization: Bearer ${{ secrets.RENDER_API_KEY }}"
        env:
          RENDER_API_KEY: ${{ secrets.RENDER_API_KEY }}
          RENDER_SERVICE_ID: ${{ secrets.RENDER_SERVICE_ID }}

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

### Required GitHub Secrets

- `RENDER_API_KEY`
- `RENDER_SERVICE_ID`
- `VERCEL_TOKEN`
- `ORG_ID`
- `PROJECT_ID`

---

## Docker Deployment (Optional)

### Dockerfile for Backend

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["node", "index.js"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/healthmate_ai
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

---

## Production Checklist

### Pre-Deployment
- [ ] All environment variables configured
- [ ] Database indexes created
- [ ] SSL certificates configured
- [ ] Domain DNS configured
- [ ] Error monitoring setup
- [ ] Rate limiting configured
- [ ] Security headers configured
- [ ] Backup strategy in place

### Post-Deployment
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test database connections
- [ ] Verify SSL certificate
- [ ] Test error monitoring
- [ ] Load test the application
- [ ] Set up monitoring alerts
- [ ] Document deployment process

---

## Scaling Strategy

### Initial MVP (Free Tier)
- Frontend: Vercel Free
- Backend: Render Free
- Database: MongoDB Atlas Free (512MB)
- Monitoring: Sentry Free

### Growth Phase (Starter)
- Frontend: Vercel Pro ($20/mo)
- Backend: Render Starter ($7/mo)
- Database: MongoDB Atlas M10 ($57/mo)
- Monitoring: Sentry Developer ($26/mo)

### Production Scale
- Frontend: Vercel Enterprise
- Backend: Dedicated VPS or Kubernetes
- Database: MongoDB Atlas Dedicated
- CDN: Cloudflare Enterprise
- Monitoring: Full observability stack

---

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MongoDB Atlas whitelist
   - Verify connection string
   - Check network connectivity

2. **CORS Errors**
   - Verify FRONTEND_URL in backend
   - Check CORS configuration

3. **Deployment Failed**
   - Check build logs
   - Verify environment variables
   - Check Node.js version compatibility

4. **Slow Performance**
   - Check database indexes
   - Enable compression
   - Implement caching
   - Use CDN for static assets

---

## Support & Maintenance

### Regular Tasks
- Weekly: Check error logs
- Monthly: Review database performance
- Quarterly: Update dependencies
- Annually: Security audit

### Emergency Contacts
- Database: MongoDB Support
- Hosting: Vercel/Render Support
- Domain: Cloudflare Support
- Monitoring: Sentry Support

---

## Cost Estimation

### Free Tier (MVP)
- Frontend: $0
- Backend: $0
- Database: $0
- Domain: $10-15/year
- **Total: ~$15/year**

### Starter Tier
- Frontend: $20/mo
- Backend: $7/mo
- Database: $57/mo
- Monitoring: $26/mo
- Domain: $15/year
- **Total: ~$110/mo**

### Production Tier
- Varies based on scale
- Estimated: $500-2000/mo for mid-size startup

---

## Next Steps

1. Deploy to free tier for testing
2. Set up monitoring and alerts
3. Perform load testing
4. Gather user feedback
5. Scale based on demand
6. Implement additional features
7. Optimize based on analytics

---

## Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [Sentry Documentation](https://docs.sentry.io/)
- [OWASP Security Guidelines](https://owasp.org/)
- [Healthcare Compliance (HIPAA)](https://www.hhs.gov/hipaa/)
