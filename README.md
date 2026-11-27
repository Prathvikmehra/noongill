# Dastak

Dastak ("a knock on the door") is an Android-first helper app for Indian households.

```
       +---------------------------------------------+
       |                   Dastak                    |
       +---------------------------------------------+
              |                               |
              v                               v
       +-------------+                 +-------------+
       |  frontend/  |                 |  backend/   |
       | Expo + RN   |                 | Node/Express|
       | Offline app |                 | Public JSON |
       +-------------+                 +-------------+
              |
       +------+------+
       |             |
       v             v
  [Tab: FIX]    [Tab: FIND]
  - Next step   - Unclaimed money
  - Escalation  - Medicine spend
  - Checklist
  - Scripts
```

## Structure
- `frontend/scripts/`: Build-time content synchronization and validation scripts.
- `frontend/data/content/`: Bundled verified JSON files for 100% offline usage.
- `frontend/utils/`: Storage, 3-tier content loader, and React hooks.
- `backend/content/`: Verified source of truth for helplines, ladders, and guides.

## Running the Project

### Backend (Public Content Server)
```bash
cd backend
npm install
npm run dev
```

### Frontend (Mobile App)
```bash
cd frontend
npm install
npm run sync-content
npm run check-content
npx expo start
```
