@echo off
echo Starting MongoDB...
start "MongoDB" cmd /k "mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe --dbpath mongodb-data"

echo Waiting 5 seconds for MongoDB...
timeout /t 5 /nobreak > nul

echo Starting Backend Server...
cd partner-up-backend
start "Backend Server" cmd /k "node server.js"

echo Backend starting on http://localhost:8080
pause