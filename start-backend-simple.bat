@echo off
echo Starting Partner Up Backend...
echo.

cd "partner-up-backend"

echo Checking if node_modules exists...
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

echo Starting server on port 8080...
echo.
echo Backend will be available at: http://localhost:8080
echo Health check: http://localhost:8080/api/health
echo API docs: http://localhost:8080/api-docs
echo.

node simple-server.js

pause