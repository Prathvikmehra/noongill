# Dastak Backend

This is the public content server for Dastak. It serves verified contact helplines, escalation ladders, and financial guides to the mobile app.

## Privacy & Safety
- **No user data**: This server has no database and receives zero private user data.
- **Read-only**: Only HTTP GET requests are accepted. All POST, PUT, and DELETE attempts are blocked.
- **Allow-list**: Only pre-approved content files (`contacts`, `ladders`, `places`, `keywords`) can be accessed.

## File Guide
- `server.js`: The entry point that initializes Express, sets CORS, blocks non-GET methods, and mounts routes.
- `routes/health.js`: Provides `GET /api/health` returning `{ status: 'ok' }` to verify server uptime.
- `routes/content.js`: Provides `GET /api/content/:name` securely loading allowed JSON files from the `content/` folder.
- `content/contacts.json`: Official verified helplines for banks, consumer forums, and cyber crime.
- `content/ladders.json`: Escalation timelines and steps for consumer disputes.
- `content/places.json`: Physical offices and institutional addresses.
- `content/keywords.json`: Keywords used to match user dispute types with escalation steps.
- `tests/api.test.js`: Automated tests verifying routes, allow-lists, and method restrictions.

## How to Run

Node version: `>=20.0.0` (Node `22.13+` or `24.3+` LTS recommended; tested on Node `v24.19.0`).

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Run Tests
```bash
npm test
```
