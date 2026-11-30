// Machine-drafted. Needs review by a native speaker before release.
// This file stores Gujarati string definitions for the Medicine saver, medicine form, and near-me store card.
// It mirrors data/strings/en/medicine.js and avoids suggesting changing medicines without a doctor.

const medicineStrings = {
  medicine: {
    title: 'દવા બચત',
    safetyNotice:
      'જેનેરિક અને બ્રાન્ડેડ દવાઓમાં એક જ સોલ્ટ હોઈ શકે છે, પરંતુ તમારા ડૉક્ટર અથવા ફાર્માસિસ્ટને પૂછ્યા વિના ક્યારેય કોઈ દવા બદલશો નહીં કે બંધ કરશો નહીં.',
    spendingPrefix: 'ખર્ચ:',
    perMonthSuffix: 'દર મહિને',
    couldSavePrefix: 'તમે બચાવી શકો:',
    yearlyDiffPrefix: 'આખા વર્ષનો તફાવત:',
    emptyTitle: 'હજી કોઈ દવા ઉમેરાઈ નથી',
    emptySubtitle: 'માસિક ખર્ચનો ખાનગી હિસાબ રાખવા નિયમિત દવાઓ ઉમેરો.',
    stripsPerMonth: 'પત્તાં દર મહિને',
    possibleDiffPrefix: 'સંભવિત તફાવત:',
    refillDueInPrefix: 'ફરી લેવાનો સમય:',
    refillDueToday: 'આજે દવા લેવાનો દિવસ છે',
    refillOverduePrefix: 'દવા લેવાનો સમય વીત્યો:',
    refillDaysWord: 'દિવસમાં',
    refillAgoWord: 'દિવસ પહેલાં',
    addButton: '+ દવા ઉમેરો',
    findStoreButton: 'મારી નજીક Jan Aushadhi સ્ટોર શોધો',
    storeMapQuery: 'Jan Aushadhi Kendra',
    locationExplainTitle: 'તમારા અંદાજિત લોકેશનનો ઉપયોગ',
    locationExplainBody:
      'Dastak ફક્ત તમારી નજીકનો નકશો ખોલવા માટે ફોન પાસેથી અંદાજિત લોકેશન પૂછે છે. તમારું લોકેશન ક્યાંય સાચવવામાં કે મોકલવામાં આવતું નથી.',
    locationContinue: 'આગળ વધો',
    locationNotNow: 'અત્યારે નહીં',
    locationFallback: 'કોઈ વાંધો નહીં. અમે તમારા લોકેશન વિના નકશો ખોલીશું.',
    openWebsiteButton: 'Jan Aushadhi વેબસાઇટ ખોલો',
    checkedOnPrefix: 'સંપર્ક વિગતો ચકાસ્યાની તારીખ:',
    notCheckedWarning: 'હજી ચકાસ્યું નથી. કૃપા કરીને સત્તાવાર સાઇટ પર ખાતરી કરો.',
    mapsFailedTitle: 'મેપ એપ ખૂલી શકી નહીં',
    mapsFailedBody: 'કૃપા કરીને તમારી મેપ એપમાં Jan Aushadhi Kendra શોધો.',
  },
  medicineForm: {
    addTitle: 'દવા ઉમેરો',
    editTitle: 'દવા સુધારો',
    nameLabel: 'દવાનું નામ અને ડોઝ',
    namePlaceholder: 'દા.ત. Metformin 500 mg',
    brandPriceLabel: 'તમે ખરીદો છો તે બ્રાન્ડના એક પત્તાની કિંમત (₹)',
    brandPricePlaceholder: 'દા.ત. 120',
    genericPriceLabel: 'તમને મળેલી ઓછી કિંમત પ્રતિ પત્તું (₹, વૈકલ્પિક)',
    genericPriceHelper:
      'આ Jan Aushadhi Sugam એપમાં જુઓ અથવા તમારા ફાર્માસિસ્ટને પૂછો',
    genericPricePlaceholder: 'દા.ત. 25',
    stripsLabel: 'મહિનામાં કેટલાં પત્તાં',
    refillEveryLabel: 'કેટલા દિવસે ફરી લેવી (દિવસ)',
    lastRefillLabel: 'છેલ્લે ક્યારે લીધી હતી (વૈકલ્પિક)',
    noteLabel: 'નોંધ',
    notePlaceholder: 'દા.ત. જમ્યા પછી લેવી',
    saveButton: 'દવા સાચવો',
    cancelButton: 'રદ કરો',
    deleteButton: 'આ દવા દૂર કરો',
    deleteConfirmText: 'આ દવા તમારા ફોનમાંથી દૂર કરવી છે?',
    deleteCancel: 'રદ કરો',
    deleteConfirm: 'દૂર કરો',
  },
};

export default medicineStrings;
