# Privacy Notice (DRAFT: needs review before store release)

Every statement below comes directly from Dastak's source code and [frontend/app.json](file:///C:/Users/PRATHVIK/OneDrive/Desktop/react-native-project/noongill/frontend/app.json).

## 1. What Dastak stores on this phone (and where)

All personal records stay on this device. Dastak has no user accounts and no backend database.

- **Cases (`AsyncStorage` key `cases`)**: Issue type, company/bank/insurer name, amount, reference number, incident date, fraud urgency window, note, `createdOn`, `createdAtMs`, ticked `evidence` keys, photo metadata (`id`, `evidence`, relative `file` path, `addedOn`), `resolvedOn`, and `recovered`.
- **People (`people`)**: Member ID, display name, and relation (`self`, `parent`, `spouse`, `passed`, etc.).
- **Money radar (`money`)**: Per-person, per-place `status`, `amount`, `note`, and `followUp` date.
- **Medicines (`medicines`)**: Medicine name, company/brand, dose, refill interval (`refillEvery`, `lastRefill`), price details, and linked person ID.
- **Evidence photos (private file storage)**: Copies stored under `Paths.document/evidence/{caseId}/` via `expo-file-system`. Photos are never saved to the phone's public gallery.
- **Settings & cached guides (`AsyncStorage`)**: `theme`, `language`, `reminders`, `lock`, plus cached public JSON (`content_contacts`, `content_ladders`, `content_places`, `content_keywords`).
- **In-memory warnings (`utils/log.js`)**: Up to 10 short technical warning strings in RAM only (cleared on app restart; does not log names, amounts, or notes).

## 2. What Dastak sends over the internet

- **Public guide updates (`utils/content.js`)**: Only if `EXPO_PUBLIC_API_URL` is configured and the phone is not offline, Dastak sends an HTTP `GET` request to `/api/content/contacts`, `ladders`, `places`, or `keywords`. Like any web request, the server sees the phone's IP address in transit, and receives **zero** personal data (`backend/` has GET routes only).
- **Links and Share (`utils/links.js`, `DoNowCard.jsx`)**: Tapping `Call`, `Open website`, `Open source`, `Find a Jan Aushadhi store near me`, or `Share complaint draft` opens your phone's dialer, browser, maps app, or chosen messaging app only when you tap.

## 3. Permissions and when they are asked

- **Contacts (`READ_CONTACTS`)**: Asked only after an explanation screen when you tap `Pick from contacts`; saves only the selected contact's display name. `WRITE_CONTACTS` is blocked in `app.json`.
- **Approximate Location (`ACCESS_COARSE_LOCATION`)**: Asked only after an explanation when you tap `Find a Jan Aushadhi store near me`; used once to pass coordinates to Android's maps app and never stored or sent to Dastak's server. `ACCESS_FINE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`, and `FOREGROUND_SERVICE_LOCATION` are blocked.
- **Camera (`CAMERA`)**: Asked only after showing `"Dastak needs the camera only to take this photo. The photo stays on this phone."` when you tap `Take a photo` -> `Continue`. `RECORD_AUDIO` is disabled and blocked. Picking from the library uses Android's system Photo Picker (`expo-image-picker`), and external storage permissions (`READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`) are blocked in `app.json`.
- **Notifications (`POST_NOTIFICATIONS`)**: Asked only after an explanation when you turn on `Reminders` in Settings; schedules 9:00 AM local alerts with no remote push server.
- **Biometrics / Screen lock (`USE_BIOMETRIC`, `USE_FINGERPRINT`)**: Checked only when you enable `App lock` in Settings or unlock `LockScreen.jsx`; checked by Android itself, with no biometric data stored by Dastak.
- **Network state (`ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`)**: Read-only check (`expo-network`) of online/offline status so offline users skip the 3-second fetch wait; Dastak never reads Wi-Fi names (SSIDs) or device network addresses.

## 4. How to delete everything and cloud backup

- **Full delete (`Settings -> Delete all my data`)**: Cancels all scheduled notifications, deletes the private `evidence/` photo folder, deletes every `AsyncStorage` key except `theme` and `language`, and resets app memory (`utils/deleteAll.js`). If notification cancellation or folder deletion fails, it stops and reports an error (`{ ok: false }`).
- **Single delete**: Deleting a case (`fix/case.jsx`) deletes its photo folder first and keeps the case if folder deletion fails; deleting one photo (`fix/photo-view.jsx`) deletes its file first.
- **Cloud backup disabled**: `android.allowBackup` is `false` in `frontend/app.json`, so Android does not back up private data to Google cloud backups.
