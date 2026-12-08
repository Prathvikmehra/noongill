// Machine-drafted. Needs review by a native speaker before release.
// This file stores Hindi string definitions for the Settings, theme, language, privacy, and data wipe UI.
// It mirrors data/strings/en/settings.js using plain everyday Hindi and native language labels.

const settings = {
  title: 'सेटिंग्स और प्राइवेसी',
  subtitle:
    'सार्वजनिक जानकारी अपने आप अपडेट होती है। आपका निजी डेटा इसी फोन में रहता है।',
  themeTitle: 'थीम',
  themeOptions: {
    system: 'फोन की सेटिंग',
    light: 'हल्का (Light)',
    dark: 'गहरा (Dark)',
  },
  languageTitle: 'भाषा',
  languageOptions: {
    en: 'English',
    hi: 'हिन्दी',
    gu: 'ગુજરાતી',
  },
  languageBackendNote:
    'हिंदी और गुजराती गाइड मशीन द्वारा अनुवादित हैं। यदि कोई बात आधिकारिक वेबसाइट से अलग हो, तो आधिकारिक वेबसाइट का ही पालन करें।',
  remindersTitle: 'रिमाइंडर',
  remindersOn: 'चालू',
  remindersOff: 'बंद',
  remindersExplainTitle: 'रिमाइंडर के बारे में',
  remindersExplainBody:
    'जब किसी केस का अगला कदम आए या दवा दोबारा लेने का समय हो, तो हम सुबह 9 बजे याद दिला सकते हैं। रिमाइंडर इसी फोन में रहते हैं।',
  remindersContinue: 'आगे बढ़ें',
  remindersNotNow: 'अभी नहीं',
  remindersDenied: 'रिमाइंडर बंद हैं। आप अभी भी ऐप के अंदर अपना अगला कदम देख सकते हैं।',
  remindersOpenSettings: 'फोन सेटिंग्स खोलें',
  remindersExactNote: 'रिमाइंडर आपके फोन में रहते हैं और कुछ मिनट देरी से आ सकते हैं।',
  lockTitle: 'ऐप लॉक',
  lockOn: 'चालू',
  lockOff: 'बंद',
  lockConfirmPrompt: 'लॉक चालू करने के लिए पुष्टि करें कि यह आप हैं',
  lockNoHardware:
    'आपके फोन में कोई स्क्रीन लॉक सेट नहीं है। पहले अपने फोन की सेटिंग्स में एक लॉक लगाएं।',
  lockOpenSettings: 'फोन सेटिंग्स खोलें',
  lockScreenBody: 'आपके केस और रिकॉर्ड निजी हैं।',
  lockUnlockButton: 'अनलॉक करें',
  lockPrompt: 'Dastak अनलॉक करें',
  lockCancel: 'रद्द करें',
  lockFailed: 'वह काम नहीं कर पाया। फिर कोशिश करें।',
  lockDisabledPhone:
    'आपके फोन का स्क्रीन लॉक बंद है, इसलिए Dastak यह नहीं जांच सकता कि यह आप हैं।',
  lockContinueWithout: 'बिना लॉक के आगे बढ़ें',
  aboutAndSupportTitle: 'ऐप जानकारी और सहायता',
  aboutBody:
    'Dastak भारतीय परिवारों को शिकायतें सुलझाने और अपना पैसा वापस पाने में मदद करता है।',
  copyDebugButton: 'डीबग जानकारी कॉपी करें',
  textLabButton: 'टेक्स्ट लेआउट जांच (डेवलपर)',
  debugVersion: 'ऐप वर्जन',
  debugContent: 'सामग्री',
  debugLanguage: 'भाषा',
  debugTheme: 'थीम',
  debugReminders: 'रिमाइंडर',
  debugLock: 'ऐप लॉक',
  debugCounts: 'सहेजे गए रिकॉर्ड',
  debugCases: 'केस',
  debugPeople: 'सदस्य',
  debugMedicines: 'दवाइयां',
  debugMoney: 'पैसे के रिकॉर्ड',
  debugLogs: 'हाल की चेतावनियां',
  debugUnreadable: 'न पढ़ी जा सकने वाली कॉपियां',
  debugNoLogs: 'कोई नहीं',
  debugNetwork: 'नेटवर्क',
  networkOnline: 'ऑनलाइन',
  networkOffline: 'ऑफलाइन',
  networkUnknown: 'अज्ञात',
  offlineNote: 'आप ऑफलाइन हैं। Dastak इस फोन में सहेजे गए गाइड उपयोग कर रहा है।',
  privacyTitle: 'आपकी प्राइवेसी',
  privacyBody:
    'यह ऐप अपडेटेड हेल्पलाइन और गाइड जांचने के लिए सर्वर से जुड़ता है; सर्वर केवल फोन का IP पता देखता है (किसी भी वेबसाइट की तरह), लेकिन आपके केस, खोज, दवाइयों या परिवार की कोई जानकारी नहीं जाती; सारा निजी डेटा फोन में ही रहता है। कॉन्टैक्ट्स केवल तभी पढ़े जाते हैं जब आप कॉन्टैक्ट्स से चुनें दबाते हैं और केवल आपका चुना नाम सहेजा जाता है। लोकेशन केवल पास का स्टोर खोजने पर उपयोग होती है, कहीं सहेजी या भेजी नहीं जाती। क्लिपबोर्ड केवल तभी पढ़ा जाता है जब आप पेस्ट करें दबाते हैं। डीबग जानकारी में कोई नाम, रकम या नोट नहीं होता। केस में जोड़ी गई फोटो इसी फोन में Dastak के निजी स्टोरेज में रहती हैं। वे कहीं नहीं भेजी जातीं।',
  updateInfo: 'जानकारी पिछली बार अपडेट हुई:',
  notLoadedYet: 'जानकारी पिछली बार अपडेट हुई: अभी लोड नहीं हुई',
  sourceInternet: 'इंटरनेट से',
  sourceSaved: 'इस फोन में सहेजी गई',
  sourceBundled: 'ऐप में पहले से मौजूद',
  deleteTitle: 'मेरा सारा डेटा हटाएं',
  deleteBody:
    'इस फोन से आपके सहेजे हुए केस, परिवार के सदस्य, पैसे की जांच, दवाइयां और सहेजे गए गाइड हटा देता है। आपकी थीम और भाषा की पसंद बनी रहती है।',
  deleteButton: 'मेरा सारा डेटा हटाएं',
  deleteConfirmText:
    'इस फोन से अपने सभी केस, सदस्य, पैसे और दवाइयों के रिकॉर्ड हटा दें? यह वापस नहीं आएगा।',
  deleteCancel: 'रद्द करें',
  deleteConfirm: 'सब हटाएं',
  deleteSuccess: 'आपका सारा डेटा हटा दिया गया।',
  deleteError: 'सब कुछ हट नहीं पाया। कृपया फिर कोशिश करें।',
  sourcesTitle: 'स्रोत और जांच',
  sourcesButton: 'स्रोत और जांच',
  sourcesIntro:
    'हम हेल्पलाइन और वेबसाइट की जांच आधिकारिक स्रोतों से करते हैं। जिन पर अभी जांच नहीं हुई लिखा है वे पुरानी हो सकती हैं।',
  sourcesSummary: '{m} में से {n} की जांच हो चुकी है',
  sourcesUnchecked: '{n} की अभी जांच नहीं हुई',
  sourcesPhone: 'फोन',
  sourcesWebsite: 'वेबसाइट',
  sourcesCheckedOn: 'जांच की तारीख:',
  sourcesNotChecked: 'अभी जांच नहीं हुई। कृपया आधिकारिक साइट पर पुष्टि करें।',
  sourcesOpenBtn: 'स्रोत खोलें',
};

export default settings;
