# Student Tour of Dastak

## 1. Folder Map
- `frontend/utils/CasesContext.jsx`: React Context managing the offline list of customer cases.
- `frontend/utils/dates.js`: Pure numeric calendar calculations and ISO date validation.
- `frontend/utils/money.js`: Indian Rupee formatting (e.g. ₹1,00,000) and numeric input parsing.
- `frontend/utils/steps.js`: Calculates active steps, next steps, and days remaining.
- `frontend/components/DateField.jsx`: Preset chips and 3-box date input with validation.
- `frontend/data/strings/`: Strings split into `common.js`, `fix.js`, `find.js`, `settings.js`.
- `frontend/app/(tabs)/fix/`: Real case workflows (`index.jsx`, `new-case.jsx`, `case.jsx`, `my-cases.jsx`).

## 2. Managing Cases Offline with React Context
React Context (`CasesContext.jsx`) acts as a global broadcast channel for state:
- When the app starts, it reads saved cases from `AsyncStorage` into memory via `useState`.
- `CasesProvider` in `app/_layout.jsx` wraps the entire app, making `cases`, `addCase`, and `updateCase` accessible anywhere via `useCases()`.
- Every time a case is created or ticked, `useEffect` saves the full list back to device storage so progress survives app restarts.

## 3. Where the Content Comes From (3-Tier Fallback)
1. **Network**: If `process.env.EXPO_PUBLIC_API_URL` is set, fetches latest public facts. If empty, skips network.
2. **Cache**: If network fails or is skipped, reads previously cached facts from `AsyncStorage`.
3. **Bundled JSON**: If storage is empty, uses bundled files in `data/content/`. The app never crashes.

## 4. Testing the Three Levels on Your Phone (Windows)
1. Find your PC's Wi-Fi IPv4 address by running `ipconfig` in PowerShell or Command Prompt.
2. Start the backend server: `cd backend; npm run dev` (allow Node.js on Private networks if Windows Firewall asks).
3. Create `frontend/.env` containing `EXPO_PUBLIC_API_URL=http://<your-ipv4-address>:3000`. Make sure `.env` stays listed in `.gitignore` so local addresses are never committed.
4. Restart Expo and clear cache: `npx expo start -c`, then open Settings on your phone — you should see `"(from the internet)"`.
5. Stop the backend server and reopen the app — Settings should now show `"(saved on this phone)"`.
6. Clear the app's storage data or test a fresh install while the backend is stopped — Settings should show `"(built into the app)"`.

## 5. How the Form Stays Usable Above the Keyboard
`new-case.jsx` uses `KeyboardAvoidingView` with a scrollable container:
- On Android, Expo's `windowSoftInputMode` resizes the screen automatically; passing `behavior={Platform.OS === 'ios' ? 'padding' : undefined}` avoids double-padding bugs.
- Wrapping form fields in `<Screen>` lets the user scroll easily while typing, keeping the Save button reachable.

## 6. Glossary & New Concepts
- **Context**: A React feature to share data across all screens without passing props through every layer.
- **Route Parameters**: Key-value values passed in screen URLs (e.g., `/fix/case?id=123`) read via `useLocalSearchParams()`.
- **KeyboardAvoidingView**: A component that shifts its layout upwards so software keyboards do not cover text fields.
- **Pure Helpers**: Functions that only calculate and return values without side effects, network calls, or hidden state.
- **Named Export**: A function exported by exact name (`export function x`) and imported with `{ x }`.
