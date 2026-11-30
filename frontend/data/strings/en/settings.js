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
  languageBackendNote: 'Some guides are still in English only.',
  aboutTitle: 'About Dastak',
  aboutBody:
    'Dastak helps Indian households resolve disputes and recover money.',
  privacyTitle: 'Your Privacy',
  privacyBody:
    "The app contacts the server to check for updated helplines and guides; the server sees the phone's IP address (like any website) but receives zero information about cases, searches, medicines or people; all personal data stays on the phone. Contacts are read only when you tap Pick from contacts; the app keeps only the name you choose. Location is used only when you tap Find a store near me. It is not saved and not sent anywhere.",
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
};

export default settings;
