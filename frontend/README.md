# Dastak Frontend

This is the mobile application for Dastak, built with React Native and Expo Router.

## Principles

- **Offline-first**: Everything works without an internet connection using bundled JSON.
- **Privacy-first**: All entered cases, amounts, and medicine logs are saved locally on the device using AsyncStorage. Zero personal data leaves the phone.
- **Accessible**: Minimum 48dp touch targets and 16sp font sizes with full system font scaling support.

## Project Structure

- `app/_layout.jsx`: Root stack layout.
- `app/(tabs)/_layout.jsx`: Bottom tab bar with two tabs: Fix and Find.
- `app/(tabs)/fix/`: Screens for resolving complaints, fraud, and payment issues.
- `app/(tabs)/find/`: Screens for finding unclaimed funds and tracking medicine expenses.
- `app/settings.jsx`: Settings and privacy information screen.
- `components/`: Accessible UI building blocks (`Screen`, `AppText`, `Button`, `Card`, `Field`).
- `data/colors.js`: Strict high-contrast color palette.
- `data/strings.js`: Centralized string catalog for easy future Hindi/Gujarati localization.
- `data/content/`: Bundled offline JSON files synchronized from backend.
- `scripts/sync-content.js`: Script to copy backend content into `data/content/`.
- `scripts/check-content.js`: Script to verify bundled content matches backend.
- `utils/storage.js`: Local persistence helpers using AsyncStorage.
- `utils/content.js`: 3-tier content loader (network -> storage -> bundled).
- `utils/useContent.js`: React hook for accessing loaded content.
- `assets/`: App icons, adaptive icons, and splash screens.

## How to Run

### Install Dependencies

```bash
npm install
```

### Sync & Verify Content

```bash
npm run sync-content
npm run check-content
```

### Start Expo Dev Server

```bash
npx expo start
```
