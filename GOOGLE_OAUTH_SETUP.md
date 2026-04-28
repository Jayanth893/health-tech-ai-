# Google OAuth Setup Guide for HealthMate AI

This guide explains how to set up Google Sign-In for your HealthMate AI application.

## Table of Contents
1. [Overview](#overview)
2. [Create Google OAuth Credentials](#create-google-oauth-credentials)
3. [Configure Environment Variables](#configure-environment-variables)
4. [Set Up Authorized Domains](#set-up-authorized-domains)
5. [Test the Integration](#test-the-integration)
6. [Troubleshooting](#troubleshooting)

---

## Overview

Google OAuth allows users to sign in to HealthMate AI using their Google account. The flow works as follows:

1. User clicks "Continue with Google" button
2. Frontend redirects to Google's OAuth consent screen
3. User authenticates with Google
4. Google redirects back to your backend with user info
5. Backend creates/authenticates user and generates tokens
6. Backend redirects to frontend with tokens
7. Frontend stores tokens and logs user in

---

## Create Google OAuth Credentials

### Step 1: Go to Google Cloud Console
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Create a new project or select an existing one

### Step 2: Enable Google+ API
1. Go to "APIs & Services" > "Library"
2. Search for "Google+ API" or "Google People API"
3. Click "Enable"

### Step 3: Create OAuth Credentials
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Configure consent screen:
   - Choose "External" (for testing) or "Internal" (for organization)
   - Fill in app name: "HealthMate AI"
   - Add user support email
   - Add developer contact email
   - Save and continue

4. Select "Web application" as application type
5. Configure OAuth client:
   - Name: "HealthMate AI Web Client"
   - Authorized JavaScript origins: Add your frontend URLs
     - `http://localhost:3000` (for development)
     - `https://yourdomain.com` (for production)
   - Authorized redirect URIs: Add your backend callback URLs
     - `http://localhost:5000/api/auth/google/callback` (for development)
     - `https://your-backend-url.com/api/auth/google/callback` (for production)

6. Click "Create"

### Step 4: Copy Credentials
After creation, you'll see:
- **Client ID** (starts with numbers, looks like: `123456789-abc123.apps.googleusercontent.com`)
- **Client Secret** (a longer string)

**Important**: Copy these values immediately. The client secret will be hidden after you close this dialog.

---

## Configure Environment Variables

### Backend Environment Variables

Add these to your `server/.env` file:

```bash
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Frontend URL (for redirects)
FRONTEND_URL=http://localhost:3000
```

For production:
```bash
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
GOOGLE_CALLBACK_URL=https://your-backend-url.com/api/auth/google/callback
FRONTEND_URL=https://yourdomain.com
```

### Frontend Environment Variables

Add this to your frontend `.env` file:

```bash
VITE_API_URL=http://localhost:5000/api
```

For production:
```bash
VITE_API_URL=https://your-backend-url.com/api
```

---

## Set Up Authorized Domains

### In Google Cloud Console

1. Go to "APIs & Services" > "Credentials" > "OAuth consent screen"
2. Under "Authorized domains", add:
   - `localhost` (for development)
   - `yourdomain.com` (for production, without https://)
3. Save changes

### Add Test Users (For Development)

If your app is in "Testing" mode:
1. Go to "APIs & Services" > "OAuth consent screen"
2. Under "Test users", click "Add users"
3. Add the email addresses of users who can test the OAuth
4. Save changes

---

## Test the Integration

### Development Testing

1. Start your backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Start your frontend:
   ```bash
   npm run dev
   ```

3. Open http://localhost:3000 in browser

4. Go to Login or Signup page

5. Click "Continue with Google"

6. You should see Google's OAuth consent screen

7. After authenticating, you should be redirected back and logged in

### What Happens Behind the Scenes

1. Frontend redirects to: `http://localhost:5000/api/auth/google`
2. Backend redirects to Google's OAuth consent screen
3. User authenticates with Google
4. Google redirects to: `http://localhost:5000/api/auth/google/callback`
5. Backend processes the user info and generates tokens
6. Backend redirects to: `http://localhost:3000/auth/callback?token=xxx&refresh=yyy`
7. Frontend processes tokens and logs user in

---

## Troubleshooting

### Common Issues

#### 1. "Error 400: redirect_uri_mismatch"

**Cause**: The redirect URI in your code doesn't match the one configured in Google Cloud Console.

**Solution**:
- Check that `GOOGLE_CALLBACK_URL` in your `.env` file exactly matches one of the "Authorized redirect URIs" in Google Cloud Console
- Must match exactly including `http` vs `https` and port numbers

#### 2. "Error 401: invalid_client"

**Cause**: Client ID or Client Secret is incorrect.

**Solution**:
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in your `.env` file
- Make sure there are no extra spaces
- Regenerate credentials if needed

#### 3. "This app isn't verified"

**Cause**: Your app is in testing mode and the user is not listed as a test user.

**Solution**:
- Add the user's email to the "Test users" list in Google Cloud Console
- Or submit your app for verification (required for production)

#### 4. "Cookie "connect.sid" not found"

**Cause**: Session middleware is not properly configured (though we don't use sessions for OAuth).

**Solution**: This should not affect the current implementation. If you see this, the OAuth should still work.

#### 5. Button Does Nothing When Clicked

**Cause**: 
- Environment variables not loaded
- Backend not running
- CORS issues

**Solution**:
- Check that backend is running on the correct port
- Verify environment variables are set
- Check browser console for errors
- Check backend console for errors

#### 6. "Cannot GET /api/auth/google/callback"

**Cause**: Passport is not properly initialized or the route is not registered.

**Solution**:
- Verify `require('./config/passport.config')` is called in `server/index.js`
- Check that auth routes are registered: `app.use('/api/auth', authRoutes)`

### Debugging Steps

1. **Check Environment Variables**:
   ```bash
   # In server directory
   node -e "console.log(require('dotenv').config().parsed)"
   ```

2. **Verify Backend OAuth Route**:
   Open browser and go to: `http://localhost:5000/api/auth/google`
   - Should redirect to Google, not show an error

3. **Check Logs**:
   - Backend console for any errors
   - Browser console (F12) for any JavaScript errors

4. **Test Backend OAuth Endpoint**:
   ```bash
   curl -v http://localhost:5000/api/auth/google
   ```
   Should show a redirect to Google's OAuth server

### Reset Everything

If you're stuck, try:

1. Delete and recreate OAuth credentials in Google Cloud Console
2. Double-check all environment variables
3. Restart both frontend and backend servers
4. Clear browser cookies and cache
5. Try in an incognito window

---

## Production Deployment

### Before Going Live

1. **Submit for Verification**:
   - Go to Google Cloud Console > APIs & Services > OAuth consent screen
   - Click "Publish App" (or "Submit for verification" if you have sensitive scopes)
   - Google will review your app (takes a few days)

2. **Update Privacy Policy**:
   - Create a privacy policy page explaining how you use user data
   - Link it in your app and in Google Cloud Console

3. **Configure Production URLs**:
   - Add production domains to authorized JavaScript origins
   - Add production callback URL to authorized redirect URIs
   - Update environment variables in production

4. **Security Checklist**:
   - Never commit client secrets to Git
   - Use environment variables for all secrets
   - Enable HTTPS in production
   - Set up proper CORS policies

---

## Additional Resources

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Passport.js Google Strategy](http://www.passportjs.org/packages/passport-google-oauth20/)
- [Google Cloud Console](https://console.cloud.google.com/)

---

## Support

If you're still having issues:
1. Check the browser console for errors
2. Check the backend terminal for error logs
3. Verify all environment variables are set correctly
4. Ensure the callback URLs match exactly between your code and Google Cloud Console
