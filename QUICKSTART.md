# Quick Start Guide

Get your Video Downloader running in 5 minutes!

## 1. Install Required Software (5 min)

### Install Node.js
- Download from https://nodejs.org/ (LTS version recommended)
- Install and restart your computer

### Install yt-dlp

**Windows:**
```bash
pip install yt-dlp
```
Or download from: https://github.com/yt-dlp/yt-dlp/releases

**Mac:**
```bash
brew install yt-dlp
```

**Linux:**
```bash
sudo apt-get install yt-dlp
```

**Verify installation:**
```bash
yt-dlp --version
```

## 2. Setup Project (2 min)

```bash
# Extract/navigate to project folder
cd video-downloader

# Install dependencies
npm install
```

## 3. Start the Application (1 min)

**Open two terminal/command prompt windows:**

### Terminal 1 - Backend Server:
```bash
node server.js
```

Expected output:
```
🎬 Video Downloader Server
📍 Server running on http://localhost:3001
📁 Downloads directory: /path/to/Downloads/VideoDownloader
✅ Ready to download videos!
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

Expected output:
```
VITE v7.2.4 ready in 234 ms

➜ Local: http://localhost:5173/
```

## 4. Open in Browser

Visit: **http://localhost:5173**

You should see the Video Downloader interface!

## 5. Download Your First Video

1. **Select Platform**: Choose YouTube, TikTok, Instagram, or Adult websites
2. **Paste URL**: Enter a video URL
3. **Click "Fetch Info"**: See video details
4. **Choose Quality**: Select 360p, 720p, 1080p, or 4K
5. **Click "Download Video"**: Start downloading!

Videos save to: `Your Downloads/VideoDownloader/` folder

## Troubleshooting

### Issue: "Backend not running"
- Check that you ran `node server.js`
- Make sure port 3001 is not in use
- Look for error messages in terminal

### Issue: "yt-dlp not found"
```bash
# Check if installed
yt-dlp --version

# If not, install:
pip install yt-dlp
```

### Issue: "Download failed"
- Verify the URL is correct
- Check your internet connection
- Some videos may be protected
- Try updating yt-dlp: `yt-dlp -U`

### Issue: Frontend won't load
- Make sure `npm run dev` is running
- Check http://localhost:5173 in browser
- Verify no other app uses port 5173

## Keep Running

Both terminals must stay open while downloading:
- Terminal 1: Backend server (`node server.js`)
- Terminal 2: Frontend server (`npm run dev`)

## Next Steps

- Download your favorite videos
- Check the Downloads/VideoDownloader folder
- Try different quality settings
- Explore different platforms

## Common Video URLs

**YouTube:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

**TikTok:**
```
https://www.tiktok.com/@username/video/1234567890
```

**Instagram:**
```
https://www.instagram.com/p/ABC123XYZ/
```

## Stop the Application

1. Click Ctrl+C in both terminal windows
2. Both servers will shut down gracefully

---

**Enjoy downloading videos!** 🎬

For detailed setup: See README.md
For yt-dlp issues: See YT-DLP_INSTALLATION.md
