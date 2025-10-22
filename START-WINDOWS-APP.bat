@echo off
title Partner Up - Windows App Startup
color 0A
echo.
echo ========================================
echo    🚗 PARTNER UP - WINDOWS STARTUP 🚗
echo ========================================
echo.

REM Kill existing processes
echo 🧹 Cleaning up existing processes...
taskkill /f /im mongod.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
timeout /t 2 /nobreak >nul

REM Start Simple Backend (no MongoDB needed)
echo 🔧 Starting Simple Backend Server...
cd "partner-up-backend"
start "Backend Server" cmd /k "echo ✅ Backend Server Running on http://localhost:8080 && node simple-start.js"
cd ..
echo    Waiting for backend to start...
timeout /t 5 /nobreak >nul

REM Start Frontend Server
echo 🌐 Starting Frontend Server...
start "Frontend Server" cmd /k "echo ✅ Frontend Server Running on http://localhost:3000 && python -m http.server 3000"
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo           ✅ ALL SYSTEMS READY! ✅
echo ========================================
echo.
echo 💻 WINDOWS ACCESS:
echo    http://localhost:3000/test-frontend.html
echo.
echo 🔧 BACKEND API:
echo    http://localhost:8080/api/health
echo.
echo 👤 TEST LOGIN CREDENTIALS:
echo    Phone: +1234567890
echo    Password: password123
echo.
echo 📋 WHAT TO DO NEXT:
echo    1. Open http://localhost:3000/test-frontend.html
echo    2. Login with test credentials
echo    3. Test all features
echo.
echo ⚠️  TROUBLESHOOTING:
echo    - If Python not found, install Python 3.x
echo    - If Node.js errors, run: npm install in partner-up-backend
echo    - Check Windows Firewall if connection fails
echo.
echo Press any key to exit (servers will keep running)...
pause >nul