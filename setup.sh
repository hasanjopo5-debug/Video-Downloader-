#!/bin/bash

# Video Downloader - macOS/Linux Setup Script
# This script sets up everything needed to run the Video Downloader

echo ""
echo "============================================"
echo "    Video Downloader - Setup Script"
echo "============================================"
echo ""

# Check if Node.js is installed
echo "[1/3] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi
echo "Node.js is installed ✓"
node --version

# Check if yt-dlp is installed
echo ""
echo "[2/3] Checking yt-dlp installation..."
if ! command -v yt-dlp &> /dev/null; then
    echo "WARNING: yt-dlp is not installed!"
    echo "Installing yt-dlp..."
    
    # Try different installation methods
    if command -v brew &> /dev/null; then
        echo "Using Homebrew..."
        brew install yt-dlp
    elif command -v apt-get &> /dev/null; then
        echo "Using apt-get..."
        sudo apt-get update
        sudo apt-get install -y yt-dlp
    elif command -v pip3 &> /dev/null; then
        echo "Using pip3..."
        pip3 install yt-dlp
    elif command -v pip &> /dev/null; then
        echo "Using pip..."
        pip install yt-dlp
    else
        echo "ERROR: Could not find a package manager to install yt-dlp"
        echo "Please install manually: https://github.com/yt-dlp/yt-dlp/releases"
        exit 1
    fi
    
    if ! command -v yt-dlp &> /dev/null; then
        echo "ERROR: Failed to install yt-dlp"
        exit 1
    fi
fi
echo "yt-dlp is installed ✓"
yt-dlp --version

# Install npm dependencies
echo ""
echo "[3/3] Installing npm dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install npm dependencies"
    exit 1
fi
echo "Dependencies installed ✓"

echo ""
echo "============================================"
echo "    Setup Complete! ✓"
echo "============================================"
echo ""
echo "To start the Video Downloader:"
echo ""
echo "1. Open two terminal windows"
echo ""
echo "2. In Terminal 1, run:"
echo "   node server.js"
echo ""
echo "3. In Terminal 2, run:"
echo "   npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo ""
