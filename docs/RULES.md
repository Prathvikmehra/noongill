# Project Rules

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
12. FRESH-CLONE CHECK. Before reporting any task as done, clone the repo into a temporary folder OUTSIDE the project, run npm ci in frontend/ and backend/, run the checks there, then delete the temporary folder. Passing checks on your working copy proves nothing.
13. Lint covers the whole frontend. A check that skips a folder proves nothing about that folder.
14. NEVER SHOW A MADE-UP VALUE. If data is missing, say so in words. A fallback may only be real data that ships with the app (the bundled content), never a guess.
15. EVERY t('path') MUST EXIST AND NO UI LITERALS. Run npm run check-strings and npm run check-literals. A screen that shows a raw key or hardcoded English text is a bug. (TEMPORARY exception: `frontend/app/textlab.jsx` is allow-listed by file name in `check-literals.js` and `check-strings.js` while diagnosing Android Hindi text wrapping, and must be removed with that screen.)
16. RUN THE SMOKE TEST. npm test renders every screen. A crash in any screen fails it.
17. If a command runs more than 5 minutes with no output, stop it, say so, and try a smaller command; never leave a task waiting overnight.
18. DOCUMENTS ARE CHECKED. Run npm run check-docs. A document that names a missing file or a personal path is a bug.
19. RUN npm run check-all BEFORE SAYING DONE.
20. EVERY TAPPABLE THING HAS A ROLE. Run npm run check-roles.
