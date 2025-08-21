# Video Streaming Project

This project provides a video streaming platform using Node.js and React (Vite frontend).

## Features
- Video upload and conversion to HLS (HTTP Live Streaming)
- Video playback in the browser
- Organized storage for uploaded and converted videos

## Requirements
- Node.js
- FFmpeg (must be installed and added to PATH)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the backend server:
   ```bash
   node index.js
   ```
3. (Frontend) Navigate to `frontend` and run:
   ```bash
   npm install
   npm run dev
   ```

## Notes
- Make sure FFmpeg is installed and available in your system PATH.
- Uploaded videos are stored in the `uploads/` folder.
- Converted HLS files are stored in `uploads/courses/`.
