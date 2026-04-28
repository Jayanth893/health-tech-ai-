# HealthMate AI - Security Hardening Guide

## Overview
This guide covers security best practices and hardening measures for HealthMate AI to ensure the application is secure, compliant with healthcare regulations, and protected against common vulnerabilities.

## Table of Contents
1. [Authentication Security](#authentication-security)
2. [Data Protection](#data-protection)
3. [API Security](#api-security)
4. [Frontend Security](#frontend-security)
5. [Database Security](#database-security)
6. [Infrastructure Security](#infrastructure-security)
7. [Compliance](#compliance)
8. [Security Testing](#security-testing)

---

## Authentication Security

### 1. JWT Best Practices

**Current Implementation** (Already in place):
- Strong secret keys (minimum 32 characters)
- Token expiration (7 days)
- Refresh token mechanism
- Secure token storage

**Additional Recommendations**:
```javascript
// Use environment-specific secrets
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

// Implement token rotation
const rotateToken = (oldToken) => {
  // Generate new token, invalidate old one
};

// Use short-lived access tokens + refresh tokens
const ACCESS_TOKEN_EXPIRE = '15m';
const REFRESH_TOKEN_EXPIRE = '7d';
```

### 2. Password Security

**Current Implementation** (Already in place):
- bcrypt hashing with salt rounds
- Minimum password length
- Password complexity requirements

**Additional Recommendations**:
```javascript
// Increase bcrypt rounds for production
const saltRounds = process.env.NODE_ENV === 'production' ? 12 : 10;

// Implement password history
const passwordHistory = [];

// Implement account lockout after failed attempts
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_TIME = 15 * 60 * 1000; // 15 minutes
```

### 3. Multi-Factor Authentication (MFA)

Implement TOTP-based 2FA:

```bash
npm install speakeasy qrcode
```

```javascript
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');

// Generate secret
const secret = speakeasy.generateSecret({
  name: 'HealthMate AI',
  issuer: 'HealthMate AI',
  length: 32
});

// Generate QR code
QRCode.toDataURL(secret.otpauth_url, (err, data) => {
  // Display QR code to user
});

// Verify token
const verified = speakeasy.totp.verify({
  secret: secret.base32,
  encoding: 'base32',
  token: userToken
});
```

### 4. Session Management

```javascript
// Implement session timeout
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

// Implement concurrent session limits
const MAX_CONCURRENT_SESSIONS = 3;

// Implement session invalidation on password change
```

---

## Data Protection

### 1. Encryption at Rest

Encrypt sensitive data before storage:

```javascript
const crypto = require('crypto');

const encrypt = (text) => {
  const algorithm = 'aes-256-gcm';
  const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return {
    iv: iv.toString('hex'),
    encryptedData: encrypted,
    authTag: authTag.toString('hex')
  };
};

const decrypt = (encryptedData, iv, authTag) => {
  const algorithm = 'aes-256-gcm';
  const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
  const decipher = crypto.createDecipheriv(
    algorithm,
    key,
    Buffer.from(iv, 'hex')
  );
  
  decipher.setAuthTag(Buffer.from(authTag, 'hex'));
  
  let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};
```

### 2. Encryption in Transit

**Current Implementation** (Already in place):
- HTTPS enforced in production
- TLS 1.2+ required
- Secure cookies

**Additional Recommendations**:
```javascript
// Use HSTS header
app.use(helmet.hsts({
  maxAge: 31536000,
  includeSubDomains: true,
  preload: true
}));

// Use secure cookies
res.cookie('token', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

### 3. Data Masking

Mask sensitive data in logs and responses:

```javascript
const maskEmail = (email) => {
  const [name, domain] = email.split('@');
  return `${name[0]}${'*'.repeat(name.length - 1)}@${domain}`;
};

const maskPhone = (phone) => {
  return phone.replace(/(\d{3})\d{6}(\d{4})/, '$1******$2');
};
```

### 4. Data Retention

Implement automatic data deletion:

```javascript
// Delete old notifications after 90 days
const deleteOldNotifications = async () => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - 90);
  
  await Notification.deleteMany({
    createdAt: { $lt: cutoffDate }
  });
};

// Run daily
setInterval(deleteOldNotifications, 24 * 60 * 60 * 1000);
```

---

## API Security

### 1. Rate Limiting

**Current Implementation** (Already in place):
- Global rate limiting
- Per-IP limits

**Additional Recommendations**:
```javascript
// Implement endpoint-specific rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication attempts'
});

app.post('/api/auth/login', authLimiter, loginHandler);
app.post('/api/auth/signup', authLimiter, signupHandler);
```

### 2. Input Validation

**Current Implementation** (Already in place):
- Express-validator for validation
- Schema validation in Mongoose

**Additional Recommendations**:
```javascript
const { body, param, query, validationResult } = require('express-validator');

// Sanitize input
app.post('/api/symptom', [
  body('symptoms').isArray().withMessage('Symptoms must be an array'),
  body('symptoms.*.name').trim().escape(),
  body('symptoms.*.severity').isIn(['mild', 'moderate', 'severe']),
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});
```

### 3. SQL Injection Prevention

MongoDB is NoSQL, but still sanitize inputs:

```javascript
// Never use eval() with user input
// Use parameterized queries
const result = await User.findOne({ 
  email: req.body.email 
});

// Sanitize MongoDB operators
const sanitizeMongo = (obj) => {
  const sanitized = { ...obj };
  delete sanitized.$where;
  delete sanitized.$ne;
  delete sanitized.$in;
  return sanitized;
};
```

### 4. XSS Protection

**Current Implementation** (Already in place):
- Helmet.js for security headers
- Content Security Policy

**Additional Recommendations**:
```javascript
// Add CSP header
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'", "https://apis.google.com"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https:"],
    connectSrc: ["'self'", "https://your-backend-url.com"],
    fontSrc: ["'self'"],
    objectSrc: ["'none'"],
    mediaSrc: ["'self'"],
    frameSrc: ["'none'"]
  }
}));

// Sanitize user-generated content in frontend
import DOMPurify from 'dompurify';

const clean = DOMPurify.sanitize(dirtyContent);
```

### 5. CORS Configuration

**Current Implementation** (Already in place):
- CORS configured with whitelist

**Additional Recommendations**:
```javascript
const allowedOrigins = [
  'https://yourdomain.com',
  'https://www.yourdomain.com'
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

## Frontend Security

### 1. Secure Storage

```javascript
// Store JWT in httpOnly cookie (preferred)
// Or use localStorage with caution

// Implement token refresh mechanism
const refreshToken = async () => {
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    credentials: 'include'
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
};

// Clear sensitive data on logout
const logout = () => {
  localStorage.removeItem('token');
  sessionStorage.clear();
  // Clear any sensitive state
};
```

### 2. Secure Routing

```javascript
// Protected route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Use in App.tsx
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

### 3. Content Security Policy

Add CSP meta tag:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://apis.google.com; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data: https:;">
```

### 4. Referrer Policy

```html
<meta name="referrer" content="strict-origin-when-cross-origin">
```

---

## Database Security

### 1. MongoDB Security

**Current Implementation** (Already in place):
- Authentication enabled
- SCRAM authentication
- IP whitelisting

**Additional Recommendations**:
```javascript
// Enable field-level encryption
const encryptedFields = ['ssn', 'creditCard', 'medicalId'];

// Use MongoDB Atlas encryption at rest
// Enable audit logging
// Implement role-based access control
```

### 2. Connection Security

```javascript
// Use SSL/TLS for database connections
mongoose.connect(process.env.MONGODB_URI, {
  ssl: true,
  tls: true,
  tlsCAFile: process.env.MONGODB_CA_FILE,
  tlsCertificateKeyFile: process.env.MONGODB_CERT_FILE,
  tlsCertificateKeyFilePassword: process.env.MONGODB_CERT_PASSWORD
});
```

### 3. Query Security

```javascript
// Always validate user ownership
const getUserData = async (userId, requestingUserId) => {
  if (userId !== requestingUserId) {
    throw new Error('Unauthorized');
  }
  return await User.findById(userId);
};

// Use lean() for read operations
const users = await User.find().lean();

// Limit returned fields
const user = await User.findById(id).select('-password -resetToken');
```

### 4. Backup Security

```javascript
// Encrypt backups
const encryptBackup = (backupData) => {
  // Implement encryption
};

// Store backups in secure location
// Implement backup rotation
// Test restore process regularly
```

---

## Infrastructure Security

### 1. Server Security

```bash
# Update system regularly
sudo apt update && sudo apt upgrade -y

# Configure firewall
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# Disable root login
sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config

# Use SSH keys only
sudo sed -i 's/PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config

# Restart SSH
sudo systemctl restart sshd
```

### 2. Environment Variables

```bash
# Never commit .env files
echo ".env" >> .gitignore
echo ".env.production" >> .gitignore

# Use environment-specific configs
# Rotate secrets regularly
# Use secret management services (AWS Secrets Manager, HashiCorp Vault)
```

### 3. Dependency Security

```bash
# Audit dependencies
npm audit

# Fix vulnerabilities
npm audit fix

# Use npm ci instead of npm install in production
npm ci

# Lock dependency versions
npm shrinkwrap
```

### 4. Container Security

```dockerfile
# Use non-root user
FROM node:18-alpine
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
USER nodejs

# Use minimal base image
# Scan images for vulnerabilities
# Update base images regularly
```

---

## Compliance

### 1. HIPAA Compliance

**Key Requirements**:
- Encrypt PHI at rest and in transit
- Implement access controls
- Audit logging
- Business associate agreements
- Risk assessments

**Implementation**:
```javascript
// Audit logging
const auditLog = async (action, userId, details) => {
  await AuditLog.create({
    action,
    userId,
    details,
    timestamp: new Date(),
    ipAddress: req.ip,
    userAgent: req.headers['user-agent']
  });
};

// Access controls
const checkAccess = (user, resource) => {
  // Implement role-based access
  // Log access attempts
};

// Data minimization
const minimizeData = (user) => {
  return {
    id: user.id,
    name: user.name,
    // Only return necessary fields
  };
};
```

### 2. GDPR Compliance

**Key Requirements**:
- Data subject rights
- Right to be forgotten
- Data portability
- Consent management
- Data breach notification

**Implementation**:
```javascript
// Right to be forgotten
const deleteUserData = async (userId) => {
  await User.findByIdAndDelete(userId);
  await Symptom.deleteMany({ userId });
  await Medicine.deleteMany({ userId });
  // Delete all user data
};

// Data export
const exportUserData = async (userId) => {
  const userData = await User.findById(userId);
  const symptoms = await Symptom.find({ userId });
  const medicines = await Medicine.find({ userId });
  
  return {
    user: userData,
    symptoms,
    medicines
  };
};

// Consent management
const updateConsent = async (userId, consentType, consentGiven) => {
  await Consent.updateOne(
    { userId, type: consentType },
    { given: consentGiven, updatedAt: new Date() },
    { upsert: true }
  );
};
```

### 3. SOC 2 Compliance

**Key Requirements**:
- Security monitoring
- Incident response
- Change management
- Access reviews
- Vulnerability management

---

## Security Testing

### 1. Automated Security Scanning

```bash
# OWASP ZAP
npm install -g zap-cli
zap-cli quick-scan --self-contained http://localhost:5000

# Snyk for dependency scanning
npm install -g snyk
snyk test

# SonarQube for code quality
npm install -g sonarqube-scanner
sonar-scanner
```

### 2. Penetration Testing

- Regular penetration testing
- Third-party security audits
- Bug bounty programs
- Security code reviews

### 3. Security Headers Check

```bash
# Check security headers
npx security-headers https://yourdomain.com
```

### 4. SSL/TLS Configuration

```bash
# Test SSL configuration
npx ssl-checker https://yourdomain.com

# Use SSL Labs
https://www.ssllabs.com/ssltest/
```

---

## Security Checklist

### Authentication
- [ ] Strong password policy
- [ ] JWT with secure secrets
- [ ] Token expiration
- [ ] Refresh token mechanism
- [ ] MFA implemented
- [ ] Account lockout
- [ ] Session timeout

### Data Protection
- [ ] Encryption at rest
- [ ] Encryption in transit
- [ ] Data masking
- [ ] Data retention policy
- [ ] Secure backup
- [ ] Audit logging

### API Security
- [ ] Rate limiting
- [ ] Input validation
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CORS configuration
- [ ] Security headers

### Database Security
- [ ] Authentication enabled
- [ ] SSL/TLS connections
- [ ] Query validation
- [ ] Access controls
- [ ] Backup encryption

### Infrastructure
- [ ] Firewall configured
- [ ] SSH hardening
- [ ] Environment variables secured
- [ ] Dependency scanning
- [ ] Container security

### Compliance
- [ ] HIPAA requirements met
- [ ] GDPR requirements met
- [ ] Audit logging
- [ ] Incident response plan
- [ ] Security training

---

## Incident Response

### 1. Detection

- Monitor security alerts
- Set up anomaly detection
- Implement intrusion detection

### 2. Response

- Have incident response plan
- Designate response team
- Communication procedures

### 3. Recovery

- Backup restoration
- System hardening
- Post-incident review

### 4. Reporting

- Document incidents
- Report to authorities (if required)
- Notify affected users

---

## Resources

### Security Tools
- [OWASP ZAP](https://www.zaproxy.org/)
- [Snyk](https://snyk.io/)
- [SonarQube](https://www.sonarqube.org/)
- [Burp Suite](https://portswigger.net/burp)

### Security Guidelines
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/)
- [GDPR Guidelines](https://gdpr.eu/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

### Security Training
- [OWASP Training](https://owasp.org/www-project-web-security-testing-guide/)
- [SANS Security Training](https://www.sans.org/)
- [Coursera Cybersecurity](https://www.coursera.org/browse/cybersecurity)
