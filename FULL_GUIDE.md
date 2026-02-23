# Video Downloader - Complete Setup & Usage Guide

A full-featured video downloading application with real direct downloads to your device. Download from YouTube, TikTok, Instagram, and 18+ adult websites with multiple quality options.

## Table of Contents
1. [Quick Start](#quick-start)
2. [System Requirements](#system-requirements)
3. [Detailed Setup](#detailed-setup)
4. [Running the Application](#running-the-application)
5. [Usage Guide](#usage-guide)
6. [Troubleshooting](#troubleshooting)
7. [Advanced Configuration](#advanced-configuration)
8. [Architecture](#architecture)

---

## Quick Start

**For impatient users (2 minutes):**

### Windows
1. Double-click `SETUP.bat`
2. Open two command prompts
3. Terminal 1: `node server.js`
4. Terminal 2: `npm run dev`
5. Visit `http://localhost:5173`

### macOS/Linux
1. Run: `bash setup.sh`
2. Open two terminals
3. Terminal 1: `node server.js`
4. Terminal 2: `npm run dev`
5. Visit `http://localhost:5173`

---

## System Requirements

### Minimum Requirements
- **OS**: Windows 10, macOS 10.13+, or Ubuntu 18.04+
- **RAM**: 4GB
- **Disk**: 500MB free space
- **Internet**: Required for downloading

### Required Software
- **Node.js**: v16.0.0 or higher
  - Download: https://nodejs.org/
- **yt-dlp**: Latest version
  - GitHub: https://github.com/yt-dlp/yt-dlp
- **Python**: 3.8+ (only if using pip for yt-dlp)

### Optional Software
- **FFmpeg**: For better video format support
  - Improves compatibility with certain video sources
  - Enables audio extraction features

---

## Detailed Setup

### Step 1: Install Node.js

**Windows:**
1. Download installer from https://nodejs.org/
2. Run the installer
3. Follow the installation wizard
4. Restart your computer
5. Open Command Prompt and verify:
   ```bash
   node --version
   npm --version
   ```

**macOS:**
```bash
# Using Homebrew
brew install node

# Or download from https://nodejs.org/
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install nodejs npm

# Fedora
sudo dnf install nodejs npm

# Arch
sudo pacman -S nodejs npm
```

### Step 2: Install yt-dlp

**Windows (Recommended: pip):**
```bash
pip install yt-dlp
```

Verify:
```bash
yt-dlp --version
```

**macOS:**
```bash
brew install yt-dlp
```

**Linux:**
```bash
sudo apt-get install yt-dlp
# or
pip install yt-dlp
```

### Step 3: Setup Project

```bash
# Navigate to project directory
cd video-downloader

# Install dependencies
npm install
```

You should see output like:
```
added 124 packages, audited 125 packages in 15s
```

---

## Running the Application

### Critical: Two Servers Required

The application needs **BOTH** servers running simultaneously:

```
Frontend Server (React + Vite)
         ↓
    Port 5173
         ↓
Your Browser (http://localhost:5173)
         ↓
Backend Server (Node.js + Express)
         ↓
    Port 3001
         ↓
yt-dlp → Video Download → Downloads Folder
```

### Terminal 1: Backend Server

```bash
node server.js
```

**Expected Output:**
```
🎬 Video Downloader Server
📍 Server running on http://localhost:3001
📁 Downloads directory: /path/to/Downloads/VideoDownloader
✅ Ready to download videos!
```

**Keep this terminal open!**

### Terminal 2: Frontend Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v7.2.4 ready in 234 ms

➜ Local:   http://localhost:5173/
```

### Browser

Visit: **http://localhost:5173**

You should see the Video Downloader interface with:
- Platform selector
- URL input field
- Quality selector
- Download history panel

---

## Usage Guide

### Basic Download Process

1. **Select Platform**
   - Click YouTube, TikTok, Instagram, or Adult Sites
   - Buttons highlight when selected

2. **Enter Video URL**
   - Copy a video link from the platform
   - Paste into the URL input field
   
   **Example URLs:**
   - YouTube: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - TikTok: `https://www.tiktok.com/@username/video/1234567890`
   - Instagram: `https://www.instagram.com/p/ABC123XYZ/`

3. **Fetch Video Info** (Optional)
   - Click "Fetch Info" button
   - See title, duration, uploader, upload date
   - Verify it's the correct video

4. **Choose Quality**
   - Low: 360p (smallest file, ~50-100MB for 10min video)
   - Medium: 720p (balanced, ~200-400MB)
   - High: 1080p (best quality, ~500MB-1GB)
   - Ultra: 4K (maximum quality, 1-2GB+)

5. **Choose Format** (Depends on Platform)
   - **YouTube**: MP4, MP3, WebM
   - **TikTok**: MP4 with/without watermark, MP3
   - **Instagram**: MP4, JPG, JPEG
   - **Adult**: MP4, Multiple qualities with audio

6. **Start Download**
   - Click "Download Video" button
   - See real-time progress in history panel
   - Status changes: downloading → completed

7. **Find Your Video**
   - Automatically saved to:
     - Windows: `C:\Users\YourUsername\Downloads\VideoDownloader\`
     - macOS: `/Users/YourUsername/Downloads/VideoDownloader/`
     - Linux: `/home/YourUsername/Downloads/VideoDownloader/`

### Download History

The right panel shows:
- **Video name** - The downloaded file name
- **Platform** - Which site it came from
- **Quality** - Resolution downloaded
- **Timestamp** - When it was downloaded
- **Progress bar** - Real-time download progress
- **Status badge** - completed/downloading/failed

---

## Troubleshooting

### Problem: "Cannot find yt-dlp"

**Solution:**
```bash
# Check if installed
yt-dlp --version

# If not found, install
pip install yt-dlp

# Or on macOS
brew install yt-dlp

# Or on Linux
sudo apt-get install yt-dlp

# Verify again
yt-dlp --version
```

### Problem: "Backend server is not running"

**Solution:**
1. Make sure you ran `node server.js` in a separate terminal
2. Check terminal is still open and no errors
3. Verify port 3001 is not in use:
   - Windows: `netstat -ano | findstr :3001`
   - macOS/Linux: `lsof -i :3001`

### Problem: "Frontend won't load (localhost:5173)"

**Solution:**
1. Ensure `npm run dev` is running
2. Check terminal for errors
3. Try different port: Edit vite.config.ts
4. Clear browser cache (Ctrl+Shift+Delete)

### Problem: "Download failed - Invalid URL"

**Solution:**
1. Verify the URL is correct
2. Copy directly from browser address bar
3. Make sure URL includes `https://`
4. Some videos may be region-locked or private
5. Try a different video to test

### Problem: "Download stuck or very slow"

**Solution:**
1. Check your internet connection speed
2. Try lower quality setting
3. Close other downloads
4. Check if source server is overloaded
5. Update yt-dlp: `yt-dlp -U`

### Problem: "Only audio downloads, no video"

**Solution:**
1. Video may be age-restricted or protected
2. Try different quality setting
3. Update yt-dlp: `yt-dlp -U`
4. Install FFmpeg for better format support

### Problem: "Port 5173 already in use"

**Solution:**
```bash
# Find what's using port 5173
# Windows
netstat -ano | findstr :5173

# macOS/Linux
lsof -i :5173

# Kill the process or use different port
# In vite.config.ts, change:
server: {
  port: 5174  // Use different port
}
```

### Problem: "Downloads folder not found"

**Solution:**
```bash
# Windows - manually create
mkdir C:\Users\YourUsername\Downloads\VideoDownloader

# macOS/Linux - manually create
mkdir ~/Downloads/VideoDownloader

# Give permissions
chmod 755 ~/Downloads/VideoDownloader
```

---

## Advanced Configuration

### Custom Downloads Directory

Edit `server.js` line 17:
```javascript
// Change this:
const downloadsDir = path.join(os.homedir(), 'Downloads', 'VideoDownloader');

// To this:
const downloadsDir = '/path/to/your/folder'; // Absolute path
```

### Change Server Port

Edit `server.js` line 56:
```javascript
// Change port from 3001 to your preferred port
const PORT = process.env.PORT || 3000; // Use 3000 instead
```

Then update `src/App.tsx`:
```typescript
const API_BASE = 'http://localhost:3000/api'; // Match the port
```

### Change Frontend Port

Edit `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    port: 5174 // Use 5174 instead of 5173
  }
});
```

### Increase Download Quality Limits

Edit `server.js` line 105:
```javascript
// Change quality map
const qualityMap = {
  low: '480',        // Increase from 360
  medium: '1080',    // Increase from 720
  high: '1440',      // Increase from 1080
  ultra: '2160+'     // 4K
};
```

### Install FFmpeg for Better Compatibility

**Windows:**
```bash
choco install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

**Linux:**
```bash
sudo apt-get install ffmpeg
```

---

## Architecture

### Folder Structure
```
video-downloader/
├── src/                          # Frontend React code
│   ├── App.tsx                  # Main application component
│   ├── components/              # React components
│   │   ├── PlatformSelector.tsx
│   │   ├── URLInput.tsx
│   │   ├── QualitySelector.tsx
│   │   ├── DownloadHistory.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorAlert.tsx
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── utils/
│   │   └── cn.ts                # Utility functions
│   ├── index.css                # Global styles
│   └── main.tsx                 # React entry point
├── dist/                         # Built frontend (after npm run build)
├── server.js                     # Express backend server
├── vite.config.ts               # Vite configuration
├── tailwind.config.ts           # Tailwind CSS config
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies
├── index.html                   # HTML entry point
├── README.md                    # Main documentation
├── QUICKSTART.md                # Quick start guide
├── YT-DLP_INSTALLATION.md       # yt-dlp setup guide
├── SETUP.bat                    # Windows setup script
├── setup.sh                     # macOS/Linux setup script
└── FULL_GUIDE.md               # This file
```

### Technology Stack

**Frontend:**
- React 19 - UI framework
- Vite 7 - Build tool
- TypeScript - Type safety
- Tailwind CSS - Styling
- Modern CSS features (Glassmorphism, animations)

**Backend:**
- Node.js - Runtime
- Express 5 - Web framework
- yt-dlp - Video downloading
- CORS - Cross-origin support

### Data Flow

```
User Input (URL, quality, format)
    ↓
Frontend (React) validates input
    ↓
Sends to Backend (http://localhost:3001/api/*)
    ↓
Backend routes to appropriate handler
    ↓
Handler calls yt-dlp via spawn()
    ↓
yt-dlp downloads video from source
    ↓
Progress updates via Server-Sent Events
    ↓
File saved to Downloads/VideoDownloader/
    ↓
Frontend updates UI with completion status
```

### API Endpoints

**POST /api/fetch-info**
- Gets video metadata (title, duration, etc.)
- Request: `{ url: "..." }`
- Response: Video info object

**POST /api/download**
- Starts download with progress stream
- Request: `{ url: "...", quality: "...", format: "..." }`
- Response: Server-Sent Events with progress

**GET /api/downloads**
- Lists all downloaded files
- Response: Array of file objects

**GET /api/download-file/:fileName**
- Direct file download
- Used for manual downloads if needed

**DELETE /api/downloads/:fileName**
- Deletes a downloaded file

**GET /api/health**
- Server health check
- Response: `{ status: "ok", downloadDir: "..." }`

---

## Performance & Limitations

### Factors Affecting Download Speed
- Internet connection speed
- Source server speed/location
- Video quality (higher = larger = slower)
- System resources (RAM, CPU)

### Download Size Examples (10-minute video)
- 360p: ~50-100MB
- 720p: ~200-400MB
- 1080p: ~500MB-1GB
- 4K: 1-2GB

### Limitations
- Requires yt-dlp installation
- Some videos are region-locked
- Some platforms require authentication
- Age-restricted content may have access limits
- Very large videos need significant disk space

---

## Security & Privacy

✅ **No Data Collection**
- No user data sent anywhere except source servers
- No analytics or tracking

✅ **Local Processing**
- All downloads happen locally
- No intermediate servers

✅ **Open Source Approach**
- Code is visible and auditable
- Uses standard open-source tools

✅ **Direct Downloads**
- Direct from source to your device
- No proxies or relays

---

## Common Questions

**Q: Is this legal?**
A: Downloading is legal for content you have rights to. Respect copyright and platform terms of service.

**Q: Do I need internet while downloading?**
A: Yes, for the initial download. After completion, files are stored locally.

**Q: Can I download live streams?**
A: yt-dlp supports some live streams. Check the source platform's restrictions.

**Q: What about copyrighted videos?**
A: This tool doesn't discriminate content. You're responsible for legal compliance.

**Q: Can I change the default Downloads folder?**
A: Yes, edit the `downloadsDir` path in `server.js`.

**Q: Why do I need two terminals open?**
A: One runs the frontend UI, one runs the backend download engine. Both are essential.

**Q: Can I deploy this online?**
A: Yes, but ensure compliance with video platform terms. Running locally is recommended.

---

## Support & Updates

### Check for Updates
```bash
# yt-dlp
yt-dlp -U

# Node.js - Check manually on nodejs.org
node --version

# Project - Check GitHub for updates
```

### Getting Help
1. Check the troubleshooting section
2. Read README.md for detailed info
3. Check terminal for error messages
4. Verify yt-dlp is working: `yt-dlp --version`
5. Try with a different video

---

## Building for Production

To create an optimized build:

```bash
npm run build
```

Output in `dist/` folder can be:
- Served by a web server
- Deployed to hosting platforms
- Shared with others

The built application is self-contained in a single HTML file.

---

## License & Credits

**MIT License** - Free to use and modify

**Built with:**
- React & Vite community
- yt-dlp team
- Tailwind CSS team

---

**Enjoy downloading videos safely and legally!** 🎬

Last Updated: 2024
