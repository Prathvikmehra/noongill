# Student Tour of Dastak

## 1. Folder Map
- `AGENTS.md`: Briefing instruction for AI agents working in this repository.
- `README.md`: High-level system architecture and terminal run instructions.
- `docs/PROJECT_BRIEF.md`: Verbatim project product, architectural, and design brief.
- `docs/RULES.md`: Core engineering constraints, fresh-clone check, and 120-line file limit.
- `docs/LEARN.md`: This student guide and code walkthrough.
- `frontend/scripts/sync-content.js`: Build script copying backend JSON into frontend bundle.
- `frontend/scripts/check-content.js`: Verification script ensuring bundled content matches backend.
- `frontend/data/content/*.json`: Bundled offline copies of verified contacts, ladders, places, keywords.
- `frontend/data/strings/`: Sub-dictionaries (`common.js`, `fix.js`, `find.js`, `settings.js`) merged by `strings.js`.
- `frontend/utils/content.js`: 3-tier content loader (network -> AsyncStorage -> bundled JSON).
- `frontend/utils/useContent.js`: React hook returning live content, updatedOn, source, and loading state.
- `frontend/app.json`: Native Expo configuration, splash colors, and permission restrictions.
- `frontend/app/_layout.jsx`: Root Stack navigator coordinating tabs and modal views.
- `frontend/app/(tabs)/_layout.jsx`: Bottom tab bar configuring the Fix and Find tabs.
- `frontend/app/(tabs)/fix/`: Screens for resolving complaints, fraud, and payment issues.
- `frontend/app/(tabs)/find/`: Screens for finding unclaimed funds and tracking medicine expenses.
- `frontend/app/settings.jsx`: Privacy policy reassurance and content update status.
- `frontend/components/`: Accessible UI building blocks (`Screen`, `AppText`, `Button`, `Card`, `Field`).
- `frontend/data/colors.js`: Standard color tokens ensuring WCAG high contrast.
- `frontend/data/strings.js`: Centralized text catalog enabling future Hindi/Gujarati support.
- `frontend/utils/storage.js`: Offline persistence wrapper over device AsyncStorage.
- `backend/server.js`: HTTP server setup, CORS, and strict read-only method filtering.
- `backend/routes/health.js` & `routes/content.js`: Public read-only endpoints.
- `backend/content/*.json`: Verified source data for contacts, ladders, places, keywords.
- `backend/content/README.md`: Field-by-field explanation of all content data.
- `backend/tests/api.test.js`: Test suite validating routes, security, and content schemas.

## 2. Where the Content Comes From (3-Tier Fallback)
Public guides and helplines flow through three defensive levels in `frontend/utils/content.js`:
1. **The Internet (Network)**: If `process.env.EXPO_PUBLIC_API_URL` is set, the app attempts to fetch the latest JSON from `GET /api/content/:name` with a 3-second timeout. If successful, it caches fresh data to phone storage (`AsyncStorage`) and returns it. If the URL is empty or unconfigured, this network step is skipped completely.
2. **Saved Copy on Phone (Cache)**: If network fetch fails, times out, or is skipped, the app loads previously cached data from `AsyncStorage`.
3. **Built into App (Bundled JSON)**: On a brand new phone with no internet connection, the app loads the bundled copy from `frontend/data/content/:name.json`. The app is never blank.

## 3. How Data is Saved Locally (`frontend/utils/storage.js`)
- `AsyncStorage`: An offline key-value store built into mobile devices.
- `saveData(key, value)`: Serializes JavaScript objects to JSON and writes to disk.
- `loadData(key, fallback)`: Reads and deserializes JSON text, returning a fallback if missing.

## 4. How the Backend Serves Content (`server.js` & `routes/content.js`)
- Client sends `GET /api/content/:name`.
- `server.js` checks method is `GET` (all other methods return HTTP 405 Method Not Allowed).
- `routes/content.js` matches `name` against `ALLOWED_CONTENT` (rejecting unknown names with 404).
- Safe JSON content is read from disk and served with CORS headers. Zero user data is received.

## 5. How to Add a New Screen in 5 Steps
1. Add user-facing strings to the appropriate `frontend/data/strings/*.js` module.
2. Create the file in `frontend/app/(tabs)/[tab]/[screen].jsx` with the mandatory 3-line comment.
3. Import `Screen`, `Card`, `AppText`, `Button`, and string helper `t`.
4. Register the route title in `_layout.jsx` of that tab's folder.
5. Link to your new screen from an existing button using `router.push('/tab/screen')`.

## 6. Glossary
- **Allow-list**: A security technique that only permits approved values and rejects all else.
- **AsyncStorage**: Persistent, unencrypted key-value storage running offline on the device.
- **Bundled Content**: Static JSON files packaged directly into the mobile app binary for offline readiness.
- **Hook**: Special function (like `useContent` or `useState`) that provides reactive state.
- **Named Export**: Functions exported with their specific name (`export function x`) and imported with `{ x }`.
- **Three-tier Fallback**: Architecture checking network first, cache second, and bundle third.
