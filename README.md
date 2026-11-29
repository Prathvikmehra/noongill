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
- `frontend/app/(tabs)/fix/`: Full offline complaint tracking and escalation workflows.
- `frontend/app/(tabs)/find/`: Unclaimed money radar (`money.jsx`, `place.jsx`, `person.jsx`) and medicine saver (`medicine.jsx`, `medicine-form.jsx`).
- `frontend/components/`: Accessible UI elements (`DateField.jsx`, `PeopleChips.jsx`, `MedicineCard.jsx`, `NearStoreCard.jsx`, >=48dp targets).
- `frontend/data/strings/`: Modular string definitions (`common`, `fix`, `caseDetails`, `find`, `medicine`, `settings`, `scripts`).
- `frontend/utils/`: `CasesContext`, `PeopleContext`, `MoneyContext`, `MedicineContext`, `medicineMath`, `moneySummary`, `router`, dates, money.
- `backend/content/`: Verified source of truth for helplines, ladders, and guides.

## Running the Project

### Backend (Public Content Server)
```bash
cd backend
npm install
npm test
npm run dev
```

### Frontend (Mobile App)
```bash
cd frontend
npm install
npm run check-content
npm run lint
npx expo start
```
