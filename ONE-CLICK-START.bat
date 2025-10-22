@echo off
title Partner Up - One Click Start
cls

echo Starting Partner Up App...

REM Kill any existing processes
taskkill /f /im mongod.exe 2>nul
taskkill /f /im node.exe 2>nul

REM Start MongoDB
echo [1/4] Starting MongoDB...
start /min "MongoDB" cmd /c "mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data --quiet"

REM Wait for MongoDB
ping 127.0.0.1 -n 6 > nul

REM Start Backend
echo [2/4] Starting Backend...
cd /d "%~dp0partner-up-backend"
start /min "Backend" cmd /c "node start-server.js"

REM Wait for Backend
ping 127.0.0.1 -n 4 > nul

REM Test Backend
echo [3/4] Testing Backend...
cd /d "%~dp0"
curl -s http://localhost:8080/api/health > nul
if %errorlevel% neq 0 (
    echo Backend failed to start!
    pause
    exit
)

REM Open Frontend
echo [4/4] Opening App...
start "" "test-frontend.html"

echo.
echo ✅ Partner Up is running!
echo ✅ MongoDB: Active
echo ✅ Backend: http://localhost:8080
echo ✅ Frontend: Opened in browser
echo.
echo Close this window to stop the app.
pause > nul

REM Cleanup on exit
taskkill /f /im mongod.exe 2>nul
taskkill /f /im node.exe 2>nul