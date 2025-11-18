# HealHub Authentication System

## Overview
This document describes the authentication system implemented for the HealHub mental health support platform.

## Features Implemented

### ✅ Client-Side Routing
- **React Router DOM** for client-side navigation
- Routes: `/login`, `/signup`, `/dashboard`, `/ai-support`, `/peer-support`, `/resources`, `/book-counselor`
- Automatic redirects and route protection

### ✅ Authentication Context
- **AuthContext** provides centralized authentication state management
- User data persistence in localStorage
- Token-based authentication simulation
- Login/logout functionality

### ✅ Protected Routes
- **ProtectedRoute** component guards authenticated pages
- Automatic redirect to login for unauthenticated users
- Preserves intended destination after login

### ✅ Signup Flow
- Form validation (email format, password length, name requirements)
- Error handling with user-friendly messages
- Automatic redirect to dashboard on successful signup
- Duplicate email detection

### ✅ Login Flow
- Email/password authentication
- Error handling for invalid credentials
- Automatic redirect to intended page or dashboard
- Loading states during authentication

### ✅ Navigation
- **Navbar** component with user information display
- Logout functionality
- Active route highlighting
- Mobile-responsive navigation

## Demo Credentials
For testing purposes, use these credentials:
- **Email:** `demo@healhub.com`
- **Password:** `demo123`

Or create a new account with any valid email and password (minimum 6 characters).

## Authentication Flow

### 1. Initial Access
```
User visits any URL → Check authentication → Redirect to /login if not authenticated
```

### 2. Login Process
```
User enters credentials → Validate → Store in localStorage → Redirect to intended page
```

### 3. Signup Process
```
User fills form → Validate → Create account → Store in localStorage → Redirect to /dashboard
```

### 4. Protected Route Access
```
User visits protected route → Check authentication → Allow access or redirect to /login
```

### 5. Logout Process
```
User clicks logout → Clear localStorage → Redirect to /login
```

## File Structure

```
src/
├── contexts/
│   └── AuthContext.jsx          # Authentication state management
├── components/
│   ├── ProtectedRoute.jsx       # Route protection component
│   └── Navbar.jsx              # Navigation with auth features
├── pages/
│   ├── AuthPage.jsx            # Login/signup page
│   ├── Dashboard.jsx           # Protected dashboard
│   ├── AISupportPage.jsx       # Protected AI support
│   ├── PeerSupportCommunity.jsx # Protected peer support
│   ├── ResourceHub.jsx         # Protected resources
│   └── BookCounselor.jsx       # Protected booking
└── App.jsx                     # Main app with routing
```

## Testing the Authentication Flow

### Manual Testing Steps:

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Test unauthenticated access:**
   - Visit `http://localhost:5173`
   - Should redirect to `/login`

3. **Test login with demo credentials:**
   - Email: `demo@healhub.com`
   - Password: `demo123`
   - Should redirect to `/dashboard`

4. **Test signup:**
   - Click "Register" tab
   - Fill form with valid data
   - Should redirect to `/dashboard`

5. **Test protected routes:**
   - Navigate to `/ai-support`, `/resources`, etc.
   - Should work when authenticated

6. **Test logout:**
   - Click "Sign Out" in navbar
   - Should redirect to `/login`

7. **Test route protection:**
   - Logout, then try to visit `/dashboard` directly
   - Should redirect to `/login`

### Automated Testing:
Run the test script in browser console:
```javascript
// Copy and paste the contents of test-auth.js
```

## API Integration Notes

The current implementation uses simulated API calls. To integrate with a real backend:

1. **Update AuthContext.jsx:**
   - Replace `simulateLoginAPI` and `simulateSignupAPI` with real API calls
   - Update error handling for actual API responses
   - Add proper token refresh logic

2. **Environment Variables:**
   - Add API base URL to environment variables
   - Configure CORS settings on backend

3. **Security Considerations:**
   - Implement proper token expiration
   - Add refresh token functionality
   - Consider using httpOnly cookies for tokens

## Error Handling

The system handles various error scenarios:

- **Invalid email format**
- **Password too short**
- **Duplicate email during signup**
- **Invalid credentials during login**
- **Network errors**
- **Authentication token expiration**

All errors are displayed to users with clear, actionable messages.

## Security Features

- **Client-side validation** for immediate feedback
- **Route protection** prevents unauthorized access
- **Token storage** in localStorage (consider httpOnly cookies for production)
- **Automatic logout** on token expiration
- **Secure redirects** preserve intended destinations

## Browser Compatibility

- Modern browsers with ES6+ support
- React Router DOM v6
- LocalStorage support required

## Future Enhancements

- [ ] Add password reset functionality
- [ ] Implement email verification
- [ ] Add two-factor authentication
- [ ] Implement role-based access control
- [ ] Add session timeout warnings
- [ ] Implement "Remember Me" functionality
