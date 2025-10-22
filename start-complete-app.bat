@echo off
title Partner Up - Complete Application Startup
color 0A

echo.
echo ========================================
echo    PARTNER UP - COMPLETE STARTUP
echo ========================================
echo.

REM Kill any existing processes on ports 8080 and 8081
echo 🔄 Cleaning up existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /F /PID %%a >nul 2>&1

echo.
echo 🗄️  Starting MongoDB...
start /B mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data --port 27017

timeout /t 3 >nul

echo.
echo 🚀 Starting Backend API on port 8080...
cd springapp
start /B node server.js
cd ..

timeout /t 2 >nul

echo.
echo 🌐 Starting Frontend Server on port 8081...
start /B node frontend-server-8081.js

timeout /t 2 >nul

echo.
echo ✅ All services started successfully!
echo.
echo 📱 Access your app:
echo    Frontend: http://localhost:8081/test-frontend.html
echo    Dashboard: http://localhost:8081/dashboard.html
echo    Swagger API: http://localhost:8080/api-docs
echo.
echo 🔧 API Endpoints:
echo    Health: http://localhost:8080/api/health
echo    Register: POST http://localhost:8080/api/auth/register
echo    Login: POST http://localhost:8080/api/auth/login
echo.

pause