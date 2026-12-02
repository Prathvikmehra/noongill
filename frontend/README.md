# Dastak Frontend

This is the mobile application for Dastak, built with React Native and Expo Router.

## Principles

- **Offline-first**: Everything works without an internet connection using bundled JSON.
- **Privacy-first**: All entered cases, amounts, and medicine logs are saved locally on the device using AsyncStorage. Zero personal data leaves the phone.
- **Accessible**: Minimum 48dp touch targets and 16sp font sizes with full system font scaling support.

## Project Structure

- `app/_layout.jsx`: Root stack layout wrapped in `CasesProvider`.
- `app/(tabs)/fix/`: Real dispute tracking (`index.jsx`, `new-case.jsx`, `case.jsx`, `my-cases.jsx`).
- `app/(tabs)/find/`: Screens for finding unclaimed funds and tracking medicine expenses.
- `app/settings.jsx`: Settings, content update status, and privacy policy.
- `components/`: UI components (`Screen`, `AppText`, `Button`, `Card`, `Field`, `DateField`).
- `data/strings/`: Modular English, Hindi, and Gujarati string files (`en/`, `hi/`, `gu/`).
- `data/content/`: Bundled offline JSON files synchronized from backend.
- `utils/CasesContext.jsx`: React Context managing saved cases on the device.
- `utils/dates.js`: Safe numeric date calculations and ISO validation.
- `utils/money.js`: Indian Rupee formatting and amount parser.
- `utils/steps.js`: Escalation step calculator based on elapsed calendar days.
- `utils/content.js`: 3-tier content loader (network -> storage -> bundled).

## How to Run

Node version: `^22.13.0 || ^24.3.0 || >=26.0.0` (tested on Node `v24.19.0`).

### Install Dependencies

```bash
npm install
```

### Run Checks

```bash
npm run check-content
npm run lint
```

### Start Expo Dev Server

```bash
npx expo start
```
