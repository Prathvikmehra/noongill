// Machine-drafted. Needs review by a native speaker before release.
// Spoken phone script lines are Gujarati with {placeholder} tokens; formal complaint drafts stay English.
// Official Indian helplines and portals accept formal English letters alongside Gujarati calls.

const scripts = {
  cyber1930Opener: 'નમસ્તે, મારે એક ઓનલાઇન પેમેન્ટ છેતરપિંડીની ફરિયાદ નોંધાવવી છે.',
  nch1915Opener: 'નમસ્તે, મારે એક વિક્રેતા પાસેથી રિફંડ ન મળ્યાની ફરિયાદ કરવી છે.',
  amountLine: 'વિવાદિત રકમ {amount} છે.',
  cyberCompanyLine: 'શંકાસ્પદ મેળવનાર અથવા પ્લેટફોર્મ {company} છે.',
  nchCompanyLine: 'ઓર્ડર {company} પાસેથી કરવામાં આવ્યો હતો.',
  referenceLine: 'રેફરન્સ ID {reference} છે.',
  incidentDateLine: 'આ ઘટના {date} ના રોજ બની હતી.',
  cyber1930Closer:
    'કૃપા કરીને મારી આ ફરિયાદ નોંધવામાં મદદ કરો અને ફરિયાદ નંબર લખાવો. તમારી બેંકને પણ જરૂર જણાવો. 1930 પર રિપોર્ટ કરવો એ બેંકને જણાવવાથી અલગ છે.',
  nchLanguagePreference: 'મારે ગુજરાતીમાં વાત કરવી છે.',
  nch1915Closer:
    'કૃપા કરીને National Consumer Helpline માં મારી આ ફરિયાદ નોંધવામાં મદદ કરો.',
  rbiComplaintAgainst: 'નમસ્તે, મારે {company} સામે એક ફરિયાદ કરવી છે.',
  rbiIncidentDate: 'આ સમસ્યા {date} ના રોજ બની હતી.',
  rbiStatusWithRef:
    'મેં તેમને ફરિયાદ કરી હતી (રેફરન્સ {reference}), પરંતુ મને સંતોષકારક જવાબ મળ્યો નથી.',
  rbiStatusNoRef: 'મેં તેમને ફરિયાદ કરી હતી, પરંતુ મને સંતોષકારક જવાબ મળ્યો નથી.',
  rbiGuideOmbudsman: 'કૃપા કરીને મને જણાવો કે RBI Ombudsman ને ફરિયાદ કેવી રીતે કરવી.',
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
