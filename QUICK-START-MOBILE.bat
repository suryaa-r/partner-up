@echo off
echo 🚀 Starting Partner Up for Mobile Testing...
echo.

REM Get computer IP address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set COMPUTER_IP=%%b
        goto :found_ip
    )
)
:found_ip

echo 📱 Your Computer IP: %COMPUTER_IP%
echo.

REM Start MongoDB
echo 🗄️ Starting MongoDB...
start "MongoDB" /min "mongodb\mongodb-win32-x86_64-windows-7.0.5\bin\mongod.exe" --dbpath "mongodb-data"
timeout /t 3 /nobreak >nul

REM Start Backend
echo 🔧 Starting Backend Server...
cd partner-up-backend
start "Backend" cmd /k "npm run dev"
cd ..
timeout /t 5 /nobreak >nul

REM Start Frontend Server
echo 🌐 Starting Frontend Server...
start "Frontend" cmd /k "python -m http.server 3000"

echo.
echo ✅ All servers started!
echo.
echo 📱 Mobile Access:
echo    Open mobile browser and go to:
echo    http://%COMPUTER_IP%:3000/test-frontend.html
echo.
echo 💻 Desktop Access:
echo    http://localhost:3000/test-frontend.html
echo.
echo 🔧 Backend API:
echo    http://%COMPUTER_IP%:8080/api/health
echo.
echo Press any key to exit...
pause >nul