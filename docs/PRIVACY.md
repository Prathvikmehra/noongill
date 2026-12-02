# Privacy Notice (DRAFT: needs review before store release)

Every statement below is verified against Dastak's source code and [frontend/app.json](../frontend/app.json).

## 1. What Dastak stores on this phone (and where)

All personal records stay on this device. Dastak has no user accounts and no backend database.

- **Cases (`AsyncStorage` key `cases`)**: Issue type, company/bank/insurer name, amount, reference, incidentDate, fraudWhen, note, `createdOn`, `createdAtMs`, ticked `evidence` keys, photo records (`id`, `evidence`, relative `file` path, `addedOn`), `resolvedOn`, and `recovered`.
- **People (`people`)**: Member ID, display name, and relation (`'me'`, `'parent'`, `'spouse'`, `'passed'`, `'other'`).
- **Money radar (`money`)**: Per-person, per-place `status`, `amount`, `note`, and `followUp` date.
- **Medicines (`medicines`)**: `personId`, `name` (where the user enters medicine name and dosage), `brandPrice`, `genericPrice`, `strips`, `refillEvery`, `lastRefill`, and `note`.
- **Evidence photos (private file storage)**: Image files copied under `Paths.document/evidence/{caseId}/` via `expo-file-system`. Photos are never saved to the phone's public gallery.
- **Settings & cached guides (`AsyncStorage`)**: `theme`, `language`, `reminders`, `lock`, plus cached public JSON (`content_contacts`, `content_ladders`, `content_places`, `content_keywords`).
- **Corrupt backups & save status (`utils/storage.js`, `utils/storageShape.js`, `utils/StorageStatusContext.jsx`)**: If any stored key has unreadable JSON or the wrong shape, Dastak copies the raw text once to `${key}_unreadable` (replaced if it happens again) before falling back to defaults, shows a calm notice on the Fix home screen, and lists only those `_unreadable` key names in Settings debug info. If a write fails, `saveData` logs only the key name and error text (never stored values) and shows a calm retry message until the next save succeeds.
- **In-memory warnings (`utils/log.js`)**: Up to 10 short warning messages in RAM only (cleared on restart; user names, amounts, references, and notes are not logged).

## 2. What Dastak sends over the internet

- **Public guide updates (`utils/content.js`)**: Only if `EXPO_PUBLIC_API_URL` is set and the phone is not offline, Dastak sends HTTP `GET` requests to `/api/content/contacts`, `ladders`, `places`, or `keywords`. Like any web request, the server sees the phone's IP address in transit, and receives **zero** personal data (`backend/` has GET routes only).
- **Links and Share (`utils/links.js`, `DoNowCard.jsx`)**: Tapping `Call`, `Open website`, `Open source`, `Find a Jan Aushadhi store near me`, or `Share complaint draft` opens Android's dialer, browser, maps app, or chosen app only when you tap.

## 3. Permissions asked at runtime (after an explanation card)

- **Contacts (`READ_CONTACTS`)**: Asked only after an explanation card when you tap `Pick from contacts`; saves only the picked contact's display name (`WRITE_CONTACTS` is blocked).
- **Approximate Location (`ACCESS_COARSE_LOCATION`)**: Asked only after an explanation when you tap `Find a Jan Aushadhi store near me`; used once to open `geo:` in Android's maps app and never stored or sent to Dastak's server (`ACCESS_FINE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`, `FOREGROUND_SERVICE_LOCATION` are blocked).
- **Camera (`CAMERA`)**: Asked only after showing `"Dastak needs the camera only to take this photo. The photo stays on this phone."` on `Take a photo` -> `Continue` (`RECORD_AUDIO` is disabled and blocked). Gallery picking (`expo-image-picker`) uses Android's system Photo Picker (`READ_EXTERNAL_STORAGE` and `WRITE_EXTERNAL_STORAGE` are blocked).

## 4. Permissions that need no prompt

- **Seen in prebuild `AndroidManifest.xml`**: `INTERNET` (used for optional public content `GET` requests), `VIBRATE` (used with local reminder alerts), and `USE_BIOMETRIC` / `USE_FINGERPRINT` (declared for `expo-local-authentication` so Android can show the device's own screen lock/biometric prompt when `App lock` is turned on; Dastak never reads biometric data).
- **Added by libraries when the APK is built (not verified until a built APK is inspected)**: `RECEIVE_BOOT_COMPLETED`, `POST_NOTIFICATIONS` (declared by `expo-notifications`; `POST_NOTIFICATIONS` shows a runtime prompt on Android 13+ after an explanation card when turning on `Reminders`, while `RECEIVE_BOOT_COMPLETED` needs no prompt), `ACCESS_NETWORK_STATE`, and `ACCESS_WIFI_STATE` (declared by `expo-network` to detect offline/online state without reading Wi-Fi names or device addresses).

## 5. How to delete everything and cloud backup

- **Full delete (`Settings -> Delete all my data`)**: Cancels scheduled notifications, deletes `Paths.document/evidence/`, removes every `AsyncStorage` key except `theme` and `language` (including any `*_unreadable` backups), and resets contexts (`utils/deleteAll.js`). Fails closed (`{ ok: false }`) if notification cancellation or folder removal fails.
- **Single delete**: Deleting a case deletes its photo folder first and keeps the case if folder deletion fails; deleting a photo deletes its file first.
- **Cloud backup disabled**: `android.allowBackup` is `false` in [frontend/app.json](../frontend/app.json) so Android does not back up private data to Google backups.
