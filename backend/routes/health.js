// This file handles the health-check route to verify that the server is alive and functioning.
// It uses the standard Express Router to define a GET endpoint.
// It is imported and mounted by server.js under the /api/health path.

import { Router } from 'express';

// An Express router is an isolated instance of middleware and routes.
// Beginners can think of it as a mini-application that handles specific URL paths.
const router = Router();

// GET /api/health returns a simple JSON object with no-store cache headers
router.get('/', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ status: 'ok' });
});

export default router;
