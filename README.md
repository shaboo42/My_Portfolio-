# Shabnam Islam — Portfolio

A full-stack personal portfolio website built with React.js (frontend) and Node.js/Express (backend).

## Project Structure

```
Shabnam/
├── client/          # React frontend
├── server/          # Node/Express backend
└── package.json     # Root scripts (concurrently)
```

## Quick Start

### 1. Install all dependencies
```bash
npm install          # installs concurrently at root
npm run install:all  # installs client + server deps
```

### 2. Run in development mode (both servers)
```bash
npm run dev
```

- React app → http://localhost:3000
- Express API → http://localhost:5000

## Profile Picture
Place your photo at `client/public/profile-placeholder.png` to display it in the Hero section.

## Contact Form
The form POSTs to `POST /api/contact`. To send real emails, configure **nodemailer** in `server/server.js` with your SMTP credentials.

## Build for Production
```bash
cd client && npm run build
```
Serve the `client/build` folder via Express or any static host (Vercel, Netlify, etc.).
