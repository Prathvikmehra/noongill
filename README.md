# Dastak

Dastak ("a knock on the door") is an offline-first Android-first helper app for Indian households.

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
  - Escalation  - Unclaimed money
  - Scripts     - Medicine spend
  - Photos      - Nearby store map
```

## Folder Structure (matches `git ls-files`)

- `frontend/app/`: Root stack (`_layout.jsx`, `settings.jsx`, `sources.jsx`) and `(tabs)/` (`fix/` with `index`, `new-case`, `case`, `my-cases`, `photo`, `photo-view`; `find/` with `index`, `money`, `place`, `person`, `medicine`, `medicine-form`).
- `frontend/components/`: Accessible UI cards and buttons (`CameraCapture`, `CameraPermissionView`, `PhotoPreview`, `PhotoThumbnails`, `DeleteCaseSection`, `DebugInfoCard`, `LockCard`, `LockGate`, `LockScreen`, `RemindersCard`, `NearStoreCard`, `ContactPickButton`, >=48dp touch targets).
- `frontend/data/`: `colors.js`, `content/*.json`, and `strings/` (`en/`, `hi/`, `gu/` bundles).
- `frontend/utils/`: Contexts (`CasesContext`, `PeopleContext`, `MoneyContext`, `MedicineContext`, `RemindersContext`, `LockContext`, `LanguageContext`, `ThemeContext`) and helpers (`photos`, `useNetwork`, `content`, `deleteAll`, `localize`, `useLocalize`, `reminders`, `reminderPlan`, `lock`, `log`, `router`, `dates`, `money`, `steps`, `draft`, `scripts`, `links`, `storage`).
- `frontend/scripts/` & `frontend/__tests__/`: Build checks and Jest/RNTL screen tests.
- `backend/`: `server.js`, `routes/` (`health.js`, `content.js`), `content/` (`contacts.json`, `ladders.json`, `places.json`, `keywords.json`), and `tests/` (`api.test.js`, `contentValidation.js`).
- `docs/`: `PROJECT_BRIEF.md`, `RULES.md`, `LEARN.md`, `COURSE_MAP.md`, `PRIVACY.md`, `PREVIEW_BUILD.md`, `OWNER_TODO.md`, `TRANSLATION_REVIEW.md`.

## Everything you can run

Node version: `^22.13.0 || ^24.3.0 || >=26.0.0` (tested on Node `v24.19.0`).

### Backend (`cd backend`)
```bash
npm install
npm test          # runs API and content validation tests
npm run dev       # starts the local public JSON server with watch mode
```

### Frontend (`cd frontend`)
```bash
npm install
npm run sync-content    # copies backend/content/*.json into frontend/data/content/
npm run lint            # runs ESLint across the whole frontend
npm run check-content   # verifies bundled JSON matches backend/content/*.json
npm run check-strings   # checks t(...) keys, en/hi/gu parity, and wording rules
npm run check-contrast  # verifies lightColors and darkColors WCAG contrast ratios
npm run check-docs      # checks markdown docs for missing files and personal paths
npm test                # runs all Jest + React Native Testing Library tests
npm run check-all       # runs all frontend checks, frontend tests, and backend tests
npx expo start          # launches the Expo dev server
```

## Build an APK & Owner Checklist

See [docs/PREVIEW_BUILD.md](docs/PREVIEW_BUILD.md) for EAS preview APK build, install, and phone verification steps, and [docs/OWNER_TODO.md](docs/OWNER_TODO.md) for pre-release owner tasks (package ID, artwork, native review, license, and Play release checks).

## Known limits

- Hindi and Gujarati UI and guide translations are machine-drafted and need native-speaker review before release (see [docs/TRANSLATION_REVIEW.md](docs/TRANSLATION_REVIEW.md)).
- Complaint drafts and `Share` letters stay in English because Indian portals accept English submissions.
- Evidence photos stay private on this phone and cannot be attached to `Share` drafts yet (sharing image files needs an additional package).
- Local 9:00 AM reminders use OS scheduling without exact alarms and may arrive a few minutes late.
- Helplines and portals marked `"Not checked yet"` in `Sources and checks` may be outdated until verified against official sites.
- App lock relies on the phone's own fingerprint, face, or PIN/pattern and cannot lock a device that has no screen lock set up.
