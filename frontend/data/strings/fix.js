// This file stores string definitions for the Fix workflow: new case, details, and case lists.
// It exports a plain JavaScript object grouped by fix screens.
// It is imported and merged by data/strings.js.

const fix = {
  title: 'Fix a Problem',
  subtitle:
    'Get clear steps when payments fail, refunds delay, or fraud happens.',
  whatHappenedLabel: 'What happened?',
  whatHappenedPlaceholder: 'Tell us briefly what went wrong...',
  newCaseButton: 'Start a New Case',
  myCasesButton: 'My cases',
  openCasesSingle: 'You have 1 open case',
  openCasesPlural: 'open cases',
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
  },
  dateField: {
    today: 'Today',
    yesterday: 'Yesterday',
    weekAgo: 'A week ago',
    pickDate: 'Pick a date',
    dayLabel: 'Day',
    monthLabel: 'Month',
    yearLabel: 'Year',
    invalidError: 'That date does not look right',
  },
  caseDetails: {
    title: 'Action Plan',
    dayCount: 'Day',
    dayOfYourCase: 'of your case',
    doThisNow: 'Do this now',
    nextStepIn: 'Next step in',
    days: 'days',
    lastStep: 'This is the last step',
    escalationTitle: 'Escalation Ladder',
    evidenceTitle: 'Evidence checklist',
    evidenceReady: 'ready',
    timelineDone: 'Done',
    timelineNow: 'Now',
    timelineUpcoming: 'Upcoming',
  },
  myCases: {
    title: 'My Cases',
    subtitle:
      'All your open and past problem cases saved securely on your phone.',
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
