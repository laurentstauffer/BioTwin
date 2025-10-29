@echo off
echo ========================================
echo  BioTwin Frontend - Starting...
echo ========================================
echo.

cd frontend

echo Checking if Node.js is installed...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found!

echo.
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Starting Angular development server...
echo Frontend will be available at: http://localhost:4200
echo.
echo IMPORTANT: Make sure the backend is running on http://localhost:8080
echo.
echo Press Ctrl+C to stop the frontend
echo.

call npm start

pause
