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
npx expo start
```
