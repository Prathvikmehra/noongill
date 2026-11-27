# Student Tour of Dastak

## 1. Folder Map
- `AGENTS.md`: Briefing instruction for AI agents working in this repository.
- `README.md`: High-level system architecture and terminal run instructions.
- `docs/PROJECT_BRIEF.md`: Verbatim project product, architectural, and design brief.
- `docs/RULES.md`: Core engineering constraints and 120-line file limit rules.
- `docs/LEARN.md`: This student guide and code walkthrough.
- `frontend/app.json`: Native Expo configuration, splash colors, and permission restrictions.
- `frontend/package.json`: Frontend dependencies, scripts, and private package metadata.
- `frontend/app/_layout.jsx`: Root Stack navigator coordinating tabs and modal views.
- `frontend/app/(tabs)/_layout.jsx`: Bottom tab bar configuring the Fix and Find tabs.
- `frontend/app/(tabs)/fix/_layout.jsx`: Stack navigator for the Fix complaint workflow.
- `frontend/app/(tabs)/fix/index.jsx`: Fix tab home screen with action entry points.
- `frontend/app/(tabs)/fix/new-case.jsx`: Full-screen case creation form for problem incidents.
- `frontend/app/(tabs)/fix/case.jsx`: Action plan, escalation ladder, and phone call script.
- `frontend/app/(tabs)/fix/my-cases.jsx`: List of locally saved customer problem cases.
- `frontend/app/(tabs)/find/_layout.jsx`: Stack navigator for the Find tab workflow.
- `frontend/app/(tabs)/find/index.jsx`: Find tab home screen for assets and medicine tracking.
- `frontend/app/(tabs)/find/money.jsx`: Unclaimed bank deposit, insurance, and share guide.
- `frontend/app/(tabs)/find/medicine.jsx`: Private offline medicine expense tracker.
- `frontend/app/settings.jsx`: Privacy policy reassurance and local data guarantees.
- `frontend/components/Screen.jsx`: Safe-area-aware scrollable container for all screens.
- `frontend/components/AppText.jsx`: Scalable typography text supporting system font sizing.
- `frontend/components/Button.jsx`: High-contrast accessible button (>=48dp touch height).
- `frontend/components/Card.jsx`: Rounded surface container grouping related interface items.
- `frontend/components/Field.jsx`: Labelled accessible text input for user data entry.
- `frontend/data/colors.js`: Standard color tokens ensuring WCAG high contrast.
- `frontend/data/strings.js`: Centralized text catalog enabling future Hindi/Gujarati support.
- `frontend/utils/storage.js`: Offline persistence wrapper over device AsyncStorage.
- `backend/package.json`: ES-module Express server configuration and test scripts.
- `backend/server.js`: HTTP server setup, CORS, and strict read-only method filtering.
- `backend/routes/health.js`: Health-check endpoint verifying backend availability.
- `backend/routes/content.js`: Secure allow-list reader for public content JSON files.
- `backend/content/*.json`: Static data for contacts, ladders, places, and keywords.
- `backend/tests/api.test.js`: Node test suite verifying status, allow-lists, and blocked methods.

## 2. How a Screen Works (`frontend/app/(tabs)/fix/index.jsx`)
- Lines 1-3: Header comment stating purpose, dependencies, and consuming parent.
- Lines 5-11: Imports React, styling tools, Expo router, and reusable UI components.
- Line 13: Exports `FixHomeScreen` function component returned to Expo Router.
- Line 15: Wraps the screen in `<Screen>` for notch safety and scroll behavior.
- Lines 16-23: Renders `<Card>` containing the title and subtitle from strings.js.
- Lines 26-30: Renders the primary action `<Button>` which pushes `/fix/new-case`.
- Lines 33-37: Renders the quiet `<Button>` navigating to `/fix/my-cases`.
- Lines 41-45: Uses `StyleSheet.create` for simple, performant styling.

## 3. How Data is Saved (`frontend/utils/storage.js`)
- `AsyncStorage`: A key-value store built into mobile devices that saves text to flash memory.
- `saveData(key, value)`: Converts JavaScript objects to JSON strings via `JSON.stringify` and writes them to the phone's internal storage. Returns true on success and false on failure.
- `loadData(key, fallback)`: Reads raw string data for a key. If data exists, parses it back into an object with `JSON.parse`. If missing or corrupt, safely returns the fallback value.

## 4. How the Backend Answers a Request (`server.js` & `routes/content.js`)
- When a client sends an HTTP GET request to `/api/content/contacts`:
- `server.js` receives the socket connection and enables CORS headers for mobile requests.
- The method filter checks `req.method === 'GET'`; all non-GET requests receive HTTP 405.
- Express delegates the request to `routes/content.js` based on the path prefix `/api/content`.
- `content.js` extracts `name` from `req.params` and checks if it exists in `ALLOWED_CONTENT`.
- If missing from allow-list, returns 404 immediately, completely preventing path traversal attacks.
- If allowed, reads `content/${name}.json` from disk using `fs/promises` and returns JSON.

## 5. How to Add a New Screen in 5 Steps
1. Add user-facing strings to `frontend/data/strings.js` under a descriptive screen key.
2. Create the file in `frontend/app/(tabs)/[tab]/[screen].jsx` with the mandatory 3-line comment.
3. Import `Screen`, `Card`, `AppText`, `Button`, and string helper `t`.
4. Register the route title in `_layout.jsx` of that tab's folder.
5. Link to your new screen from an existing button using `router.push('/tab/screen')`.

## 6. Glossary
- **Component**: A reusable JavaScript function that outputs user interface elements.
- **Props**: Inputs passed from a parent component to customize a child component.
- **State**: Data stored inside a component that re-renders the UI when it changes.
- **Hook**: Special function (like `useState`) letting you use state or lifecycle features.
- **Route**: A URL path that determines which screen file Expo Router should display.
- **AsyncStorage**: Persistent, unencrypted key-value storage running offline on the device.
- **Context**: A way to share data globally across components without passing props manually.
- **Endpoint**: A specific URL path on a server that returns data (e.g., `/api/health`).
- **JSON**: JavaScript Object Notation, a standardized text format for structured data.
- **Allow-list**: A security technique that only permits explicitly approved inputs and rejects all else.
