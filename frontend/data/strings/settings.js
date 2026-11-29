// This file stores string definitions for the Settings and Privacy screen.
// It exports a plain JavaScript object for settings strings.
// It is imported and merged by data/strings.js.

const settings = {
  title: 'Settings & Privacy',
  subtitle:
    'Public guidance updates automatically. Your personal data stays on this device.',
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
};

export default settings;
