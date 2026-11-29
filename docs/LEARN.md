# Student Tour of Dastak

## 1. Folder Map
- `frontend/utils/CasesContext.jsx`: React Context managing the offline list of customer cases.
- `frontend/utils/PeopleContext.jsx`, `MoneyContext.jsx`, `moneySummary.js`: Shared household people list, per-person/place money records, and totals helper.
- `frontend/utils/dates.js`, `money.js`, `steps.js`: Pure calendar, Rupee, and escalation helpers.
- `frontend/utils/scripts.js`, `draft.js`, `links.js`, `router.js`: Call scripts, complaint drafts, safe links, and keyword routing.
- `frontend/components/`: Accessible UI blocks (`UrgentBanner`, `FraudShortcutCard`, `NewCaseStrip`, `DateField`, etc.).
- `frontend/data/strings/`: Modular strings (`common.js`, `fix.js`, `caseDetails.js`, `find.js`, `settings.js`, `scripts.js`).
- `frontend/scripts/`: Node checks (`sync-content.js`, `check-content.js`, `check-strings.js`).

## 2. Managing Cases Offline with React Context
React Context (`CasesContext.jsx`) acts as a global broadcast channel for state:
- When the app starts, it reads saved cases from `AsyncStorage` into memory via `useState`.
- `CasesProvider` in `app/_layout.jsx` wraps the entire app, making `cases`, `addCase`, and `updateCase` accessible anywhere via `useCases()`.
- Every time a case is created, ticked, or resolved, `useEffect` saves the full list back to device storage.

## 3. Where the Content Comes From (3-Tier Fallback)
1. **Network**: If `process.env.EXPO_PUBLIC_API_URL` is set, fetches latest public facts. If empty, skips network.
2. **Cache**: If network fails or is skipped, reads previously cached facts from `AsyncStorage`.
3. **Bundled JSON**: If storage is empty, uses bundled files in `data/content/`. The app never crashes.

## 4. Testing the Three Levels on Your Phone (Windows)
1. Find your PC's Wi-Fi IPv4 address by running `ipconfig` in PowerShell or Command Prompt.
2. Start the backend server: `cd backend; npm run dev` (allow Node.js on Private networks if Windows Firewall asks).
3. Create `frontend/.env` containing `EXPO_PUBLIC_API_URL=http://<your-ipv4-address>:3000` (`.env` is in `.gitignore`).
4. Restart Expo and clear cache: `npx expo start -c`, then open Settings — expect `"(from the internet)"`.
5. Stop the backend server and reopen the app — Settings should show `"(saved on this phone)"`.
6. Clear app data or use a fresh install while backend is stopped — Settings should show `"(built into the app)"`.

## 5. Glossary & New Concepts
- **Context**: A React feature to share data across all screens without passing props through every layer.
- **Route Parameters**: Key-value values passed when opening a screen (like `issue`, `note`, `suggest`, and `fraudWhen` sent to `/fix/new-case`) and read via `useLocalSearchParams()`. They let one screen pre-fill the next screen without saving anything yet.
- **Keyword Matching (`utils/router.js`)**: Scans plain text against lists of English, Hindi, and Gujarati keywords loaded from `keywords.json`. English words check whole-word boundaries so `'otp'` does not match `'hotpot'` and `'atm'` does not match `'treatment'`. Strong fraud signs win immediately; weak fraud signs (whether alone or with another issue) never auto-pick fraud and instead offer both `bank` and `fraud` calmly on the next screen.
- **Shared People List (`utils/PeopleContext.jsx`)**: Keeps one household list (`Me`, plus added relatives) in `AsyncStorage` so both Money radar and the upcoming Medicine saver share the same people without retyping names.
- **Records Keyed by Person & Place (`utils/MoneyContext.jsx`)**: Stores money tracking as `{ [personId]: { [placeId]: { status, amount, note } } }`. Using a nested object instead of one flat list lets any screen look up one cell instantly and delete all records for one removed person in one step.
- **Contacts Permission (`app/(tabs)/find/person.jsx`)**: Dastak never asks for Contacts access at startup. It explains in plain words first when you tap `Pick from contacts`, asks Android only for `READ_CONTACTS` (`WRITE_CONTACTS` is blocked in `app.json`), and saves only the chosen display name.
- **KeyboardAvoidingView**: A container that shifts layout upward when the keyboard opens so inputs remain visible.
- **Linking**: React Native API (`Linking.openURL`) that passes `tel:` or `https:` addresses to the phone dialer or browser.
- **Share**: React Native API (`Share.share`) that opens Android's native Share Sheet to send text via WhatsApp, email, or SMS.
- **Date.now() milliseconds**: Plain count of milliseconds elapsed since 1970, used to measure real-time 24-hour urgency safely.
- **Named Export**: A function exported by exact name (`export function x`) and imported with `{ x }`.
