@echo off
echo.
echo ========================================
echo    Partner Up Deployment Setup
echo ========================================
echo.

:menu
echo Choose deployment environment:
echo 1. Development (localhost)
echo 2. Staging (staging URLs)
echo 3. Production (live URLs)
echo 4. Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo.
    echo Setting up for DEVELOPMENT environment...
    node deploy-setup.js development
    goto end
)

if "%choice%"=="2" (
    echo.
    echo Setting up for STAGING environment...
    node deploy-setup.js staging
    goto end
)

if "%choice%"=="3" (
    echo.
    echo Setting up for PRODUCTION environment...
    node deploy-setup.js production
    goto end
)

if "%choice%"=="4" (
    echo Exiting...
    goto exit
)

echo Invalid choice. Please try again.
echo.
goto menu

:end
echo.
echo ========================================
echo Setup complete! Next steps:
echo ========================================
echo 1. Review the generated deployment instructions
echo 2. Set up your hosting platforms (Railway, Netlify, etc.)
echo 3. Configure environment variables
echo 4. Import MongoDB sample data using the playground
echo 5. Deploy and test your app!
echo.
echo Files updated:
echo - partner-up-mobile/config.js
echo - partner-up-backend/.env
echo - test-frontend.html
echo - deployment-instructions-[env].md
echo.
pause

:exit