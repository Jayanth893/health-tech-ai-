# HealthMate AI - Authentication System

Complete authentication system with JWT, OTP, email verification, password reset, and Google OAuth.

## Architecture

```
Frontend (React + TypeScript)
├── AuthContext (Global auth state)
├── API Service (HTTP client with token refresh)
├── ProtectedRoute (Route guard)
└── Screens (Login, Signup, Forgot/Reset Password, OTP)

Backend (Node.js + Express)
├── MongoDB (User data storage)
├── JWT (Access & Refresh tokens)
├── bcrypt (Password hashing)
├── Nodemailer (Email service)
└── Passport (Google OAuth)
```

## Features Implemented

### Authentication Methods
- ✅ Email/Password Login
- ✅ Email/Password Registration
- ✅ Google OAuth 2.0
- ✅ JWT Access Tokens (7 days)
- ✅ JWT Refresh Tokens (30 days)
- ✅ Automatic token refresh

### Security Features
- ✅ Password hashing with bcrypt (salt rounds: 12)
- ✅ Account lockout after 5 failed attempts
- ✅ Rate limiting on auth endpoints
- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Input validation with express-validator

### Two-Factor Authentication
- ✅ OTP generation (6-digit numeric)
- ✅ OTP email delivery
- ✅ OTP expiration (10 minutes)
- ✅ OTP attempt limiting (3 attempts)

### Password Recovery
- ✅ Forgot password email
- ✅ Secure reset token (SHA-256 hashed)
- ✅ 30-minute token expiration
- ✅ Password reset confirmation

### User Management
- ✅ User profile CRUD
- ✅ Emergency contact management
- ✅ Health information storage
- ✅ Preferences management
- ✅ Account deletion

## API Endpoints

### Authentication (`/api/auth`)
```
POST   /register              - Create new account
POST   /login                 - Authenticate user
POST   /logout                - Invalidate refresh token
POST   /logout-all            - Clear all sessions
POST   /refresh               - Get new access token

POST   /otp/send              - Request OTP
POST   /otp/verify            - Verify OTP code

POST   /forgot-password       - Request reset email
POST   /reset-password        - Reset with token

GET    /google                - Initiate OAuth
GET    /google/callback       - OAuth callback
GET    /me                    - Get current user
```

### User Management (`/api/user`)
```
GET    /profile               - Get user profile
PUT    /profile               - Update profile
PUT    /change-password       - Change password
PUT    /preferences           - Update preferences
PUT    /emergency-contact     - Update emergency contact
PUT    /health-info           - Update health data
DELETE /account               - Delete account
```

## Database Schema (MongoDB)

### User Model
```javascript
{
  // Basic Info
  name: String (required),
  email: String (required, unique),
  password: String (hashed, select: false),
  phone: String,
  
  // Auth
  isEmailVerified: Boolean,
  is2FAEnabled: Boolean,
  provider: Enum['local', 'google'],
  googleId: String,
  
  // Security
  loginAttempts: Number,
  lockUntil: Date,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  refreshTokens: Array,
  
  // Profile
  avatar: String,
  dateOfBirth: Date,
  gender: Enum,
  bloodGroup: Enum,
  height: Number,
  weight: Number,
  allergies: [String],
  chronicConditions: [String],
  
  // Emergency
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  
  // Preferences
  preferences: {
    language: String,
    notifications: Object,
    darkMode: Boolean
  }
}
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- Gmail account (for SMTP)
- Google OAuth credentials

### 1. Backend Setup

```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthmate_ai
JWT_SECRET=your_super_secret_key
JWT_REFRESH_SECRET=your_refresh_secret

# Email (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

FRONTEND_URL=http://localhost:3000
```

Start server:
```bash
npm run dev
```

### 2. Frontend Setup

Frontend `.env` already created at root:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend (from root):
```bash
npm run dev
```

### 3. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Secret to `.env`

### 4. Email Setup (Gmail)

1. Enable 2-Factor Authentication on Gmail
2. Generate App Password:
   - Google Account → Security → 2-Step Verification → App passwords
   - Select "Mail" and your device
   - Copy the 16-character password to `SMTP_PASS`

## Security Considerations

### Production Deployment

1. **Environment Variables**: Never commit `.env` files
2. **JWT Secrets**: Use strong, random secrets (256-bit)
3. **HTTPS**: Always use HTTPS in production
4. **MongoDB**: Use MongoDB Atlas with IP whitelist
5. **Rate Limiting**: Adjust limits based on traffic
6. **CORS**: Restrict to your domain only
7. **Password Policy**: Enforce strong passwords

### Security Headers
The backend uses Helmet.js with these protections:
- Content Security Policy
- X-DNS-Prefetch-Control
- X-Frame-Options
- Strict-Transport-Security
- X-Download-Options
- X-Content-Type-Options
- X-Permitted-Cross-Domain-Policies

### Token Storage
- Access Token: Memory (React Context)
- Refresh Token: localStorage
- Tokens auto-refresh on 401 responses

## Frontend Integration

### Using AuthContext
```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  const handleLogin = async () => {
    const result = await login('email@example.com', 'password');
    if (result.success) {
      // Redirect to dashboard
    }
  };
}
```

### Protected Routes
```typescript
import ProtectedRoute from '../components/ProtectedRoute';

<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

### API Requests
```typescript
import { userAPI } from '../services/api.service';

const response = await userAPI.updateProfile({ name: 'John' });
```

## Testing the Authentication

### Test Scenarios

1. **Registration**
   - Valid email/password
   - Duplicate email (should fail)
   - Weak password (should fail)

2. **Login**
   - Valid credentials
   - Invalid password (track attempts)
   - Account lockout after 5 failures

3. **Password Reset**
   - Request reset email
   - Click reset link
   - Set new password
   - Login with new password

4. **Google OAuth**
   - Click "Continue with Google"
   - Select account
   - Redirect back to app

5. **Protected Routes**
   - Access /home without login → Redirect to /login
   - Login → Redirect to /home
   - Clear tokens → Redirect to /login

## Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```
Ensure MongoDB is running:
- Local: mongod --dbpath /path/to/data
- Atlas: Check connection string
```

**Email Not Sending**
```
- Verify SMTP credentials
- Check Gmail App Password is correct
- Ensure less secure apps is disabled
```

**Google OAuth Error**
```
- Verify redirect URI matches exactly
- Check Client ID/Secret
- Ensure domain is authorized
```

**Token Refresh Loop**
```
- Check JWT secrets match
- Verify refresh token storage
- Clear localStorage and retry
```

## Next Steps

1. Add phone number verification (Twilio)
2. Implement biometric authentication
3. Add session management UI
4. Enable audit logging
5. Add IP-based security alerts

## Support

For issues or questions:
- Check server logs in `server/`
- Verify environment variables
- Test API with Postman/curl
- Review error messages in browser console
