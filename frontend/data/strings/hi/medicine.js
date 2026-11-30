// Machine-drafted. Needs review by a native speaker before release.
// This file stores Hindi string definitions for the Medicine saver, medicine form, and near-me store card.
// It mirrors data/strings/en/medicine.js and avoids suggesting changing medicines without a doctor.

const medicineStrings = {
  medicine: {
    title: 'दवा बचत',
    safetyNotice:
      'जेनेरिक और ब्रांडेड दवाओं में एक ही सॉल्ट हो सकता है, लेकिन अपने डॉक्टर या फार्मासिस्ट से पूछे बिना कभी कोई दवा न बदलें और न बंद करें।',
    spendingPrefix: 'खर्च:',
    perMonthSuffix: 'प्रति माह',
    couldSavePrefix: 'आप बचा सकते हैं:',
    yearlyDiffPrefix: 'साल भर का अंतर:',
    emptyTitle: 'अभी कोई दवा नहीं जोड़ी गई',
    emptySubtitle: 'मासिक खर्च का निजी हिसाब रखने के लिए नियमित दवाएं जोड़ें।',
    stripsPerMonth: 'पत्ते प्रति माह',
    possibleDiffPrefix: 'संभावित अंतर:',
    refillDueInPrefix: 'अगली दवा बाकी:',
    refillDueToday: 'आज दवा लेने का दिन है',
    refillOverduePrefix: 'दवा लेने का समय बीता:',
    refillDaysWord: 'दिन में',
    refillAgoWord: 'दिन पहले',
    addButton: '+ दवा जोड़ें',
    findStoreButton: 'मेरे पास Jan Aushadhi केंद्र खोजें',
    storeMapQuery: 'Jan Aushadhi Kendra',
    locationExplainTitle: 'आपकी अनुमानित लोकेशन का उपयोग',
    locationExplainBody:
      'Dastak आपके फोन से केवल नक्शे पर पास का स्टोर दिखाने के लिए अनुमानित लोकेशन पूछता है। आपकी लोकेशन सहेजी या कहीं भेजी नहीं जाती।',
    locationContinue: 'आगे बढ़ें',
    locationNotNow: 'अभी नहीं',
    locationFallback: 'कोई बात नहीं। हम बिना लोकेशन के नक्शा खोलेंगे।',
    openWebsiteButton: 'Jan Aushadhi वेबसाइट खोलें',
    checkedOnPrefix: 'संपर्क जानकारी की जांच तारीख:',
    notCheckedWarning: 'अभी जांच नहीं हुई। कृपया आधिकारिक साइट पर पुष्टि करें।',
    mapsFailedTitle: 'मैप ऐप नहीं खुल सका',
    mapsFailedBody: 'कृपया अपने मैप ऐप में Jan Aushadhi Kendra खोजें।',
  },
  medicineForm: {
    addTitle: 'दवा जोड़ें',
    editTitle: 'दवा संपादित करें',
    nameLabel: 'दवा का नाम और डोज़',
    namePlaceholder: 'जैसे Metformin 500 mg',
    brandPriceLabel: 'आप जो ब्रांड खरीदते हैं उसके एक पत्ते की कीमत (₹)',
    brandPricePlaceholder: 'जैसे 120',
    genericPriceLabel: 'आपको मिली कम कीमत प्रति पत्ता (₹, वैकल्पिक)',
    genericPriceHelper: 'इसे Jan Aushadhi Sugam ऐप में देखें या अपने फार्मासिस्ट से पूछें',
    genericPricePlaceholder: 'जैसे 25',
    stripsLabel: 'महीने में कितने पत्ते',
    refillEveryLabel: 'कितने दिन में फिर खरीदें (दिन)',
    lastRefillLabel: 'पिछली बार कब ली थी (वैकल्पिक)',
    noteLabel: 'नोट',
    notePlaceholder: 'जैसे खाने के बाद लें',
    saveButton: 'दवा सहेजें',
    cancelButton: 'रद्द करें',
    deleteButton: 'यह दवा हटाएं',
    deleteConfirmText: 'इस दवा को अपने फोन से हटाएं?',
    deleteCancel: 'रद्द करें',
    deleteConfirm: 'हटाएं',
  },
};

export default medicineStrings;
