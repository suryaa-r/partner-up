@echo off
echo ========================================
echo   Partner Up - Quick Fix & Start
echo ========================================
echo.

echo 1. Starting backend server...
echo.

cd "partner-up-backend"

if not exist "node_modules" (
    echo Installing backend dependencies...
    npm install
    echo.
)

echo Starting simple backend server...
start "Partner Up Backend" cmd /k "node simple-server.js"

echo.
echo 2. Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo.
echo 3. Opening frontend in browser...
cd ..
start "" "test-frontend.html"

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Backend: http://localhost:8080
echo Frontend: test-frontend.html (opened in browser)
echo.
echo If login/dashboard still not working:
echo 1. Check if backend window shows "Server running"
echo 2. Try refreshing the browser page
echo 3. Check browser console for errors (F12)
echo.
pause