# Building and Installing an Android Preview APK (Windows PowerShell)

Follow these steps from your Windows PowerShell terminal after you have finished `eas init`.

## 1. Build the Preview APK
```powershell
cd frontend
npx eas-cli login
npx eas-cli build --platform android --profile preview
```
- When EAS asks to **Generate a new Android Keystore?**, choose **Yes** so EAS manages signing safely.
- **Expect a wait:** Your first cloud build on the free tier can take 15 to 30+ minutes depending on the queue.
- **No server needed:** The preview app runs completely offline using its built-in JSON guides (`data/content/*.json`) unless you explicitly pass `EXPO_PUBLIC_API_URL` at build time.
- Once finished, EAS prints a **build URL and QR code** in PowerShell (also visible under Builds on `expo.dev`) where you can download the `.apk` file.

## 2. Install the APK on Your Android Phone
1. Open the EAS build link on your Android phone (or scan the terminal QR code) and download the `.apk`.
2. Tap the downloaded `.apk` file. If Android asks, allow **Install unknown apps** for your browser or Files app, then confirm **Install**.

## 3. What to Check on the First Real Install
- **Icon & Splash:** Verify the Dastak app icon and light/dark splash screen (`#F7F9FC` light, `#0B1320` dark).
- **Tab Bar:** Check that both `Fix` and `Find` tab icons and labels sit cleanly above 3-button or gesture navigation with zero clipping.
- **Dark Mode:** Open `Settings`, switch between `Phone setting`, `Light`, and `Dark`, and toggle your phone's dark mode to confirm everything updates cleanly.
- **Case Flow:** Type a problem on `Fix`, tap `Find the right door`, save a case, check the steps/script, and open `My cases`.
- **Contacts Picker:** Under `Find -> Open Money radar -> + Add person`, tap `Pick from contacts`, check the plain explanation card first, then test picking a contact name.
- **Near-Store Map:** Under `Find -> Medicine saver`, tap `Find a Jan Aushadhi store near me`, test location permission (or `Not now`), and confirm your maps app opens.
- **Delete All & Reopen:** In `Settings`, tap `Delete all my data`, confirm deletion, swipe-kill the app from recents, and reopen it to verify all personal data is gone while theme choice stayed.
