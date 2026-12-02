// This file serves public educational content JSON files through a secure allow-list.
// It uses Express Router and Node's built-in fs/promises and path modules.
// It is mounted by server.js under the /api/content path.

import { Router } from 'express';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const router = Router();

// An allow-list is a strict list of allowed inputs.
// Security rule: We NEVER construct file paths directly from user input (like req.params.name).
// If an attacker requests '../package.json', building a raw path could expose private server files.
// By checking against an explicit array, we guarantee that only permitted files are ever read.
const ALLOWED_CONTENT = ['contacts', 'ladders', 'places', 'keywords'];

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const CONTENT_DIR = join(__dirname, '..', 'content');

// GET /api/content/:name
router.get('/:name', async (req, res) => {
  const { name } = req.params;

  // Reject immediately if the requested name is not in our safe allow-list
  if (!ALLOWED_CONTENT.includes(name)) {
    return res.status(404).json({ error: 'Content not found' });
  }

  try {
    const filePath = join(CONTENT_DIR, `${name}.json`);
    const fileData = await readFile(filePath, 'utf-8');
    const jsonContent = JSON.parse(fileData);
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(jsonContent);
  } catch (error) {
    return res.status(500).json({ error: 'Could not read content file' });
  }
});

export default router;
