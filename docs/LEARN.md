# Student Tour of Dastak

## 1. Folder Map (`git ls-files`)

- `frontend/app/`: Screens and navigators (`_layout.jsx`, `settings.jsx`, `sources.jsx`, `(tabs)/fix/*`, `(tabs)/find/*`).
- `frontend/components/`: UI blocks (`Screen`, `Button`, `Card`, `AppText`, `CameraCapture`, `PhotoPreview`, `PhotoThumbnails`, `DeleteCaseSection`, `LockGate`, `DebugInfoCard`, `NearStoreCard`, `ContactPickButton`, etc.).
- `frontend/utils/`: Providers (`CasesContext`, `PeopleContext`, `MoneyContext`, `MedicineContext`, `RemindersContext`, `LockContext`, `LanguageContext`, `ThemeContext`, `StorageStatusContext`) and helpers (`photos`, `useNetwork`, `content`, `useContent`, `validateContent`, `validateContentItems`, `deleteAll`, `localize`, `useLocalize`, `reminders`, `reminderPlan`, `lock`, `log`, `router`, `scripts`, `draft`, `links`, `dates`, `money`, `medicineMath`, `moneySummary`, `steps`, `caseParams`, `storage`, `storageShape`, `testTree`).
- `frontend/data/`: `colors.js`, `content/*.json`, and `strings/{en,hi,gu}/` (`common`, `fix`, `caseDetails`, `find`, `medicine`, `settings`, `scripts`, `reminders`).
- `frontend/scripts/` & `__tests__/`: `sync-content.js`, `check-content.js`, `check-strings.js`, `check-strings-i18n.js`, `check-literals.js`, `check-roles.js`, `check-contrast.js`, `check-docs.js`, `check-all.js`, and 26 Jest test files.
- `backend/` & `docs/`: `server.js`, `routes/`, `content/`, `tests/`, plus `PROJECT_BRIEF.md`, `RULES.md`, `COURSE_MAP.md`, `PRIVACY.md`, `PREVIEW_BUILD.md`, `TRANSLATION_REVIEW.md`.

## 2. How Content, Cases, and Offline Work

- **Context (`CasesContext.jsx`, etc.)**: Reads `AsyncStorage` on boot into `useState` and saves updates back automatically; `removeCase` deletes the case's photo folder first and fails closed if deletion fails.
- **3-Tier Content (`utils/content.js`, `utils/useNetwork.js`)**: If `EXPO_PUBLIC_API_URL` is set and the phone is not offline (`expo-network`), fetches fresh JSON (`fetch` + 3s `AbortController`); when offline or on failure, reads cached `AsyncStorage`, then bundled `data/content/*.json`.
- **Sources (`app/sources.jsx`)**: Lists every entry from `contacts.json`, showing `Checked on {date}` + `Open source` only when `verifiedOn` and an `https://` `verifiedAgainst` link both exist.

## 3. Everything You Can Run

- Backend (`cd backend`): `npm install`, `npm test`, `npm run dev`.
- Frontend (`cd frontend`): `npm install`, `npm run sync-content`, `npm run check-all` (runs `lint`, `prettier --check`, `check-content`, `check-strings`, `check-literals`, `check-roles`, `check-contrast`, `check-docs`, `npm test`, and backend tests), `npx expo start`.

## 4. Build an APK

Follow [docs/PREVIEW_BUILD.md](PREVIEW_BUILD.md) to build and install an EAS preview `.apk` with all native permissions and plugins included.

## 5. Glossary & New Concepts

- **Context / Hook / Route**: Shared React state (`useCases`), reusable logic (`useNetwork`), and file-based navigation screens (`fix/photo`, `sources`).
- **AsyncStorage & Private Files (`storage.js`, `photos.js`)**: JSON key-value storage vs `expo-file-system` `Directory`/`File` under `Paths.document/evidence/{caseId}/`.
- **Mocking (`__tests__/`)**: Replacing native APIs (`expo-camera`, `expo-file-system`, `expo-network`, `AsyncStorage`) with JS fakes in Jest.
- **Fail Closed (`CasesContext.jsx`, `deleteAll.js`, `photo-view.jsx`)**: Refusing to erase metadata or navigate away if underlying files or reminders failed to delete.
- **Shape Checks, `FlatList`, & Validation (`storageShape.js`, `validateContent.js`)**: Checking JSON types (`_unreadable` backup if corrupt), rejecting broken server JSON before saving, and using `FlatList` so long case/medicine lists stay fast.
- **Permission Gating & `useColors()`**: Explaining permissions in plain UI cards before requesting them, blocking unused Android permissions in `app.json`, and pulling all colours dynamically from `ThemeContext`.
- **Accessibility Roles & `check-roles` (`Button.jsx`, `UrgentBanner.jsx`, `scripts/check-roles.js`)**: Telling screen readers like Android TalkBack what each control *is* (`accessibilityRole="button"`, `"header"`, `"checkbox"`, `"radio"`, `"tab"`) and whether it is disabled or checked (`accessibilityState`), so a visually impaired user hears "Call 1930, button" instead of unlabelled text; `npm run check-roles` scans `app/` and `components/` so no tappable control ships without a role.

## 6. Known Limits

- **Machine-drafted Hindi and Gujarati**: Translations in `data/strings/{hi,gu}/` and `content/{ladders,places}.json` need native-speaker review ([TRANSLATION_REVIEW.md](TRANSLATION_REVIEW.md)).
- **English drafts & text-only Share**: `buildDraft` and `Share` stay English and send text only; attaching photos needs another package (`expo-sharing`).
- **Reminder timing**: Local 9:00 AM notifications may arrive a few minutes late without Android exact-alarm permissions.
- **Unverified helplines**: Contacts showing `"Not checked yet"` in `Sources and checks` may be outdated.
- **App lock dependency**: Lock relies on the device screen lock (fingerprint/face/PIN) and offers no lock if none is set on the phone.
