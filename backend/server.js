// This file initializes and starts the Dastak backend Express application.
// It uses express, cors, and route handlers from routes/health.js and routes/content.js.
// It is the main entry point executed by "npm start" and imported by tests.

import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import healthRoute from './routes/health.js';
import contentRoute from './routes/content.js';

// Express is a minimal web server framework for Node.js.
// It listens for incoming HTTP requests and sends back responses.
const app = express();

// Enable Cross-Origin Resource Sharing (CORS) so the frontend app can fetch public JSON
app.use(cors());

// Strict method filter: Dastak backend is strictly read-only (GET, HEAD, and OPTIONS only).
// We reject POST, PUT, DELETE, and PATCH with 405 Method Not Allowed.
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  next();
});

// Mount the modular routes
app.use('/api/health', healthRoute);
app.use('/api/content', contentRoute);

// 404 handler for any unmapped paths
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Check if this module was run directly from the command line (e.g. node server.js)
const isMain = process.argv[1] === fileURLToPath(import.meta.url);
const PORT = process.env.PORT || 3000;

if (isMain) {
  app.listen(PORT, () => {
    console.log(`Dastak backend listening on port ${PORT}`);
  });
}

export default app;
