@echo off
echo ========================================
echo  BioTwin Backend - Starting...
echo ========================================
echo.

cd backend

echo Checking if Maven is installed...
where mvn >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven from https://maven.apache.org/download.cgi
    pause
    exit /b 1
)
echo Maven found!

echo.
echo Starting Spring Boot application...
echo Backend will be available at: http://localhost:8080
echo WebSocket will be available at: ws://localhost:8080/ws/live
echo.
echo Press Ctrl+C to stop the backend
echo.

mvn spring-boot:run

pause
