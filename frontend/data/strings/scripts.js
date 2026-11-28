// This file stores plain English templates for phone call scripts and complaint drafts.
// It exports a plain object with {placeholder} tokens filled only with user-entered facts.
// It is used by utils/scripts.js and utils/draft.js (and works in Node and React Native).

const scripts = {
  cyber1930Opener: 'Hello, I want to report an online payment fraud.',
  nch1915Opener: 'Hello, I want to report an unreturned refund from a seller.',
  amountLine: 'The disputed amount is {amount}.',
  cyberCompanyLine: 'The suspected recipient or platform is {company}.',
  nchCompanyLine: 'The order was placed with {company}.',
  referenceLine: 'The reference ID is {reference}.',
  incidentDateLine: 'The incident occurred on {date}.',
  generalFallback1: 'I need to register this formal dispute on your helpline.',
  generalFallback2: 'I have my account and transaction records ready to share.',
  cyber1930Closer:
    'Please help me record this complaint and write down the acknowledgement number. Also tell your bank. Reporting to 1930 does not replace telling your bank.',
  nchLanguagePreference: 'I would like to speak in Hindi or Gujarati.',
  nch1915Closer:
    'Please help me register this complaint with the National Consumer Helpline.',
  rbiComplaintAgainst: 'Hello, I have a complaint against {company}.',
  rbiIncidentDate: 'The problem happened on {date}.',
  rbiStatusWithRef:
    'I complained to them (reference {reference}) and I have not received a satisfactory reply.',
  rbiStatusNoRef:
    'I complained to them and I have not received a satisfactory reply.',
  rbiGuideOmbudsman: 'Please guide me on how to complain to the RBI Ombudsman.',
  toLine: 'To: {recipient}',
  cyberPortalRecipient:
    'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
  subjectRefund: 'Subject: Formal grievance regarding order',
  subjectRefundCompany:
    'Subject: Formal grievance regarding order with {company}',
  subjectFraud: 'Subject: Formal complaint regarding online payment fraud',
  subjectFraudCompany:
    'Subject: Formal complaint regarding online payment fraud involving {company}',
  subjectBank: 'Subject: Formal grievance regarding bank account or card',
  subjectBankCompany:
    'Subject: Formal grievance regarding account or card with {company}',
  subjectInsurance: 'Subject: Formal grievance regarding insurance claim',
  subjectInsuranceCompany:
    'Subject: Formal grievance regarding insurance claim with {company}',
  salutation: 'Respected Sir/Madam,',
  introRefundBoth:
    'I am submitting this grievance regarding my order with {company} for an amount of {amount}.',
  introRefundCompany:
    'I am submitting this grievance regarding my order with {company}.',
  introRefundAmount:
    'I am submitting this grievance regarding an order for an amount of {amount}.',
  introRefundPlain: 'I am submitting this formal grievance regarding my order.',
  introFraudBoth:
    'I am reporting an online payment fraud involving {company} for an amount of {amount}.',
  introFraudCompany:
    'I am reporting an online payment fraud involving {company}.',
  introFraudAmount:
    'I am reporting an online payment fraud for an amount of {amount}.',
  introFraudPlain: 'I am reporting an online payment fraud.',
  introBankBoth:
    'I am submitting this grievance regarding my account or card with {company} involving an amount of {amount}.',
  introBankCompany:
    'I am submitting this grievance regarding my account or card with {company}.',
  introBankAmount:
    'I am submitting this grievance regarding an account or card issue involving an amount of {amount}.',
  introBankPlain:
    'I am submitting this formal grievance regarding my account or card.',
  introInsuranceBoth:
    'I am submitting this grievance regarding my claim or policy with {company} for an amount of {amount}.',
  introInsuranceCompany:
    'I am submitting this grievance regarding my claim or policy with {company}.',
  introInsuranceAmount:
    'I am submitting this grievance regarding my claim or policy for an amount of {amount}.',
  introInsurancePlain:
    'I am submitting this formal grievance regarding my claim or policy.',
  draftIncidentDate: 'The incident occurred on {date}.',
  counterparty: 'Reported counterparty or recipient: {company}',
  refRefund: 'Order ID: {reference}',
  refFraud: 'Transaction ID: {reference}',
  refBank: 'Account or dispute reference: {reference}',
  refInsurance: 'Policy or claim reference: {reference}',
  detailsHeading: 'Details:',
  requestedActionHeading: 'Requested action:',
  thankYou: 'Thank you.',
};

export default scripts;
