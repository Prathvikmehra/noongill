// Machine-drafted. Needs review by a native speaker before release.
// Spoken phone script lines are Hindi with {placeholder} tokens; formal complaint drafts stay English.
// Official Indian helplines and portals accept formal English letters alongside Hindi calls.

const scripts = {
  cyber1930Opener: 'नमस्ते, मुझे एक ऑनलाइन पेमेंट ठगी की रिपोर्ट करनी है।',
  nch1915Opener: 'नमस्ते, मुझे एक विक्रेता से रिफंड न मिलने की शिकायत करनी है।',
  amountLine: 'विवादित रकम {amount} है।',
  cyberCompanyLine: 'संदिग्ध प्राप्तकर्ता या प्लेटफॉर्म {company} है।',
  nchCompanyLine: 'ऑर्डर {company} के साथ किया गया था।',
  referenceLine: 'रेफरेंस ID {reference} है।',
  incidentDateLine: 'यह घटना {date} को हुई थी।',
  cyber1930Closer:
    'कृपया मेरी यह शिकायत दर्ज करने में मदद करें और मुझे कम्प्लेंट नंबर नोट करा दें। अपने बैंक को भी जरूर बताएं। 1930 पर रिपोर्ट करना बैंक को बताने से अलग है।',
  nchLanguagePreference: 'मैं हिन्दी में बात करना चाहता/चाहती हूँ।',
  nch1915Closer:
    'कृपया National Consumer Helpline में मेरी यह शिकायत दर्ज करने में मदद करें।',
  rbiComplaintAgainst: 'नमस्ते, मुझे {company} के खिलाफ एक शिकायत करनी है।',
  rbiIncidentDate: 'यह समस्या {date} को हुई थी।',
  rbiStatusWithRef:
    'मैंने उनसे शिकायत की थी (रेफरेंस {reference}), लेकिन मुझे संतोषजनक जवाब नहीं मिला है।',
  rbiStatusNoRef: 'मैंने उनसे शिकायत की थी, लेकिन मुझे संतोषजनक जवाब नहीं मिला है।',
  rbiGuideOmbudsman: 'कृपया मुझे बताएं कि RBI Ombudsman को शिकायत कैसे करनी है।',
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
