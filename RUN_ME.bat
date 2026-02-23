@echo off
echo Starting Video Downloader Setup...
echo.

REM Check for Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed! 
    echo Please install it from https://nodejs.org/ first.
    pause
    exit /b
)

echo Installing dependencies...
call npm install

echo.
echo Starting Servers (Frontend + Backend)...
echo.
echo ======================================================
echo KEEP THIS WINDOW OPEN WHILE USING THE APP!
echo Once you see "VITE ready", go to: http://localhost:5173
echo ======================================================
echo.

npm start
pause
