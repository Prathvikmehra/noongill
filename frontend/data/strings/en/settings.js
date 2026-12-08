// This file stores English string definitions for the Settings, theme, language, privacy, and data wipe UI.
// It exports a plain JavaScript object merged into data/strings.js.
// Keeping strings here keeps every message aligned across English, Hindi, and Gujarati.

const settings = {
  title: 'Settings & Privacy',
  subtitle:
    'Public guidance updates automatically. Your personal data stays on this device.',
  themeTitle: 'Theme',
  themeOptions: {
    system: 'Phone setting',
    light: 'Light',
    dark: 'Dark',
  },
  languageTitle: 'Language',
  languageOptions: {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
  },
  languageBackendNote:
    'Hindi and Gujarati guides are machine-translated. If anything differs from the official site, follow the official site.',
  remindersTitle: 'Reminders',
  remindersOn: 'On',
  remindersOff: 'Off',
  remindersExplainTitle: 'About reminders',
  remindersExplainBody:
    'We can remind you at 9 in the morning on the day a case moves to its next step, and when a medicine refill is due. Reminders stay on this phone.',
  remindersContinue: 'Continue',
  remindersNotNow: 'Not now',
  remindersDenied:
    'Reminders are off. You can still see your next step inside the app.',
  remindersOpenSettings: 'Open phone settings',
  remindersExactNote:
    'Reminders stay on your phone and may arrive a few minutes late.',
  lockTitle: 'App lock',
  lockOn: 'On',
  lockOff: 'Off',
  lockConfirmPrompt: 'Confirm it is you to turn on the lock',
  lockNoHardware:
    "Your phone has no screen lock set up. Set one in your phone's settings first.",
  lockOpenSettings: 'Open phone settings',
  lockScreenBody: 'Your cases and records are private.',
  lockUnlockButton: 'Unlock',
  lockPrompt: 'Unlock Dastak',
  lockCancel: 'Cancel',
  lockFailed: 'That did not work. Try again.',
  lockDisabledPhone:
    "Your phone's screen lock is off, so Dastak cannot check it is you.",
  lockContinueWithout: 'Continue without lock',
  aboutAndSupportTitle: 'About and support',
  aboutBody:
    'Dastak helps Indian households resolve disputes and recover money.',
  copyDebugButton: 'Copy debug info',
  textLabButton: 'Text layout test (developers)',
  debugVersion: 'App version',
  debugContent: 'Content',
  debugLanguage: 'Language',
  debugTheme: 'Theme',
  debugReminders: 'Reminders',
  debugLock: 'App lock',
  debugCounts: 'Saved items',
  debugCases: 'cases',
  debugPeople: 'people',
  debugMedicines: 'medicines',
  debugMoney: 'money records',
  debugLogs: 'Recent warnings',
  debugUnreadable: 'Unreadable backups',
  debugNoLogs: 'None',
  debugNetwork: 'Network',
  networkOnline: 'online',
  networkOffline: 'offline',
  networkUnknown: 'unknown',
  offlineNote:
    'You are offline. Dastak is using the guides saved on this phone.',
  privacyTitle: 'Your Privacy',
  privacyBody:
    "The app contacts the server to check for updated helplines and guides; the server sees the phone's IP address (like any website) but receives zero information about cases, searches, medicines or people; all personal data stays on the phone. Contacts are read only when you tap Pick from contacts; the app keeps only the name you choose. Location is used only when you tap Find a store near me. It is not saved and not sent anywhere. Your clipboard is read only when you tap Paste. Debug info contains no names, amounts or notes. Photos you add to a case stay on this phone, in Dastak's private storage. They are not sent anywhere.",
  updateInfo: 'Information last updated:',
  notLoadedYet: 'Information last updated: not loaded yet',
  sourceInternet: 'from the internet',
  sourceSaved: 'saved on this phone',
  sourceBundled: 'built into the app',
  deleteTitle: 'Delete all my data',
  deleteBody:
    'Removes your saved cases, family members, money checks, medicines, and saved guide copies from this phone. Keeps your theme and language choices.',
  deleteButton: 'Delete all my data',
  deleteConfirmText:
    'Delete all your cases, people, money records and medicines from this phone? This cannot be undone.',
  deleteCancel: 'Cancel',
  deleteConfirm: 'Delete everything',
  deleteSuccess: 'All your data was deleted.',
  deleteError: 'We could not delete everything. Please try again.',
  sourcesTitle: 'Sources and checks',
  sourcesButton: 'Sources and checks',
  sourcesIntro:
    'We check helplines and websites against official sources. Items marked not checked yet may be out of date.',
  sourcesSummary: '{n} of {m} checked',
  sourcesUnchecked: '{n} not checked yet',
  sourcesPhone: 'Phone',
  sourcesWebsite: 'Website',
  sourcesCheckedOn: 'Checked on',
  sourcesNotChecked: 'Not checked yet. Please confirm on the official site.',
  sourcesOpenBtn: 'Open source',
};

export default settings;
