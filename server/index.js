// ─────────────────────────────────────────────────────────────────────────────
// server/index.js  — Express + Mongoose entry point
//
// Responsibilities:
//   1. Load .env variables (local dev) or Azure App Settings (production)
//   2. Connect to MongoDB Atlas via Mongoose
//   3. Configure Express middleware (JSON parsing, CORS)
//   4. Mount API routes
//   5. Serve the React production build (so a single Azure Web App hosts both)
//   6. Start the HTTP server
// ─────────────────────────────────────────────────────────────────────────────

'use strict';

// ── 1. Environment variables ──────────────────────────────────────────────────
// dotenv is only needed locally; Azure injects App Settings directly into
// process.env at runtime, so this is a no-op in production.
require('dotenv').config({ path: './config/.env' });

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const path     = require('path');

const usersRouter = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── 2. MongoDB connection ──────────────────────────────────────────────────────
// MONGO_URI comes from:
//   - Local: config/.env
//   - Azure: Configuration → Application Settings → MONGO_URI
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅  MongoDB connected'))
  .catch((err) => {
    console.error('❌  MongoDB connection failed:', err.message);
    process.exit(1);
  });

// ── 3. Middleware ──────────────────────────────────────────────────────────────

// Parse incoming JSON request bodies
app.use(express.json());

// CORS — allow requests from the React dev server during local development.
// On Azure, the React build is served from the same origin, so CORS headers
// aren't strictly needed in production — but keeping them is harmless.
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  })
);

// ── 4. API routes ─────────────────────────────────────────────────────────────
// All user-resource endpoints live under /api/users
app.use('/api/users', usersRouter);

// Health-check endpoint — Azure App Service can ping this to verify the app
// is running. Returns 200 OK with a JSON payload.
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// ── 5. Serve React production build ───────────────────────────────────────────
// After running `npm run build` inside /client, copy or symlink the build/
// output here. The backend then serves index.html for all non-API routes,
// enabling React Router to handle client-side navigation.
//
// Directory layout after build:
//   server/
//     public/          ← contents of client/build/
//       index.html
//       static/
//
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// Catch-all: for any route that isn't /api/*, return React's index.html
// This lets React Router handle /users, /about, etc. on the client side.
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

// ── 6. Start server ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Server listening on port ${PORT}`);
  console.log(`    API  → http://localhost:${PORT}/api/users`);
  console.log(`    App  → http://localhost:${PORT}`);
});
