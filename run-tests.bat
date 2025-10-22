@echo off
echo Running Part Upp Test Suite...
echo.

where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python from https://python.org or Microsoft Store.
    echo Make sure to add Python to PATH during installation.
    goto :end
)

python -m pytest tests/ -v --tb=short

:end
echo.
echo Test run complete.
pause