// This file builds and runs the Dastak backend Express server for public JSON content.
// It disables x-powered-by, blocks non-GET methods, sets JSON 404s, and hides internal error stacks.
// Exports createApp(setupExtra) for tests and the default app instance executed by npm start.

import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import healthRoute from './routes/health.js';
import contentRoute from './routes/content.js';

export function createApp(setupExtra) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors());

  // Strict method filter: Dastak backend is read-only (GET, HEAD, OPTIONS only).
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }
    next();
  });

  app.use('/api/health', healthRoute);
  app.use('/api/content', contentRoute);
  if (typeof setupExtra === 'function') setupExtra(app);

  // Small JSON 404 for every unknown path so Express never emits HTML stack pages.
  app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Final 4-arg Express error handler: always return generic 500 JSON, never a stack trace.
  app.use((err, req, res, _next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(500).json({ error: 'Something went wrong' });
  });

  return app;
}

const app = createApp();
const isMain = process.argv[1] === fileURLToPath(import.meta.url);
const PORT = process.env.PORT || 3000;

if (isMain) {
  app.listen(PORT, () => {
    console.log(`Dastak backend listening on port ${PORT}`);
  });
}

export default app;
