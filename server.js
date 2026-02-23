import express from 'express';
import cors from 'cors';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { fileURLToPath } from 'url';
import youtubedl from 'yt-dlp-exec';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create downloads directory
const downloadsDir = path.join(os.homedir(), 'Downloads', 'VideoDownloader');
if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true });
}

// Validate URL
function isValidURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Detect platform from URL
function detectPlatform(url) {
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  if (url.includes('tiktok.com')) return 'tiktok';
  if (url.includes('instagram.com')) return 'instagram';
  if (url.includes('pornhub.com') || url.includes('xvideos.com') || url.includes('redtube.com')) return 'adult';
  return 'other';
}

// Fetch video information
app.post('/api/fetch-info', async (req, res) => {
  const { url } = req.body;

  if (!isValidURL(url)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    const info = await youtubedl(url, {
      dumpJson: true,
      noWarnings: true,
      noCallHome: true,
      noCheckCertificate: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true,
    });

    res.json({
      title: info.title,
      duration: info.duration ? Math.floor(info.duration / 60) + ':' + String(Math.floor(info.duration % 60)).padStart(2, '0') : 'N/A',
      uploadDate: info.upload_date ? `${info.upload_date.slice(0, 4)}-${info.upload_date.slice(4, 6)}-${info.upload_date.slice(6, 8)}` : 'N/A',
      uploader: info.uploader || info.uploader_id || 'Unknown',
      thumbnail: info.thumbnail,
      platform: detectPlatform(url),
      url: info.webpage_url
    });
  } catch (error) {
    console.error('Error fetching info:', error);
    res.status(500).json({ error: 'Failed to fetch video information. Make sure yt-dlp is installed: pip install yt-dlp' });
  }
});

// Download video
app.post('/api/download', async (req, res) => {
  const { url, quality, format } = req.body;

  if (!isValidURL(url)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const qualityMap = {
    low: '360',
    medium: '720',
    high: '1080',
    ultra: '1440+'
  };

  try {
    const qualityArg = qualityMap[quality] || '720';
    const outputTemplate = path.join(downloadsDir, '%(title)s.%(ext)s');
    
    // Determine format string
    let formatOption = `bestvideo[height<=${qualityArg}]+bestaudio/best`;
    if (format === 'mp3') {
      formatOption = 'bestaudio/best';
    }

    const ytdlpArgs = [
      '-f', formatOption,
      '-o', outputTemplate,
      '--no-warnings',
      '--progress',
      '--newline',
      '--no-check-certificate',
    ];

    if (format === 'mp3') {
      ytdlpArgs.push('--extract-audio', '--audio-format', 'mp3', '--audio-quality', '0');
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const ytdlp = spawn('yt-dlp', [...ytdlpArgs, url]);

    let lastProgress = 0;

    ytdlp.stdout.on('data', (data) => {
      const output = data.toString();
      // Match progress percentage
      const progressMatch = output.match(/(\d+\.\d+)%/);
      if (progressMatch) {
        const progress = parseFloat(progressMatch[1]);
        if (progress > lastProgress) {
          lastProgress = progress;
          res.write(`data: ${JSON.stringify({ type: 'progress', progress })}\n\n`);
        }
      }
    });

    ytdlp.stderr.on('data', (data) => {
      console.error(`yt-dlp stderr: ${data}`);
    });

    ytdlp.on('close', (code) => {
      if (code === 0) {
        // Success
        // Find the latest file in the downloads directory
        const files = fs.readdirSync(downloadsDir);
        const latestFile = files
          .map(f => ({ name: f, time: fs.statSync(path.join(downloadsDir, f)).mtime.getTime() }))
          .sort((a, b) => b.time - a.time)[0];

        res.write(`data: ${JSON.stringify({ type: 'completed', fileName: latestFile ? latestFile.name : 'video.mp4' })}\n\n`);
      } else {
        res.write(`data: ${JSON.stringify({ type: 'error', error: 'Download process failed' })}\n\n`);
      }
      res.end();
    });

    ytdlp.on('error', (err) => {
      res.write(`data: ${JSON.stringify({ type: 'error', error: err.message })}\n\n`);
      res.end();
    });

  } catch (error) {
    console.error('Error starting download:', error);
    res.status(500).json({ error: error.message });
  }
});

// Download file endpoint (for browser download)
app.get('/api/download-file/:fileName', (req, res) => {
  const fileName = req.params.fileName;
  const filePath = path.join(downloadsDir, fileName);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('File not found');
  }

  res.download(filePath);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
