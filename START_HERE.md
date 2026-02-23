# 🎬 Video Downloader - START HERE

Welcome! This is your complete video downloading solution. Let's get you started in **3 simple steps**.

## What You're Getting

✅ **Download from multiple platforms:**
- YouTube (videos, audio, different resolutions)
- TikTok (with/without watermark)
- Instagram (photos, videos, carousels)
- Adult websites (18+)

✅ **Multiple quality options:**
- 360p, 720p, 1080p, 4K

✅ **Direct downloads to your device**
- Files go straight to Downloads/VideoDownloader/
- No cloud, no middle services
- Completely private

---

## STEP 1: Check Prerequisites (5 min)

### Windows

**A. Install Node.js**
1. Go to https://nodejs.org/
2. Download LTS version
3. Install (follow default options)
4. Restart your computer

**B. Install yt-dlp**
Option 1 - Easiest (use command prompt):
```bash
pip install yt-dlp
```

Option 2 - Direct Download:
- Go to https://github.com/yt-dlp/yt-dlp/releases
- Download `yt-dlp.exe`
- Save it somewhere safe

**Verify Installation:**
```bash
node --version
npm --version
yt-dlp --version
```

All three should show version numbers.

### macOS

```bash
# Install Node.js
brew install node

# Install yt-dlp
brew install yt-dlp

# Verify
node --version
npm --version
yt-dlp --version
```

### Linux (Ubuntu/Debian)

```bash
# Install Node.js and npm
sudo apt-get update
sudo apt-get install nodejs npm

# Install yt-dlp
sudo apt-get install yt-dlp

# Verify
node --version
npm --version
yt-dlp --version
```

---

## STEP 2: Setup Project (2 min)

```bash
# Navigate to the project folder
cd path/to/video-downloader

# Install dependencies
npm install
```

Wait for it to finish. You'll see:
```
added 124 packages in 15s
```

---

## STEP 3: Run the Application (1 min)

You MUST open **TWO terminal/command prompt windows**:

### Terminal 1: Backend Server
```bash
node server.js
```

You should see:
```
🎬 Video Downloader Server
📍 Server running on http://localhost:3001
📁 Downloads directory: /path/to/Downloads/VideoDownloader
✅ Ready to download videos!
```

**KEEP THIS WINDOW OPEN!**

### Terminal 2: Frontend Server
```bash
npm run dev
```

You should see:
```
VITE v7.2.4 ready in 234 ms

➜ Local:   http://localhost:5173/
```

### Open Your Browser
Visit: **http://localhost:5173**

You should see the Video Downloader interface! 🎉

---

## How to Download a Video

1. **Choose a platform** - Click YouTube, TikTok, Instagram, or Adult
2. **Paste URL** - Get a video link and paste it
3. **Click "Fetch Info"** - See video details (optional)
4. **Choose quality** - 360p, 720p, 1080p, or 4K
5. **Click "Download Video"** - Start downloading!
6. **Find your video** - Check your Downloads/VideoDownloader/ folder

That's it! Videos download automatically to your computer.

---

## Sample Video URLs to Test

**YouTube:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

**TikTok:**
```
https://www.tiktok.com/@tiktok/video/1234567890
```

**Instagram:**
```
https://www.instagram.com/p/ABC123XYZ/
```

---

## Troubleshooting

### "yt-dlp not found"
```bash
pip install yt-dlp
# or
brew install yt-dlp
# or
sudo apt-get install yt-dlp
```

### "Backend not responding"
- Make sure Terminal 1 is open with `node server.js` running
- Check for error messages
- Try restarting: Ctrl+C then run again

### "Can't access localhost:5173"
- Make sure Terminal 2 is open with `npm run dev` running
- Wait a few seconds for startup
- Try clearing browser cache

### Download failed
- Check if URL is correct
- Some videos may be protected
- Try updating yt-dlp: `yt-dlp -U`

---

## File Locations

Your downloaded videos automatically save to:

**Windows:**
```
C:\Users\YourUsername\Downloads\VideoDownloader\
```

**macOS:**
```
/Users/YourUsername/Downloads/VideoDownloader/
```

**Linux:**
```
/home/YourUsername/Downloads/VideoDownloader/
```

---

## Important: Keep Both Terminals Open

The application needs **TWO** servers running:
- ✅ Terminal 1: `node server.js` (backend)
- ✅ Terminal 2: `npm run dev` (frontend)

Close either one and the app stops working!

---

## Next Steps

1. ✅ Verify prerequisites are installed
2. ✅ Run `npm install`
3. ✅ Start `node server.js` in Terminal 1
4. ✅ Start `npm run dev` in Terminal 2
5. ✅ Visit http://localhost:5173
6. ✅ Download your first video!

---

## Documentation

For more detailed information, see:
- **QUICKSTART.md** - Quick reference guide
- **README.md** - Full documentation
- **FULL_GUIDE.md** - Complete detailed guide
- **YT-DLP_INSTALLATION.md** - yt-dlp specific help

---

## Tips for Best Results

💡 **For Fast Downloads:**
- Use wired internet (WiFi works too)
- Choose appropriate quality
- Don't run other large downloads

💡 **For Multiple Videos:**
- Keep both terminals open
- Check download progress in sidebar
- Videos queue automatically

💡 **For Long Videos:**
- Large files may take 10-30 minutes
- Don't close the app while downloading
- Disk space depends on quality

---

## What Happens Next?

When you download a video:

1. **Frontend sends request** to backend
2. **Backend calls yt-dlp** to download video
3. **Progress shown in real-time** in the sidebar
4. **File saved automatically** to Downloads folder
5. **Status updates** from "downloading" to "completed"
6. **You can find the file** in your Downloads folder

---

## Common Issues Checklist

- [ ] Node.js installed? `node --version`
- [ ] yt-dlp installed? `yt-dlp --version`
- [ ] npm install ran? Check `node_modules` folder exists
- [ ] Backend running? Terminal 1 shows server message
- [ ] Frontend running? Terminal 2 shows VITE message
- [ ] Browser can access? Visit http://localhost:5173

---

## Questions?

1. **Setup Help** → QUICKSTART.md
2. **Detailed Guide** → FULL_GUIDE.md
3. **yt-dlp Issues** → YT-DLP_INSTALLATION.md
4. **General Info** → README.md

---

## You're Ready! 🚀

Everything is set up. Now:
1. Keep both terminals open
2. Visit http://localhost:5173
3. Download your favorite videos!

**Happy downloading!** 🎬

---

*For issues or updates, check the documentation files above.*
