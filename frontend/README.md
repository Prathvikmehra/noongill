# Dastak Frontend

This is the mobile application for Dastak, built with React Native and Expo Router.

## Principles

- **Offline-first**: Everything works without an internet connection.
- **Privacy-first**: All entered cases, amounts, and medicine logs are saved locally on the device using AsyncStorage.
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
- `utils/storage.js`: Local persistence helpers using AsyncStorage.
- `assets/`: App icons, adaptive icons, and splash screens.

## How to Run

### Install Dependencies

```bash
npm install
```

### Start Expo Dev Server

```bash
npx expo start
```
