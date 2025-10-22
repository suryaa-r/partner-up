# 📱 Mobile Setup Guide - Partner Up

## 🚀 Quick Setup for Real Mobile Testing

### Step 1: Find Your Computer's IP Address
```bash
# Windows
ipconfig
# Look for "IPv4 Address" (usually 192.168.x.x)

# Example: 192.168.1.100
```

### Step 2: Update Frontend for Mobile
Open `test-frontend.html` and change:
```javascript
const API_URL = 'http://localhost:8080/api';
```
To:
```javascript
const API_URL = 'http://YOUR_IP_ADDRESS:8080/api';
// Example: const API_URL = 'http://192.168.1.100:8080/api';
```

### Step 3: Start Backend Server
```bash
cd partner-up-backend
npm run dev
```

### Step 4: Serve Frontend
```bash
# Option 1: Python (if installed)
python -m http.server 3000

# Option 2: Node.js (if installed)
npx http-server -p 3000

# Option 3: Use any local server
```

### Step 5: Access on Mobile
Open mobile browser and go to:
```
http://YOUR_IP_ADDRESS:3000/test-frontend.html
```

## 🔧 Network Configuration

### Windows Firewall
1. Open Windows Defender Firewall
2. Click "Allow an app through firewall"
3. Add Node.js and Python (if using)
4. Allow both Private and Public networks

### Router Settings
- Ensure both devices are on same WiFi network
- Some routers block device-to-device communication
- Try mobile hotspot if WiFi doesn't work

## 📱 Mobile Optimization

### Responsive Design
- All pages already have responsive CSS
- Touch-friendly buttons and inputs
- Mobile-optimized layouts

### Camera Access
- HTTPS required for camera in production
- Use `ngrok` for HTTPS tunnel if needed

## 🌐 Production Deployment Options

### 1. Netlify (Frontend)
```bash
# Build and deploy frontend
npm run build
# Upload to Netlify
```

### 2. Heroku (Backend)
```bash
# Deploy backend to Heroku
git push heroku main
```

### 3. Vercel (Full Stack)
```bash
# Deploy both frontend and backend
vercel --prod
```

## 🔒 HTTPS Setup (For Camera)

### Using ngrok
```bash
# Install ngrok
npm install -g ngrok

# Tunnel backend
ngrok http 8080

# Tunnel frontend  
ngrok http 3000
```

## 📋 Testing Checklist

- [ ] Backend running on network IP
- [ ] Frontend accessible from mobile
- [ ] Registration works
- [ ] Login works
- [ ] KYC camera works
- [ ] Trip creation works
- [ ] Real-time features work

## 🚨 Troubleshooting

### Can't Access from Mobile
1. Check firewall settings
2. Verify IP address is correct
3. Try mobile hotspot
4. Use ngrok for tunneling

### Camera Not Working
1. Ensure HTTPS (use ngrok)
2. Grant camera permissions
3. Test in Chrome/Safari

### API Errors
1. Check backend is running
2. Verify CORS settings
3. Check network connectivity