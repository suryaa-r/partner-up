# Partner Up - Troubleshooting Guide

## Quick Fix Steps

1. **Run the Quick Fix Script**
   ```
   Double-click: QUICK-FIX.bat
   ```

2. **Manual Steps if Quick Fix Doesn't Work**

### Backend Issues

**Problem**: Login/Dashboard not working, no output visible

**Solution**:
1. Open Command Prompt in the project folder
2. Run: `cd partner-up-backend`
3. Run: `node simple-server.js`
4. You should see: "🚀 Partner Up Simple Server running on http://localhost:8080"

**Test Backend**:
- Open browser: http://localhost:8080/api/health
- Should show: `{"status":"OK","timestamp":"...","service":"Partner Up API"}`

### Frontend Issues

**Problem**: Pages load but don't work

**Solution**:
1. Make sure backend is running (see above)
2. Open `test-frontend.html` in browser
3. Check browser console (F12) for errors
4. Look for "Backend connected" or "Mock mode active" message

### Common Issues

1. **Port 8080 already in use**
   - Close other applications using port 8080
   - Or change PORT in simple-server.js

2. **CORS errors in browser console**
   - Backend should handle this automatically
   - Try refreshing the page

3. **Token errors**
   - Clear browser localStorage: F12 → Application → Local Storage → Clear
   - Try logging in again

4. **Dependencies missing**
   - Run: `cd partner-up-backend && npm install`

## Test Sequence

1. Start backend: `node partner-up-backend/simple-server.js`
2. Open: `test-frontend.html`
3. Try registering a new account
4. Try logging in
5. Check if dashboard loads

## Files Fixed

- ✅ `partner-up-backend/middleware/auth.js` - Fixed token field mismatch
- ✅ `partner-up-backend/routes/users.js` - Fixed response format
- ✅ `partner-up-backend/server.js` - Fixed CORS and health endpoint
- ✅ `partner-up-backend/simple-server.js` - Enhanced with proper endpoints
- ✅ `dashboard.html` - Fixed profile data handling
- ✅ `test-frontend.html` - Already working correctly

## Success Indicators

- ✅ Backend shows: "🚀 Partner Up Simple Server running"
- ✅ Frontend shows: "Backend connected via direct - Live mode"
- ✅ Login redirects to dashboard
- ✅ Dashboard shows user profile and menu

If issues persist, check the browser console (F12) for specific error messages.