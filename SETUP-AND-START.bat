@echo off
title Partner Up - Complete Setup and Start
color 0A
echo.
echo ========================================
echo    🚗 PARTNER UP - COMPLETE SETUP 🚗
echo ========================================
echo.

REM Get computer IP address
echo 🔍 Finding your computer's IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set COMPUTER_IP=%%b
        goto :found_ip
    )
)
:found_ip

echo ✅ Computer IP: %COMPUTER_IP%
echo.

REM Kill any existing processes
echo 🧹 Cleaning up existing processes...
taskkill /f /im mongod.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
timeout /t 2 /nobreak >nul

REM Start MongoDB
echo 🗄️ Starting MongoDB...
if not exist "mongodb-data" mkdir mongodb-data
start "MongoDB" /min "mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe" --dbpath "mongodb-data"
echo    Waiting for MongoDB to start...
timeout /t 5 /nobreak >nul

REM Install backend dependencies if needed
echo 📦 Checking backend dependencies...
cd partner-up-backend
if not exist "node_modules" (
    echo    Installing backend dependencies...
    npm install
)

REM Create test data
echo 👤 Creating test users...
node create-test-data.js
timeout /t 2 /nobreak >nul

REM Start Backend Server
echo 🔧 Starting Backend Server...
start "Backend Server" cmd /k "echo Backend Server Running on Port 8080 && npm run dev"
cd ..
echo    Waiting for backend to start...
timeout /t 8 /nobreak >nul

REM Start Frontend Server
echo 🌐 Starting Frontend Server...
start "Frontend Server" cmd /k "echo Frontend Server Running on Port 3000 && python -m http.server 3000"
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo           ✅ ALL SYSTEMS READY! ✅
echo ========================================
echo.
echo 📱 MOBILE ACCESS (Use this on your phone):
echo    http://%COMPUTER_IP%:3000/test-frontend.html
echo    http://%COMPUTER_IP%:3000/mobile-app.html
echo.
echo 💻 DESKTOP ACCESS:
echo    http://localhost:3000/test-frontend.html
echo    http://localhost:3000/mobile-app.html
echo.
echo 🔧 BACKEND API:
echo    http://%COMPUTER_IP%:8080/api/health
echo.
echo 👤 TEST LOGIN CREDENTIALS:
echo    Phone: +1234567890
echo    Password: password123
echo.
echo 📋 WHAT TO DO NEXT:
echo    1. Open the mobile URL on your phone
echo    2. Login with test credentials
echo    3. Test all features
echo.
echo ⚠️  IMPORTANT FOR MOBILE:
echo    - Make sure your phone and computer are on same WiFi
echo    - Allow firewall access if prompted
echo    - Use Chrome or Safari on mobile
echo.
echo Press any key to exit (servers will keep running)...
pause >nul