// This component keeps phone notifications synced with cases, medicines, money, and language.
// It runs one useEffect calling syncReminders(planReminders(...)) or cancelAllReminders() when off.
// Mounted in app/_layout.jsx so every save, resolve, delete, or language change updates reminders.

import { useEffect } from 'react';
import { t } from '../data/strings';
import { useCases } from '../utils/CasesContext';
import { useMedicines } from '../utils/MedicineContext';
import { useMoney } from '../utils/MoneyContext';
import { useLanguage } from '../utils/LanguageContext';
import { useReminders } from '../utils/RemindersContext';
import useContent from '../utils/useContent';
import { todayText } from '../utils/dates';
import { planReminders } from '../utils/reminderPlan';
import { cancelAllReminders, syncReminders } from '../utils/reminders';

export default function RemindersSync() {
  const { cases, loaded: casesLoaded } = useCases();
  const { medicines, loaded: medLoaded } = useMedicines();
  const { records, loaded: moneyLoaded } = useMoney();
  const { language, loaded: langLoaded } = useLanguage();
  const { enabled, loaded: remLoaded } = useReminders();
  const { items: ladders } = useContent('ladders');
  const { items: places } = useContent('places');

  const ready =
    casesLoaded && medLoaded && moneyLoaded && langLoaded && remLoaded;

  useEffect(() => {
    if (!ready) return;
    if (!enabled) {
      cancelAllReminders();
      return;
    }
    const now = new Date();
    const plan = planReminders({
      cases,
      medicines,
      records,
      ladders,
      places,
      today: todayText(),
      now,
      t,
      lang: language,
    });
    syncReminders(plan, t('reminders.channelName'));
  }, [ready, enabled, cases, medicines, records, ladders, places, language]);

  return null;
}
