# Video Downloader - Full Stack Application

A modern, feature-rich video downloading application that supports multiple platforms including YouTube, TikTok, Instagram, and adult websites. Download videos directly to your device with multiple quality options.

## Features

✅ **Multi-Platform Support**
- YouTube (videos and audio)
- TikTok (with/without watermark)
- Instagram (videos and photos)
- Adult websites (18+)

✅ **Quality Options**
- Low (360p)
- Medium (720p)
- High (1080p)
- Ultra (4K)

✅ **Format Selection**
- MP4 (video + audio)
- MP3 (audio only)
- WebM
- MKV

✅ **Real-Time Features**
- Video info fetching (title, duration, uploader)
- Live download progress tracking
- Download history
- Direct file downloads to your Downloads folder

## Setup Instructions

### Prerequisites

1. **Node.js** (v16 or higher)
   - Download from https://nodejs.org/

2. **yt-dlp** (Required for actual video downloads)
   
   **On Windows:**
   ```bash
   # Using pip
   pip install yt-dlp
   
   # Or using winget
   winget install yt-dlp
   
   # Or download executable from: https://github.com/yt-dlp/yt-dlp/releases
   ```
   
   **On macOS:**
   ```bash
   brew install yt-dlp
   ```
   
   **On Linux:**
   ```bash
   sudo apt-get install yt-dlp
   # or
   pip install yt-dlp
   ```

### Installation

1. Clone or extract the project
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

You need to run **two** processes:

#### Terminal 1: Start the Backend Server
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

#### Terminal 2: Start the Frontend Development Server
```bash
npm run dev
```

Then open your browser to: `http://localhost:5173`

### Building for Production

To build the application:
```bash
npm run build
```

This creates an optimized version in the `dist/` folder.

## How to Use

1. **Select Platform**: Choose from YouTube, TikTok, Instagram, or Adult websites
2. **Enter URL**: Paste the video URL
3. **Fetch Info** (Optional): Click "Fetch Info" to see video details
4. **Choose Quality**: Select desired video quality
5. **Download**: Click "Download Video" button
6. **Monitor Progress**: Track download in the history panel
7. **Auto Save**: Videos are automatically saved to:
   - **Windows**: `C:\Users\YourUsername\Downloads\VideoDownloader\`
   - **macOS**: `/Users/YourUsername/Downloads/VideoDownloader/`
   - **Linux**: `/home/YourUsername/Downloads/VideoDownloader/`

## Troubleshooting

### "Backend server is not running"
- Make sure you ran `node server.js` in a separate terminal
- Check that port 3001 is not in use

### "yt-dlp is not installed"
- Install yt-dlp using one of the methods above
- Verify installation: `yt-dlp --version`

### "Download failed"
- Check if the URL is valid
- Some videos may be protected or region-locked
- Try a different video
- Make sure yt-dlp is up to date: `yt-dlp -U`

### Videos not downloading
- Ensure both servers are running
- Check browser console for error messages
- Try refreshing the page
- Check your internet connection

## Architecture

```
Frontend (React + Vite + Tailwind CSS)
         ↓
   http://localhost:5173
         ↓
Backend (Node.js + Express + yt-dlp)
         ↓
   http://localhost:3001
         ↓
System Downloads Folder
```

## API Endpoints

### POST `/api/fetch-info`
Fetches video metadata

**Request:**
```json
{ "url": "https://youtube.com/watch?v=..." }
```

**Response:**
```json
{
  "title": "Video Title",
  "duration": "3:45",
  "uploadDate": "2024-01-15",
  "uploader": "Channel Name",
  "thumbnail": "https://...",
  "platform": "youtube"
}
```

### POST `/api/download`
Downloads video with streaming progress

**Request:**
```json
{
  "url": "https://...",
  "quality": "high",
  "format": "mp4"
}
```

**Response:** Server-Sent Events with progress updates

### GET `/api/downloads`
Lists all downloaded files

### GET `/api/download-file/:fileName`
Direct file download

### DELETE `/api/downloads/:fileName`
Delete a downloaded file

## File Structure

```
.
├── src/
│   ├── App.tsx              # Main React component
│   ├── components/          # UI components
│   │   ├── PlatformSelector.tsx
│   │   ├── URLInput.tsx
│   │   ├── QualitySelector.tsx
│   │   ├── DownloadHistory.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorAlert.tsx
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   ├── utils/
│   │   └── cn.ts            # Utility functions
│   └── index.css            # Global styles
├── server.js                # Express backend server
├── index.html               # HTML entry point
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS config
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
└── README.md               # This file
```

## Technologies Used

- **Frontend:**
  - React 19
  - Vite
  - TypeScript
  - Tailwind CSS
  - Modern CSS (Glassmorphism, Gradients, Animations)

- **Backend:**
  - Node.js
  - Express.js
  - yt-dlp (video downloading)

## Performance

- Download speeds depend on your internet connection
- Large videos may take time to download
- Progress is shown in real-time
- No intermediary servers - direct downloads

## Security & Privacy

- ✅ No data collection
- ✅ No ads or tracking
- ✅ No intermediary services
- ✅ Direct downloads to your device
- ✅ All processing happens locally

## Limitations

- Requires yt-dlp to be installed
- Some videos may be region-locked or protected
- Download speed depends on source server
- Very large videos may require significant disk space

## Legal Notice

This tool is for downloading content that you have the legal right to download. Respect copyright laws and terms of service of video platforms. The author is not responsible for misuse of this application.

## License

MIT License - Feel free to modify and distribute

## Support

For issues or questions:
1. Check the troubleshooting section
2. Verify yt-dlp is installed and updated
3. Ensure both servers are running
4. Check your internet connection

## Contributing

Feel free to fork, modify, and improve this project!

---

**Made with ❤️ for easy video downloading**
