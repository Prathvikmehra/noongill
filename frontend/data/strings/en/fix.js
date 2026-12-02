// This file stores English string definitions for the Fix home, new case, and my cases screens.
// It exports a plain JavaScript object grouped by fix screens.
// It is imported and merged with caseDetails by data/strings.js.

const fix = {
  title: 'Fix a Problem',
  subtitle:
    'Get clear steps when payments fail, refunds delay, or fraud happens.',
  whatHappenedLabel: 'What happened?',
  whatHappenedPlaceholder: 'Tell us briefly what went wrong...',
  findRightDoor: 'Find the right door',
  fraudShortcut: {
    heading: 'Money stolen right now?',
    body: 'Call the national cyber helpline first. Even one hour matters.',
    callPrefix: 'Call',
    phoneLoading: 'Helpline loading...',
    saveDetails: 'Save the details',
  },
  newCaseButton: 'Start a New Case',
  myCasesButton: 'My cases',
  unreadableNotice:
    'Some saved data could not be read. A copy was kept on this phone.',
  saveFailedNotice:
    'We could not save your last change. Please free some space on your phone and try again.',
  openCasesSingle: 'You have 1 open case',
  openCasesManyPrefix: 'You have',
  openCasesPlural: 'open cases',
  recoveredSoFar: 'Recovered so far:',
  issues: {
    refund: 'Refund Delay',
    fraud: 'Online Fraud',
    bank: 'Bank Problem',
    insurance: 'Insurance Claim',
  },
  newCase: {
    title: 'New Problem Case',
    subtitle:
      'Enter the details of what went wrong to get your step-by-step plan.',
    selectIssue: 'Select what happened',
    pickIssueHint: 'Pick the one that fits best.',
    soundsLikePrefix: 'This sounds like:',
    changeIt: 'Change it',
    couldBePrefix: 'This could be',
    orWord: 'or',
    pickFits: 'Pick the one that fits.',
    fraudSafetyPrefix: 'If you did not make this payment yourself, call',
    fraudSafetySuffix: 'first.',
    callPrefix: 'Call',
    labels: {
      companyDefault: 'Company or Bank Name',
      companyRefund: 'Seller or app',
      companyFraud: 'Who took the money? Name, number or UPI ID, if you know',
      companyBank: 'Bank name',
      companyInsurance: 'Insurance company',
      amount: 'Amount Involved (in Rupees)',
      amountPlaceholder: 'e.g. 1,500',
      refDefault: 'Reference Number',
      refRefund: 'Order ID',
      refFraud: 'Transaction ID',
      refBank: 'Account or card, last 4 digits, or complaint number',
      refInsurance: 'Policy or claim number',
      date: 'Date it happened',
      note: 'Note',
      notePlaceholder: 'Any other detail you want to remember...',
    },
    fraudWhenTitle: 'When did it happen?',
    fraudWhenOptions: {
      hour: 'In the last hour',
      today: 'Earlier today',
      yesterday: 'Yesterday',
      earlier: 'More than 2 days ago',
    },
    saveButton: 'Save case',
    clipboardEmpty: 'Nothing to paste from your clipboard.',
  },
  dateField: {
    today: 'Today',
    yesterday: 'Yesterday',
    weekAgo: 'A week ago',
    pickDate: 'Pick a date',
    dayLabel: 'Day',
    monthLabel: 'Month',
    yearLabel: 'Year',
    dayPlaceholder: 'DD',
    monthPlaceholder: 'MM',
    yearPlaceholder: 'YYYY',
    invalidError: 'That date does not look right',
  },
  myCases: {
    title: 'My Cases',
    subtitle:
      'All your open and past problem cases saved securely on your phone.',
    loading: 'Loading saved cases...',
    dateMissing: 'Start date not recorded',
    inProgress: 'In progress',
    resolved: 'Resolved',
    emptyTitle: 'No cases saved yet',
    emptySubtitle:
      'Tap Start a New Case from the Fix screen to get step-by-step help.',
    startCase: 'Start a case',
    nextStepPrefix: 'Next step:',
    currentStepPrefix: 'Current step:',
  },
};

export default fix;
