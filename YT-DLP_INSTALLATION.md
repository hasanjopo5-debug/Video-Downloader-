# yt-dlp Installation Guide

yt-dlp is essential for the Video Downloader to work. Follow the instructions for your operating system.

## Windows

### Method 1: Using pip (Recommended)
```bash
pip install yt-dlp
```

### Method 2: Using winget
```bash
winget install yt-dlp
```

### Method 3: Direct Download
1. Visit: https://github.com/yt-dlp/yt-dlp/releases
2. Download `yt-dlp.exe` or `yt-dlp_x86_64.exe`
3. Place it in your system PATH or project root
4. Run from command prompt or add to PATH environment variable

### Verify Installation
```bash
yt-dlp --version
```

Should show version number like: `2024.01.15`

## macOS

### Method 1: Using Homebrew (Recommended)
```bash
brew install yt-dlp
```

### Method 2: Using pip
```bash
pip3 install yt-dlp
```

### Verify Installation
```bash
yt-dlp --version
```

## Linux

### Debian/Ubuntu
```bash
sudo apt-get update
sudo apt-get install yt-dlp
```

### Fedora/RHEL
```bash
sudo dnf install yt-dlp
```

### Arch Linux
```bash
sudo pacman -S yt-dlp
```

### Using pip (Universal)
```bash
pip install yt-dlp
# or
pip3 install yt-dlp
```

### Verify Installation
```bash
yt-dlp --version
```

## Updating yt-dlp

Keep yt-dlp updated for best compatibility:

```bash
# If installed via pip
pip install --upgrade yt-dlp

# If installed via homebrew
brew upgrade yt-dlp

# If installed via package manager
# Use your system's update command
```

Or using the built-in update command:
```bash
yt-dlp -U
```

## Troubleshooting

### Command not found
- **Windows**: Add Python to PATH or use full path to yt-dlp
- **Mac/Linux**: Try `yt-dlp --version` or check pip installation

### Permission denied (Mac/Linux)
```bash
sudo pip3 install yt-dlp
```

### Different Python versions
If you have multiple Python versions:
```bash
python3 -m pip install yt-dlp
python3 -m yt_dlp --version
```

### Module not found
Reinstall:
```bash
pip uninstall yt-dlp
pip install yt-dlp
```

## Verify it Works with Video Downloader

1. Start the backend server:
   ```bash
   node server.js
   ```

2. You should see:
   ```
   ✅ Ready to download videos!
   ```

3. If you get an error about yt-dlp not being found:
   - yt-dlp is not installed
   - Not added to system PATH
   - Node.js can't find it

## Advanced: Manual Setup

If automatic installation doesn't work:

1. Download yt-dlp executable
2. Place in your project root
3. Update server.js line 87-91:
   ```javascript
   const ytdlpPath = path.join(__dirname, 'yt-dlp'); // Windows: 'yt-dlp.exe'
   const process = spawn(ytdlpPath, [
     '--dump-json',
     '--no-warnings',
     url
   ]);
   ```

## System Requirements

- **Python 3.8+** (for pip installation)
- **FFmpeg** (optional, for better format support)
  - Windows: `choco install ffmpeg`
  - Mac: `brew install ffmpeg`
  - Linux: `sudo apt-get install ffmpeg`

## Performance Tips

1. **Update regularly**: `yt-dlp -U`
2. **Use latest Python**: Better performance
3. **Install FFmpeg**: Supports more formats
4. **Good internet**: Required for streaming

## Supported Sites

yt-dlp supports 1000+ websites including:
- YouTube
- TikTok
- Instagram
- Twitch
- Facebook
- Twitter/X
- Reddit
- And many adult sites

For complete list: https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md

---

Once yt-dlp is installed and verified, your Video Downloader will be fully functional!
