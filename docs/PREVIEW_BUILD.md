# Building and Installing an Android Preview APK (Windows PowerShell)

Use a preview APK build (not Expo Go) to test native features end-to-end—especially **Reminders**, **Camera / Photo Picker / FileSystem**, **App lock**, **Contacts**, and **Network detection**—with Dastak's real `app.json` Android permissions and blocked permissions compiled in.

## 1. Build the Preview APK
```powershell
cd frontend
npx eas-cli login
npx eas-cli build --platform android --profile preview
```
- When EAS asks to **Generate a new Android Keystore?**, choose **Yes** so EAS manages signing.
- First cloud builds on the free tier typically take 15 to 30+ minutes.
- The preview APK works offline with bundled `data/content/*.json` unless you set `EXPO_PUBLIC_API_URL` at build time.
- Once finished, open the EAS build URL or scan the QR code to download the `.apk`.

## 2. Install the APK on Your Android Phone
1. Open the EAS build link on your phone and download the `.apk`.
2. Tap the `.apk`, allow **Install unknown apps** if prompted, and confirm **Install**.

## 3. What to Check on the Real Phone Build
- **Icon & Splash:** Verify the Dastak icon and light/dark splash (`#F7F9FC` light, `#0B1320` dark).
- **Tab Bar & Dark Mode:** Confirm `Fix` and `Find` tabs sit cleanly above Android navigation, and switch themes in `Settings`.
- **Reminders (Preview APK only):** Turn `Reminders` on in `Settings`, grant notification permission after the explanation card, create a future step or medicine refill, and verify local 9:00 AM scheduling behaves cleanly.
- **Camera & Evidence Photos (Preview APK only):** Open a case -> `Add photo` -> `Take a photo` -> accept camera permission after the explanation card -> take photo -> `Use this photo`; also test refusing camera permission and falling back to `Choose from gallery`, viewing thumbnails, deleting one photo, and confirming photos are **not** in the phone's gallery app.
- **App Lock (Preview APK only):** If the phone has a PIN/fingerprint set, enable `App lock` in `Settings`, background the app for >60 seconds, and verify the lock prompt appears on return.
- **Network & Sources:** Turn on Airplane Mode, open `Settings` to see `"You are offline..."` and `Network: offline`, and open `Sources and checks` to confirm verified dates and `Open source` links.
- **Delete & Reopen:** Test `Delete this case` on a case screen and `Delete all my data` in `Settings`, force-close, and reopen to confirm personal data and photos are wiped while theme and language remain.
