// This file stores English strings for local 9 AM notifications about cases, medicines, and money.
// It exports a plain JavaScript object merged under reminders by data/strings.js.
// Used by utils/reminderPlan.js and RemindersSync.jsx so notifications match the active language.

const reminders = {
  channelName: 'Reminders',
  caseTitle: 'Next step: {company}',
  caseTitlePlain: 'Next step for your case',
  medicineTitle: 'Refill due: {name}',
  medicineBody: 'Time to refill {name}.',
  moneyTitle: 'Check again: {place}',
  moneyBody: 'Reminder to check your unclaimed money status.',
};

export default reminders;
