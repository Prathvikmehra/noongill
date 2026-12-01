# Project Brief: Dastak

You are the lead engineer on "Dastak", a new project starting from zero. The repo is <PASTE NEW REPO URL HERE> and is empty. Read this whole brief before doing anything.

THE OWNER: a student who must understand every line of code. Simple code and an obvious folder structure matter more than cleverness. After every task you will explain what you built in plain words.

THE PRODUCT: Dastak ("a knock on the door") is an Android-first app for Indian households. It has two bottom tabs and nothing else on the bar:
- FIX: help when something goes wrong: refund not received, online payment fraud, bank or card problem, insurance claim. It shows the exact next step, an escalation timeline (company, then the official helpline, then the regulator or consumer commission), an evidence checklist, a complaint draft and a short script to read out on a phone call.
- FIND: money the person may be owed (forgotten bank deposits, insurance, mutual funds, shares, old EPF, post office savings) with a status tracker per person, and a medicine spending tracker.
Principles: plain words a first-time smartphone user understands; large touch targets (at least 48dp) and text (at least 16sp), never block font scaling; one main button per screen; calm tone in frightening situations (fraud). Hindi and Gujarati will come later, so keep all user-facing text in one strings file from day one. Privacy: the app contacts the server to check for updated helplines and guides; the server sees the phone's IP address (like any website) but receives zero information about cases, searches, medicines or people; all personal data stays on the phone. Contacts are read only when you tap Pick from contacts; the app keeps only the name you choose. Location is used only when you tap Find a store near me. It is not saved and not sent anywhere. Photos you add to a case stay on this phone, in Dastak's private storage. They are not sent anywhere. The backend NEVER receives or stores user data.

ARCHITECTURE (decided, do not change):
- frontend/: Expo (latest stable SDK) + React Native + Expo Router, JavaScript only. Offline-first: bundled content works with no internet.
- backend/: Node.js + Express, JavaScript (ES modules). It serves PUBLIC content JSON only (helplines, escalation steps, money-guide text, routing keywords). No database, no login, no user data, GET routes only. It exists so facts can be corrected without a new app release, and later as a proxy for a voice API key.
- The app and the backend are separate projects with their own package.json. There is no root package.json.

EXACT FOLDER STRUCTURE (create exactly this; no extra layers):
Dastak/
  README.md                         map of the project with a small ASCII diagram
  AGENTS.md                         one paragraph telling any AI: read docs/PROJECT_BRIEF.md and docs/RULES.md first
  .gitignore
  docs/PROJECT_BRIEF.md             this brief, verbatim
  docs/RULES.md                     the rules below, verbatim
  docs/LEARN.md                     guided tour for a student (see Task 5)
  frontend/
    README.md
    app.json
    package.json
    app/_layout.jsx                 root stack
    app/(tabs)/_layout.jsx          exactly two tabs, Fix and Find
    app/(tabs)/fix/_layout.jsx, index.jsx, new-case.jsx, case.jsx, my-cases.jsx
    app/(tabs)/find/_layout.jsx, index.jsx, money.jsx, medicine.jsx
    app/settings.jsx                opened from a small icon in the header
    components/Screen.jsx, AppText.jsx, Button.jsx, Card.jsx, Field.jsx
    data/colors.js                  colour values (below)
    data/strings.js                 ONE plain object of English strings grouped by screen, plus a tiny function t('fix.title')
    utils/storage.js                exactly two functions: saveData(key, value) and loadData(key, fallback) over AsyncStorage
    assets/                         the owner will add the icon and splash PNGs (see Task 2)
  backend/
    README.md
    package.json                    "type": "module"; scripts: start, dev (node --watch), test (node --test)
    server.js
    routes/health.js, routes/content.js
    content/contacts.json, ladders.json, places.json, keywords.json
    tests/api.test.js

RULES (write into docs/RULES.md exactly):
1. JavaScript only. Screens and components are .jsx, plain helpers are .js. No TypeScript, interfaces, generics or classes.
2. Function components with useState, useEffect and useContext only. No abstraction layers: no ports, adapters, coordinators, factories or service classes.
3. No file longer than 120 lines. One idea per file.
4. Every file starts with a 3-line plain-English comment: what it does, what it uses, who uses it. Add a one-line comment on every block a beginner might not understand. Explain a new concept (Context, AsyncStorage, routes) the first time it appears.
5. Do not add a dependency that is not listed in this brief without asking the owner.
6. Never state a fact we have not verified. Every helpline, phone number or website in content files carries verifiedOn (an ISO date or null) and verifiedAgainst (a source URL or null). Unverified items stay null and the app will say so.
7. Scripts and letters may only state facts the person entered. Never reuse a field for a different meaning (the incident date is not the complaint date). If a fact is missing, leave the sentence out; never print "undefined" or placeholders.
8. Forms with more than three fields are full screens, never pop-ups. Modals are only for short confirmations.
9. Do not override the tab bar's height or padding; use React Navigation's defaults and set only colours. (A previous build clipped the tab labels on 3-button Android navigation.)
10. Never use new Date(someString). Dates are stored as 'YYYY-MM-DD' text and handled by one small helper.
11. Report only real command output. Anything you did not run is "not tested". Never claim a push unless `git ls-remote origin` shows the hash. Never delete or weaken a test to make a change pass.

COLOURS for data/colors.js: background #F7F9FC, surface #FFFFFF, ink #14233B, muted #5B6B82, primary #1E4D8F, action #E8890C (the one main button), onAction #14233B (text on the action colour; white on amber fails contrast), success #1C8255, danger #C0392B, dangerSurface #FDF2F2, border #E2E8F0. Light theme only for now; dark mode comes later.

LESSONS CARRIED OVER from a previous attempt (apply them, do not rediscover them):
- On this Expo SDK a top-level "splash" field in app.json does nothing. Configure the splash through the expo-splash-screen plugin entry in "plugins" (read the installed package's own types for the exact keys). Light: image ./assets/splash-icon.png on #F7F9FC; dark: ./assets/splash-icon-dark.png on #0B1320; imageWidth 200.
- Install expo-system-ui, or the Android dark-mode setting userInterfaceStyle does not work. Set userInterfaceStyle to "automatic".
- Set android.allowBackup to false, so private data is not copied to Google backups. Set android.blockedPermissions to block SYSTEM_ALERT_WINDOW, READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE. Set android.package to com.prathvikmehra.dastak (the owner must confirm; it cannot change after the first Play release). Set the app name to "Dastak", version 1.0.0, versionCode 1.
- Do not install notification, camera or other native packages yet.
- Prove native config claims with a real `npx expo prebuild --platform android --no-install` in a TEMPORARY COPY outside the repo (look at the generated colors.xml, values-night and AndroidManifest.xml), then delete the copy. Never claim a config change worked without this proof.

APPROVED FRONTEND DEPENDENCIES: expo, react, react-native, expo-router, expo-linking, expo-constants, expo-status-bar, react-native-safe-area-context, react-native-screens, @expo/vector-icons, expo-font, expo-system-ui, expo-splash-screen, @react-native-async-storage/async-storage (install with `npx expo install`). Dev: eslint (expo's config) and prettier. APPROVED BACKEND DEPENDENCIES: express and cors only. Use Node's built-in test runner; no test framework.

TASKS
Task 1: Git. Clone the repo, work on main. Add README.md, AGENTS.md, .gitignore, docs/PROJECT_BRIEF.md and docs/RULES.md first, then commit and push ("docs: project brief and rules").
Task 2: Frontend. Create the Expo app inside frontend/ (JavaScript, no TypeScript), install the approved dependencies, build exactly the structure above with working navigation and placeholder content (a title and one line of text per screen, taken from data/strings.js). Two tabs only. Settings icon in the header of the Fix and Find home screens. Components: Button (at least 48 tall; one primary style using action + onAction, one quiet style), Card (rounded), AppText (four sizes only, never disables font scaling), Field (labelled text input), Screen (safe area + scroll). Use plain StyleSheet at the bottom of each file. Write app.json with the splash plugin, android settings and system-ui as described. Tell the owner to copy the seven PNGs (icon.png, android-icon-foreground.png, android-icon-background.png, android-icon-monochrome.png, splash-icon.png, splash-icon-dark.png, favicon.png) into frontend/assets/ and wait for the owner's confirmation before the prebuild proof.
Task 3: Backend. Express server on process.env.PORT or 3000, cors enabled, GET /api/health returning { status: 'ok' }, GET /api/content/:name returning the JSON file content/<name>.json ONLY if name is in an allow-list array ['contacts','ladders','places','keywords'] (never build a file path from the raw request text; explain why in a comment), otherwise 404. Each content file contains { "version": 1, "updatedOn": "2026-11-27", "items": [] }. No other routes, no body parsing, no database. tests/api.test.js with node:test: health is ok; each allowed name returns JSON with version and items; an unknown name gives 404; a path-traversal attempt such as /api/content/..%2Fpackage gives 404; POST, PUT and DELETE to every route are rejected (404 or 405). backend/README.md explains each file in plain words and how to run it.
Task 4: Checks. Frontend: npx expo lint, npx prettier --check ., npx expo export -p android (module count and bundle size). Backend: npm test (real output), then start the server, call /api/health and /api/content/contacts with curl, paste the output, and stop the server. After the owner has copied the PNGs, run the prebuild proof in a temp copy and paste: the splash background colours (light #F7F9FC, night #0B1320), allowBackup false in the manifest, the blocked permissions, and that there are no warnings.
Task 5: Docs. README.md at the root with the ASCII map and the commands to run each part (cd backend; npm install; npm run dev. cd frontend; npm install; npx expo start). docs/LEARN.md for a student who knows basic React: a folder map with one line per folder and file; "How a screen works" explaining one real screen line by line; "How data is saved" explaining utils/storage.js; "How the backend answers a request" explaining server.js and routes/content.js line by line; "How to add a new screen" in 5 steps; a glossary (component, props, state, hook, route, AsyncStorage, context, endpoint, JSON, allow-list).

DEFINITION OF DONE
- A table of every file with its line count (all 120 or fewer).
- A student-friendly explanation of each file in 2 to 3 sentences and a list of the new concepts introduced.
- Real output of every command above; `git push origin main` and `git ls-remote origin` showing the hash equals local HEAD.
- "Not tested" section, a numbered phone test script copied from the real strings in data/strings.js (open the app, tap both tabs, open every screen, open settings, press back everywhere), and "Self-review: what could still be wrong".
