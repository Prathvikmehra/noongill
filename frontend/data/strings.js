// This file stores all user-facing text strings in the application in one central place.
// It uses a nested JavaScript object and exports a lookup function t(path).
// It is used by all screens and components so translations can be easily added later.

const strings = {
  common: {
    appName: 'Dastak',
    settings: 'Settings',
    back: 'Back',
  },
  tabs: {
    fix: 'Fix',
    find: 'Find',
  },
  fix: {
    title: 'Fix a Problem',
    subtitle:
      'Get clear steps when payments fail, refunds delay, or fraud happens.',
    newCaseButton: 'Start a New Case',
    myCasesButton: 'View My Saved Cases',
  },
  newCase: {
    title: 'New Problem Case',
    subtitle:
      'Enter the details of what went wrong to get your step-by-step plan.',
    companyLabel: 'Company or Bank Name',
    companyPlaceholder: 'e.g. State Bank of India, Amazon',
    amountLabel: 'Amount Involved (in Rupees)',
    amountPlaceholder: 'e.g. 1500',
    dateLabel: 'Date of Incident (YYYY-MM-DD)',
    datePlaceholder: 'YYYY-MM-DD',
    createButton: 'Generate Action Plan',
  },
  caseDetails: {
    title: 'Action Plan',
    subtitle: 'Follow these steps in order to resolve your complaint.',
    escalationTitle: 'Escalation Ladder',
    scriptTitle: 'What to Say on the Phone',
  },
  myCases: {
    title: 'My Saved Cases',
    subtitle:
      'All your open and past problem cases saved securely on your phone.',
    empty: 'No cases saved yet. Tap Start a New Case from the Fix screen.',
  },
  find: {
    title: 'Find What You Are Owed',
    subtitle:
      'Search for forgotten money and track household medicine expenses.',
    moneyButton: 'Check Unclaimed Money',
    medicineButton: 'Track Medicine Spending',
  },
  money: {
    title: 'Unclaimed Money Guide',
    subtitle:
      'Find forgotten bank accounts, matured insurance, PF, and shares.',
    personLabel: 'Family Member Name',
    personPlaceholder: 'e.g. Ramesh Sharma',
    searchButton: 'Track Claims for Person',
  },
  medicine: {
    title: 'Medicine Spending Tracker',
    subtitle: 'Keep a private log of monthly pharmacy and medical expenses.',
    medicineLabel: 'Medicine or Pharmacy Name',
    medicinePlaceholder: 'e.g. Monthly BP medication',
    costLabel: 'Monthly Cost (in Rupees)',
    costPlaceholder: 'e.g. 450',
    addButton: 'Add Expense Entry',
  },
  settings: {
    title: 'Settings & Privacy',
    subtitle:
      'Public guidance updates automatically. Your personal data stays on this device.',
    aboutTitle: 'About Dastak',
    aboutBody:
      'Dastak helps Indian households resolve disputes and recover money.',
    privacyTitle: 'Your Privacy',
    privacyBody:
      "The app contacts the server to check for updated helplines and guides; the server sees the phone's IP address (like any website) but receives zero information about cases, searches, medicines or people; all personal data stays on the phone.",
    updateInfo: 'Information last updated:',
    sourceInternet: 'from the internet',
    sourceSaved: 'saved on this phone',
    sourceBundled: 'built into the app',
  },
};

// t looks up a nested string using a dot-separated path like 'fix.title'
export function t(path) {
  const keys = path.split('.');
  let current = strings;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return path; // Fallback to key path if string is missing
    }
  }
  return current;
}

export default strings;
