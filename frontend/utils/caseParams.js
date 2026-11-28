// This file parses route params for NewCaseScreen and chooses the calm guidance strip mode.
// Keeping this pure JavaScript makes route parameter rules easy for a student to read and test.
// It exports ISSUE_SUFFIX, parseNewCaseParams, and getNewCaseStripMode for new-case.jsx.

export const ISSUE_SUFFIX = {
  refund: 'Refund',
  fraud: 'Fraud',
  bank: 'Bank',
  insurance: 'Insurance',
};

const FRAUD_WHEN = ['hour', 'today', 'yesterday', 'earlier'];
const strParam = (val) => (typeof val === 'string' ? val : '');

export function parseNewCaseParams(params) {
  const issueParam = strParam(params?.issue);
  const noteParam = strParam(params?.note);
  const fraudWhenParam = strParam(params?.fraudWhen);
  const suggestList = strParam(params?.suggest)
    .split(',')
    .filter((key) => Boolean(ISSUE_SUFFIX[key]))
    .slice(0, 2);

  return {
    issueParam,
    noteParam,
    fraudWhenParam,
    suggestList,
    initialForm: {
      issue: ISSUE_SUFFIX[issueParam] ? issueParam : '',
      company: '',
      amount: '',
      reference: '',
      incidentDate: '',
      fraudWhen: FRAUD_WHEN.includes(fraudWhenParam) ? fraudWhenParam : '',
      note: noteParam,
    },
  };
}

export function getNewCaseStripMode({
  issueParam,
  fraudWhenParam,
  suggestList,
  noteParam,
  currentIssue,
  dismissGuess,
}) {
  if (suggestList.length === 2) return 'suggest';
  if (
    ISSUE_SUFFIX[issueParam] &&
    !fraudWhenParam &&
    !dismissGuess &&
    currentIssue === issueParam
  ) {
    return 'guess';
  }
  if (
    !issueParam &&
    suggestList.length === 0 &&
    noteParam.trim() &&
    !currentIssue
  ) {
    return 'unmatched';
  }
  return '';
}
