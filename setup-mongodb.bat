@echo off
title MongoDB Setup for Partner Up
color 0A

echo.
echo ========================================
echo    MONGODB SETUP FOR PARTNER UP
echo ========================================
echo.

REM Check if MongoDB is installed
where mongod >nul 2>&1
if errorlevel 1 (
    echo ❌ MongoDB not found! 
    echo.
    echo 📥 Please install MongoDB Community Server:
    echo https://www.mongodb.com/try/download/community
    echo.
    echo Or use MongoDB Atlas (cloud):
    echo https://www.mongodb.com/atlas
    echo.
    pause
    exit /b 1
)

echo ✅ MongoDB found!
echo.

REM Create data directory
if not exist "C:\data\db" (
    echo 📁 Creating MongoDB data directory...
    mkdir "C:\data\db" 2>nul
    if errorlevel 1 (
        echo ⚠️  Could not create C:\data\db - trying local directory...
        mkdir "mongodb-data" 2>nul
        echo 📁 Created local mongodb-data directory
    ) else (
        echo ✅ Created C:\data\db directory
    )
)

echo.
echo 🚀 Starting MongoDB...
echo.
echo ⚠️  Keep this window open while using the app
echo ⚠️  Press Ctrl+C to stop MongoDB
echo.

REM Start MongoDB
if exist "C:\data\db" (
    mongod --dbpath "C:\data\db"
) else (
    mongod --dbpath "mongodb-data"
)

pause