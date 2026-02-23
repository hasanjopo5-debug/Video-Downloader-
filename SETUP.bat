@echo off
REM Video Downloader - Windows Setup Script
REM This script sets up everything needed to run the Video Downloader

echo.
echo ============================================
echo    Video Downloader - Setup Script
echo ============================================
echo.

REM Check if Node.js is installed
echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js is installed ✓

REM Check if yt-dlp is installed
echo.
echo [2/3] Checking yt-dlp installation...
yt-dlp --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: yt-dlp is not installed!
    echo Installing yt-dlp via pip...
    pip install yt-dlp
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install yt-dlp
        echo Please install manually: https://github.com/yt-dlp/yt-dlp/releases
        pause
        exit /b 1
    )
)
echo yt-dlp is installed ✓

REM Install npm dependencies
echo.
echo [3/3] Installing npm dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install npm dependencies
    pause
    exit /b 1
)
echo Dependencies installed ✓

echo.
echo ============================================
echo    Setup Complete! ✓
echo ============================================
echo.
echo To start the Video Downloader:
echo.
echo 1. Open two command prompt windows
echo.
echo 2. In Terminal 1, run:
echo    node server.js
echo.
echo 3. In Terminal 2, run:
echo    npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
pause
