# Self(VI) — Distraction-Free Class 6 Learning Platform

A responsive, distraction-free web application built for Class 6 students to watch structured YouTube course playlists without ads, recommendations, or clutter.

🔗 **Live Demo:** (https://self-vi.vercel.app)

## ✨ Key Features
- **Distraction-Free Player:** Uses privacy-enhanced embeds (`youtube-nocookie.com`) with related videos disabled.
- **Full Chapter Queue:** Dynamically fetches all playlist chapters and thumbnails via a secure serverless backend.
- **Progress Tracking:** Saves watched lessons and the last opened subject locally in the browser (`localStorage`).
- **Secure API Architecture:** Protects the YouTube Data API v3 key using Vercel Serverless Functions (`/api/playlist.js`) and Environment Variables.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3 (Responsive Flexbox/Grid), Vanilla JavaScript
- **Backend / Hosting:** Vercel Serverless Functions, YouTube Data API v3
