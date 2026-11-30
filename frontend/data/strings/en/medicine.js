// This file stores English string definitions for the Medicine saver, medicine form, and near-me store card.
// It avoids words like substitute/replace so the app never recommends switching a medicine.
// It is imported and merged under find by data/strings.js.

const medicineStrings = {
  medicine: {
    title: 'Medicine saver',
    safetyNotice:
      'Generic and brand medicines can contain the same salt, but never change or stop a medicine without asking your doctor or pharmacist first.',
    spendingPrefix: 'Spending',
    perMonthSuffix: 'a month',
    couldSavePrefix: 'You could save',
    yearlyDiffPrefix: 'Difference across the year:',
    emptyTitle: 'No medicines added yet',
    emptySubtitle: 'Add regular medicines to track monthly spending privately.',
    stripsPerMonth: 'strips a month',
    possibleDiffPrefix: 'Possible difference:',
    refillDueInPrefix: 'Refill due in',
    refillDueToday: 'Refill due today',
    refillOverduePrefix: 'Refill was due',
    refillDaysWord: 'days',
    refillAgoWord: 'days ago',
    addButton: '+ Add medicine',
    findStoreButton: 'Find a Jan Aushadhi store near me',
    storeMapQuery: 'Jan Aushadhi Kendra',
    locationExplainTitle: 'Using your approximate location',
    locationExplainBody:
      'Dastak asks your phone for your approximate location only to open the map near you. Your location is not saved and not sent anywhere.',
    locationContinue: 'Continue',
    locationNotNow: 'Not now',
    locationFallback: 'No problem. We will open the map without your location.',
    openWebsiteButton: 'Open Jan Aushadhi website',
    checkedOnPrefix: 'Contact details checked on',
    notCheckedWarning: 'Not checked yet. Please confirm on the official site.',
    mapsFailedTitle: 'Could not open map app',
    mapsFailedBody: 'Please search for Jan Aushadhi Kendra in your map app.',
  },
  medicineForm: {
    addTitle: 'Add medicine',
    editTitle: 'Edit medicine',
    nameLabel: 'Medicine name and dosage',
    namePlaceholder: 'e.g. Metformin 500 mg',
    brandPriceLabel: 'Price per strip of the brand you buy (₹)',
    brandPricePlaceholder: 'e.g. 120',
    genericPriceLabel: 'Lower price you found per strip (₹, optional)',
    genericPriceHelper:
      'Look this up in the Jan Aushadhi Sugam app or ask your pharmacist',
    genericPricePlaceholder: 'e.g. 25',
    stripsLabel: 'Strips per month',
    refillEveryLabel: 'Refill every (days)',
    lastRefillLabel: 'Last refill date (optional)',
    noteLabel: 'Note',
    notePlaceholder: 'e.g. Take after meals',
    saveButton: 'Save medicine',
    cancelButton: 'Cancel',
    deleteButton: 'Delete this medicine',
    deleteConfirmText: 'Delete this medicine from your phone?',
    deleteCancel: 'Cancel',
    deleteConfirm: 'Delete',
  },
};

export default medicineStrings;
