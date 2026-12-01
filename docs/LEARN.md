# Student Tour of Dastak

## 1. Folder Map

- `frontend/utils/CasesContext.jsx`: React Context managing the offline list of customer cases.
- `frontend/utils/PeopleContext.jsx`, `MoneyContext.jsx`, `MedicineContext.jsx`: Shared household people, money records, and medicine logs.
- `frontend/utils/dates.js`, `money.js`, `steps.js`, `medicineMath.js`: Pure calendar, Rupee, escalation, and medicine math helpers.
- `frontend/utils/scripts.js`, `draft.js`, `links.js`, `router.js`, `localize.js`, `useLocalize.js`: Call scripts, complaint drafts, safe links, keyword routing, and multilingual guide localization.
- `frontend/components/`: Accessible UI blocks (`UrgentBanner`, `FraudShortcutCard`, `NewCaseStrip`, `DateField`, etc.).
- `frontend/data/strings/`: Translations in `en/`, `hi/`, and `gu/` (`common.js`, `fix.js`, `caseDetails.js`, `find.js`, `medicine.js`, `settings.js`, `scripts.js`).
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
- **Location Permission & `geo:` Links (`NearStoreCard.jsx`, `links.js`)**: Dastak asks only for approximate foreground location when you tap `Find a Jan Aushadhi store near me`. Instead of calling a maps API on our server or embedding a heavy map SDK, we hand off a `geo:lat,lng?q=...` (or `geo:0,0?q=...` fallback) link to Android's own maps app via `Linking.openURL` and never store or send coordinates.
- **Automated Tests & Mocking (`__tests__/`)**: A test renders our real React Native screens in Node (`npm test`) and presses buttons in memory to confirm nothing crashes before reaching a phone. **Mocking** means swapping phone-only native modules (`AsyncStorage`, `expo-router`, Contacts, Location) with small fake JS objects during the test so Jest can run without Android hardware.
- **Theme & Dynamic Styles (`utils/ThemeContext.jsx`)**: `ThemeProvider` reads `useColorScheme()` (Android's light/dark toggle) and lets the user override it in Settings. Because `StyleSheet.create` at file load freezes old colours forever, each component creates styles inside `makeStyles(colors)` and rebuilds them with `useMemo` whenever `colors` changes.
- **KeyboardAvoidingView**: A container that shifts layout upward when the keyboard opens so inputs remain visible.
- **Linking**: React Native API (`Linking.openURL`) that passes `tel:` or `https:` addresses to the phone dialer or browser.
- **Share**: React Native API (`Share.share`) that opens Android's native Share Sheet to send text via WhatsApp, email, or SMS.
- **Date.now() milliseconds**: Plain count of milliseconds elapsed since 1970, used to measure real-time 24-hour urgency safely.
- **Named Export**: A function exported by exact name (`export function x`) and imported with `{ x }`.
- **Language Remount (`key={language}` in `utils/LanguageContext.jsx`)**: React keeps a component alive unless its `key` changes. Wrapping `<RootStack />` in `<View key={language}>` inside `LanguageProvider` forces navigation tabs, headers, and screens to unmount and remount freshly whenever you pick Hindi or Gujarati, so every `t(...)` call reads the new language immediately while outer data contexts stay mounted.
- **Multilingual Guides & English Drafts (`utils/localize.js`, `utils/useLocalize.js`)**: Public backend guides (`ladders.json`, `places.json`) store `{ en, hi, gu }` objects and are machine-translated (needs native-speaker review before release). `localize(value, lang)` picks the active language while `evidenceKey(label)` keeps saved evidence checkboxes in English so switching languages never loses progress. Complaint letter drafts (`utils/draft.js`) always stay in English because Indian portals accept English letters.
- **Private Evidence Photos (`utils/photos.js`, `fix/photo.jsx`, `fix/photo-view.jsx`)**: Photos captured with `expo-camera` or picked with `expo-image-picker` (Android's system photo picker) are copied into `Paths.document/evidence/{caseId}/` using `expo-file-system`'s class-based `Directory` and `File` API and never saved to the public gallery. Deleting a photo removes the file first, deleting a case deletes its folder, and `deleteAllData` removes the whole `evidence/` folder (failing closed if deletion fails). Known limit: complaint drafts and `Share` are text-only and do not attach photos (sharing a photo file would require another package such as `expo-sharing`).
- **Network State (`utils/useNetwork.js`, `utils/content.js`)**: `expo-network` reads Android's connectivity state (`ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`) and exposes `{ online }` (`true`, `false`, or `null` while unknown). It only checks local device state so `content.js` can skip the 3-second fetch timeout when clearly offline and Settings can show `"You are offline..."` — it never sends data and never logs network names or addresses.
- **Clipboard (`expo-clipboard`)**: `CopyButton.jsx` writes text to the system clipboard via `Clipboard.setStringAsync` when tapped, and `NewCaseFields.jsx` calls `Clipboard.getStringAsync` only when the user taps `Paste` so the app never reads the clipboard silently in the background.
- **Authentication & AppState (`LockContext.jsx`, `LockGate.jsx`)**: `expo-local-authentication` checks the phone's own fingerprint, face, or PIN/pattern (and cannot protect a phone with no screen lock). `AppState` listens for background/active transitions and re-locks after >60 seconds away, ignoring transitions while the OS prompt itself is open.
- **Splash Hold (`AppReadyGate.jsx`)**: Calling `SplashScreen.preventAutoHideAsync()` holds the splash until fonts and all contexts finish loading (with a 3-second safety timer so it can never hang).
- **Debug Info Counts Only (`DebugInfoCard.jsx`, `log.js`)**: Support info reports only record counts, versions, toggles, and the last 10 in-memory warnings — never names, amounts, or notes, so sharing diagnostics stays private.
