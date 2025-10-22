@echo off
echo 📱 Partner Up - Mobile Setup
echo ========================

echo.
echo 🔍 Finding your IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
    set IP=!IP: =!
    goto :found
)

:found
echo Your IP Address: %IP%
echo.

echo 🚀 Starting backend server...
start "Backend Server" cmd /k "cd partner-up-backend && npm run dev"

echo.
echo 📱 To access on mobile:
echo 1. Connect mobile to same WiFi
echo 2. Open browser on mobile
echo 3. Go to: http://%IP%:3000/test-frontend.html
echo.

echo 🌐 Starting frontend server...
python -m http.server 3000

pause