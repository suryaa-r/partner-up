@echo off
echo ========================================
echo   Partner Up - Live Mode Startup
echo ========================================
echo.

echo 1. Starting MongoDB Database...
start "MongoDB" cmd /k "mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data"
echo    MongoDB starting in separate window...
echo.

echo 2. Waiting for MongoDB to initialize...
timeout /t 5 /nobreak > nul

echo 3. Installing backend dependencies...
cd "partner-up-backend"
npm install --silent
echo.

echo 4. Starting Backend Server...
start "Backend Server" cmd /k "node server.js"
echo    Backend starting on port 8080...
echo.

echo 5. Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo 6. Opening Frontend...
cd ..
start "" "test-frontend.html"
echo.

echo ========================================
echo   Live Mode Active!
echo ========================================
echo.
echo MongoDB: Running in separate window
echo Backend: http://localhost:8080
echo Frontend: test-frontend.html (opened)
echo.
echo All services running in LIVE MODE ONLY
echo No mock/fallback modes available
echo.
pause