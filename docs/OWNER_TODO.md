# Owner Checklist (Before Public / Store Release)

Only the repository owner can complete these items. Code and offline guides already work without them unless noted.

## 1. App Identity, Branding, and License
- **Confirm `android.package`**: Check `"package": "com.prathvikmehra.dastak"` in `frontend/app.json` before the first Google Play release (Play Console never lets you change it later).
- **Replace placeholder artwork**: Replace the placeholder PNGs in `frontend/assets/` (`icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `android-icon-monochrome.png`, `splash-icon.png`, `splash-icon-dark.png`, `favicon.png`) and prepare Play Store feature/screenshot graphics.
- **Decide a `LICENSE` file**: The repo has no `LICENSE` file yet. Plain summary: **MIT** lets anyone reuse the code (with attribution); **no license** means all rights reserved.

## 2. Native-Speaker Translation Review ([TRANSLATION_REVIEW.md](TRANSLATION_REVIEW.md))
- Have a native speaker review every machine-drafted Hindi and Gujarati file:
  - `frontend/data/strings/hi/`: `common.js`, `fix.js`, `caseDetails.js`, `find.js`, `medicine.js`, `settings.js`, `scripts.js`, `reminders.js`.
  - `frontend/data/strings/gu/`: `common.js`, `fix.js`, `caseDetails.js`, `find.js`, `medicine.js`, `settings.js`, `scripts.js`, `reminders.js`.
  - `backend/content/ladders.json` (`title`, `evidence[]`, `steps[].who`, `steps[].how`) and `backend/content/places.json` (`safetyTip`, `name`, `covers`, `keepReady[]`, `howToSearch[]`, `howToClaim[]`).
  - `backend/content/contacts.json` (plain English; `hours`, `languages`, `note` are hidden in UI and `name` goes into English drafts).
- Decide native transliteration vs keeping Latin acronyms for **UPI**, **OTP**, **RBI**, and **UDGAM** in Hindi and Gujarati.

## 3. Verify Unchecked Official Contacts (`backend/content/contacts.json`)
After checking each official page, set `verifiedOn` (`"YYYY-MM-DD"`) and `verifiedAgainst` (`"https://..."`), then run `npm run sync-content` and `npm run check-content` in `frontend/`:
- **IRDAI Bima Bharosa** (`website`): `https://bimabharosa.irdai.gov.in` — check portal URL and complaint details.
- **Council for Insurance Ombudsmen** (`website`): `https://cioins.co.in` — check ombudsman portal URL.
- **RBI UDGAM** (`website`): `https://udgam.rbi.org.in` — check portal URL and search steps.
- **MF Central (MITRA)** (`website`): `https://www.mfcentral.com` — check unclaimed dividend/redemption link.
- **IEPF Authority** (`website`): `https://www.iepf.gov.in` — check IEPF search and Form IEPF-5 URLs.
- **EPFO Member Portal** (`website`): `https://unifiedportal-mem.epfindia.gov.in` — check member portal URL.
- **Department of Posts** (`phone`/`website`: `null`, `note`: Head Post Office guidance) — confirm official India Post URL.
- **Pradhan Mantri Bhartiya Janaushadhi** (`website`): `https://janaushadhi.gov.in` — check portal and Kendra locator URL.

## 4. Backend, Built APK Permissions, Privacy Policy, and Devices
- **Backend hosting & TLS**: Choose where to host `backend/` behind HTTPS/TLS and set `EXPO_PUBLIC_API_URL` for builds (optional; the app already works offline from bundled JSON).
- **Inspect real APK permissions** (Android SDK tools in Windows PowerShell) and update [docs/PRIVACY.md](PRIVACY.md) if they differ:
  ```powershell
  & "$env:LOCALAPPDATA\Android\Sdk\build-tools\<version>\aapt2.exe" dump permissions path\to\dastak.apk
  & "$env:LOCALAPPDATA\Android\Sdk\cmdline-tools\latest\bin\apkanalyzer.bat" manifest print path\to\dastak.apk
  ```
- **Privacy policy & Play rules**: Review [docs/PRIVACY.md](PRIVACY.md), remove the DRAFT label, host it at a public HTTPS URL, and check Google Play's current requirements on the official Play Console Help pages.
- **Dev/CLI audit updates**: Re-run `npm audit` periodically in `frontend/` and `backend/` and upgrade when Expo/Jest publish non-breaking updates to `glob`/`minimatch` (never run `npm audit fix --force` blindly).
- **Device & TalkBack testing ([docs/PREVIEW_BUILD.md](PREVIEW_BUILD.md))**: Test the preview `.apk` on at least two real Android phones (3-button nav, gesture nav, 2 GB RAM if available), and turn on Android TalkBack to walk through a full fraud flow (`UrgentBanner` Call 1930 button, checklist, and resolution) as well as Fix, Find, Lock, and Settings.
