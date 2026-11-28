// This file stores string definitions for the Find tab, money guide, and medicine tracker.
// It exports a plain JavaScript object for find screens.
// It is imported and merged by data/strings.js.

const find = {
  title: 'Find What You Are Owed',
  subtitle: 'Search for forgotten money and track household medicine expenses.',
  moneyButton: 'Check Unclaimed Money',
  medicineButton: 'Track Medicine Spending',
  money: {
    title: 'Unclaimed Money Guide',
    subtitle:
      'Find forgotten bank accounts, matured insurance, PF, and shares.',
    safetyTipTitle: 'SAFETY TIP',
    portalsTitle: 'Official Portals',
    loading: 'Loading official portals...',
    notLoadedYet: 'Portals not loaded yet',
    personLabel: 'Family Member Name',
    personPlaceholder: 'e.g. Ramesh Sharma',
    searchButton: 'Track Claims for Person',
  },
  medicine: {
    title: 'Medicine Spending Tracker',
    subtitle: 'Keep a private log of monthly pharmacy and medical expenses.',
    medicineLabel: 'Medicine or Pharmacy Name',
    medicinePlaceholder: 'e.g. Monthly BP medication',
    costLabel: 'Monthly Cost (in Rupees)',
    costPlaceholder: 'e.g. 450',
    addButton: 'Add Expense Entry',
  },
};

export default find;
