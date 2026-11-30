// This file stores English string definitions for the Find tab, money radar, place guide, and add person screens.
// It exports a plain JavaScript object merged into data/strings.js.
// Keeping every string here ensures Hindi and Gujarati translations stay aligned cleanly.

const find = {
  title: 'Find What You Are Owed',
  subtitle: 'Track searches for forgotten money and private medicine spending.',
  moneyButton: 'Open Money radar',
  medicineButton: 'Open Medicine saver',
  radarCardTitle: 'Money radar',
  radarCheckedPrefix: 'Checked',
  radarOfWord: 'of',
  radarPlacesWord: 'places',
  radarFoundPrefix: 'Found so far',
  radarReceivedPrefix: 'Received',
  radarLoading: 'Loading place coverage...',
  medicineCardTitle: 'Medicine saver',
  medicineCardSubtitle: 'Keep a private log of household medicine spending.',
  money: {
    title: 'Money radar',
    subtitle: 'Track where each family member has checked for forgotten money.',
    safetyTipTitle: 'Safety tip',
    addPersonChip: '+ Add person',
    removeButton: 'Remove this person',
    removePrefix: 'Remove',
    removeSuffix:
      'Their money records and medicines will be deleted from this phone.',
    removeCancel: 'Cancel',
    removeConfirm: 'Remove',
    passedSympathy:
      'We are sorry for your loss. There is no hurry. You can check one place at a time.',
    passedNote:
      "Claiming usually needs a death certificate and proof that you are the nominee or legal heir. Check each place's rules.",
    loading: 'Loading official places...',
    notLoadedYet: 'Places not loaded yet',
    statuses: {
      notChecked: 'Not checked yet',
      nothing: 'Checked, found nothing',
      found: 'Found money',
      claimStarted: 'Claim started',
      received: 'Money received',
    },
  },
  place: {
    title: 'Place Details',
    coversTitle: 'What it covers',
    keepReadyTitle: 'What to keep ready',
    howToSearchTitle: 'How to search',
    howToClaimTitle: 'How to claim',
    openOfficialSite: 'Open official site',
    checkedOnPrefix: 'Contact details checked on',
    notCheckedWarning: 'Not checked yet. Please confirm on the official site.',
    statusTitle: 'Your status',
    amountLabel: 'Amount (in Rupees)',
    amountPlaceholder: 'e.g. 1,50,000',
    noteLabel: 'Note',
    notePlaceholder: 'e.g. Branch name or reference number...',
    saveButton: 'Save update',
    savedMessage: 'Saved',
    notLoaded: 'Place details not loaded yet.',
  },
  person: {
    title: 'Add person',
    subtitle: 'Keep only a name to track checks for a family member.',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Father or Mother',
    relationTitle: 'Relationship',
    relations: {
      me: 'Me',
      parent: 'Parent',
      spouse: 'Spouse',
      passed: 'Someone who has passed away',
      other: 'Other',
    },
    pickContacts: 'Pick from contacts',
    permissionExplainTitle: 'Reading contacts',
    permissionExplainBody:
      'Dastak reads contacts only when you tap Pick from contacts, and keeps only the name you choose.',
    permissionAllow: 'Allow and pick',
    permissionCancel: 'Not now',
    permissionDenied: 'No problem. You can type the name instead.',
    pickFailed: 'Could not open contacts. You can type the name instead.',
    saveButton: 'Save person',
  },
};

export default find;
