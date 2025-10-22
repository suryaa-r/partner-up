@echo off
title Partner Up - Complete App Launcher
color 0A

echo ========================================
echo    PARTNER UP - SMART TRAVEL COMPANION
echo ========================================
echo.

echo [1/3] Starting MongoDB...
start "MongoDB" cmd /k "cd /d "%~dp0" && mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data"

timeout /t 3 /nobreak >nul

echo [2/3] Starting Backend Server (Port 8080)...
start "Backend" cmd /k "cd /d "%~dp0partner-up-backend" && node server.js"

timeout /t 2 /nobreak >nul

echo [3/3] Opening Test Page...
start "" "test-api.html"

echo.
echo ========================================
echo    ALL SERVICES STARTED SUCCESSFULLY!
echo ========================================
echo.
echo Backend API: http://localhost:8080
echo Test Page: test-api.html
echo.
echo Press any key to exit launcher...
pause >nul