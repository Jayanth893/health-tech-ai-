# HealthMate AI - Performance Optimization Guide

## Overview
This guide covers performance optimization strategies for HealthMate AI to ensure fast loading, mobile responsiveness, and optimal user experience.

## Table of Contents
1. [Frontend Performance](#frontend-performance)
2. [Backend Performance](#backend-performance)
3. [Database Optimization](#database-optimization)
4. [CDN & Caching](#cdn--caching)
5. [Mobile Optimization](#mobile-optimization)
6. [Monitoring & Analytics](#monitoring--analytics)

---

## Frontend Performance

### 1. Code Splitting

Vite automatically handles code splitting, but you can optimize further:

```javascript
// Lazy load routes
const SymptomChecker = lazy(() => import('./screens/SymptomChecker'))
const AIChatbot = lazy(() => import('./screens/AIChatbot'))

// Use Suspense for loading states
<Suspense fallback={<Loading />}>
  <SymptomChecker />
</Suspense>
```

### 2. Image Optimization

- Use WebP format for images
- Implement lazy loading
- Use responsive images with `srcset`

```jsx
<img
  src="/image.webp"
  loading="lazy"
  width="400"
  height="300"
  alt="Description"
/>
```

### 3. Bundle Size Optimization

Analyze bundle size:

```bash
npm run build
npm install -g vite-bundle-visualizer
vite-bundle-visualizer
```

Remove unused dependencies:

```bash
npx depcheck
```

### 4. Font Optimization

- Use system fonts where possible
- Subset custom fonts
- Use `font-display: swap`

```css
@font-face {
  font-family: 'Custom Font';
  font-display: swap;
}
```

### 5. CSS Optimization

- Minify CSS (Vite does this automatically)
- Remove unused CSS with PurgeCSS
- Use CSS-in-JS for dynamic styles

### 6. JavaScript Optimization

- Minify JavaScript (Vite does this automatically)
- Use tree shaking
- Avoid large libraries when possible

### 7. Service Worker for PWA

Create a service worker for offline support:

```javascript
// sw.js
const CACHE_NAME = 'healthmate-v1';
const urlsToCache = ['/'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

---

## Backend Performance

### 1. Enable Compression

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Database Connection Pooling

```javascript
mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 2,
  socketTimeoutMS: 45000,
  serverSelectionTimeoutMS: 5000,
});
```

### 3. Implement Caching

Install Redis:

```bash
npm install redis
```

Cache frequently accessed data:

```javascript
const redis = require('redis');
const client = redis.createClient();

// Cache middleware
const cache = async (req, res, next) => {
  const key = req.originalUrl;
  const cached = await client.get(key);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  res.sendResponse = res.json;
  res.json = (body) => {
    client.set(key, JSON.stringify(body), 'EX', 3600);
    res.sendResponse(body);
  };
  
  next();
};
```

### 4. Optimize Queries

- Use indexes on frequently queried fields
- Use `.select()` to limit returned fields
- Use `.lean()` for read-only operations

```javascript
// Bad - returns all fields
const users = await User.find();

// Good - returns only needed fields
const users = await User.find().select('name email').lean();
```

### 5. Implement Pagination

```javascript
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 10;
const skip = (page - 1) * limit;

const results = await Model.find()
  .skip(skip)
  .limit(limit);
```

### 6. Use Streaming for Large Responses

```javascript
app.get('/large-data', (req, res) => {
  const stream = fs.createReadStream('large-file.json');
  stream.pipe(res);
});
```

### 7. Implement Rate Limiting

Already implemented in `server/index.js`:

```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
```

---

## Database Optimization

### 1. Create Indexes

Create indexes for frequently queried fields:

```javascript
// In your model files
userSchema.index({ email: 1 });
symptomSchema.index({ userId: 1, createdAt: -1 });
medicineSchema.index({ userId: 1, reminderTime: 1 });
```

### 2. Use Compound Indexes

For complex queries:

```javascript
symptomSchema.index({ userId: 1, status: 1, createdAt: -1 });
```

### 3. Optimize Aggregation Pipelines

- Use `$match` early in the pipeline
- Limit results with `$limit`
- Use `$project` to limit fields

```javascript
const results = await Model.aggregate([
  { $match: { status: 'active' } },
  { $limit: 100 },
  { $project: { name: 1, email: 1 } }
]);
```

### 4. Use TTL Indexes for Temporary Data

```javascript
// Auto-delete documents after 30 days
notificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });
```

### 5. Monitor Database Performance

Use MongoDB Atlas built-in monitoring:
- Query performance
- Index usage
- Connection pool stats
- Disk I/O

---

## CDN & Caching

### 1. Use Cloudflare CDN

- Serve static assets through CDN
- Enable caching for images, CSS, JS
- Use Brotli compression

### 2. Cache-Control Headers

```javascript
app.use(express.static('public', {
  maxAge: '1y',
  etag: true,
  lastModified: true,
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));
```

### 3. Implement HTTP/2

Vercel and Netlify automatically enable HTTP/2.

### 4. Use Preloading

```html
<link rel="preload" href="/critical.css" as="style">
<link rel="preload" href="/font.woff2" as="font" crossorigin>
```

### 5. Use Prefetching

```html
<link rel="prefetch" href="/next-page.js">
```

---

## Mobile Optimization

### 1. Responsive Design

Already implemented with Tailwind CSS responsive classes.

### 2. Touch Optimization

- Ensure buttons are at least 44x44px
- Add touch-action CSS property
- Use appropriate input types

```css
button {
  min-width: 44px;
  min-height: 44px;
  touch-action: manipulation;
}
```

### 3. Optimize for Slow Networks

- Lazy load images
- Use progressive image loading
- Implement skeleton screens

### 4. Reduce JavaScript Execution Time

- Defer non-critical JavaScript
- Use `requestIdleCallback` for background tasks

```javascript
requestIdleCallback(() => {
  // Load non-critical features
});
```

### 5. Optimize Battery Life

- Reduce animations on mobile
- Use `will-change` sparingly
- Implement pause on visibility change

```javascript
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations, timers
  } else {
    // Resume
  }
});
```

---

## Monitoring & Analytics

### 1. Web Vitals

Monitor Core Web Vitals:

```javascript
// Add to your app
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

onCLS(console.log);
onFID(console.log);
onFCP(console.log);
onLCP(console.log);
onTTFB(console.log);
```

### 2. Google Analytics

```javascript
// Add to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 3. Performance Budgets

Set performance budgets in Vite:

```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['framer-motion', 'lucide-react']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
}
```

### 4. Lighthouse CI

Run Lighthouse in CI:

```yaml
# .github/workflows/lighthouse.yml
- name: Run Lighthouse
  uses: treosh/lighthouse-ci-action@v9
  with:
    urls: |
      https://yourdomain.com
    uploadArtifacts: true
```

### 5. Real User Monitoring (RUM)

Use Sentry or other RUM tools for real-time performance data.

---

## Performance Checklist

### Frontend
- [ ] Code splitting implemented
- [ ] Images optimized (WebP, lazy loading)
- [ ] Bundle size analyzed and optimized
- [ ] Fonts optimized
- [ ] CSS minified
- [ ] Service worker implemented
- [ ] Core Web Vitals monitored

### Backend
- [ ] Compression enabled
- [ ] Database connection pooling configured
- [ ] Caching implemented (Redis)
- [ ] Queries optimized with indexes
- [ ] Pagination implemented
- [ ] Rate limiting configured
- [ ] Response times monitored

### Database
- [ ] Indexes created for frequent queries
- [ ] Compound indexes for complex queries
- [ ] Aggregation pipelines optimized
- [ ] TTL indexes for temporary data
- [ ] Performance monitored

### CDN & Caching
- [ ] CDN configured (Cloudflare)
- [ ] Cache-Control headers set
- [ ] HTTP/2 enabled
- [ ] Preloading implemented
- [ ] Prefetching implemented

### Mobile
- [ ] Responsive design tested
- [ ] Touch targets optimized
- [ ] Slow network optimization
- [ ] Battery optimization
- [ ] Mobile-specific testing

---

## Performance Targets

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Load Time
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.8s
- **Speed Index**: < 3.4s

### Backend
- **API Response Time**: < 200ms (p95)
- **Database Query Time**: < 50ms (p95)
- **Error Rate**: < 0.1%

---

## Tools & Resources

### Performance Testing Tools
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)
- [PageSpeed Insights](https://pagespeed.web.dev/)

### Monitoring Tools
- [Sentry](https://sentry.io/)
- [New Relic](https://newrelic.com/)
- [Datadog](https://www.datadoghq.com/)
- [Google Analytics](https://analytics.google.com/)

### Optimization Tools
- [Webpack Bundle Analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer)
- [PurgeCSS](https://purgecss.com/)
- [ImageOptim](https://imageoptim.com/)
- [TinyPNG](https://tinypng.com/)

---

## Continuous Optimization

### Weekly
- Review performance metrics
- Check error rates
- Monitor database performance

### Monthly
- Analyze Core Web Vitals
- Review bundle size
- Check CDN performance

### Quarterly
- Performance audit
- Update dependencies
- Review and optimize indexes

### Annually
- Full performance review
- Architecture optimization
- Technology stack evaluation

---

## Troubleshooting

### Slow Load Times
1. Check bundle size
2. Verify CDN configuration
3. Review database queries
4. Check server response times

### High Memory Usage
1. Profile memory usage
2. Check for memory leaks
3. Optimize data structures
4. Implement pagination

### Database Slow Queries
1. Check index usage
2. Optimize aggregation pipelines
3. Review connection pool
4. Consider sharding for large datasets

### Poor Mobile Performance
1. Test on real devices
2. Check network conditions
3. Optimize images
4. Reduce JavaScript execution
