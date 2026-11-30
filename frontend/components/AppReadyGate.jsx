// This component holds the splash screen until fonts and every context finish loading.
// A 3-second safety timer plus try/catch ensures the splash hides once and never gets stuck.
// Mounted inside all providers in app/_layout.jsx so the user sees ready UI instead of flicker.

import { useCallback, useEffect, useRef } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../utils/LanguageContext';
import { useLock } from '../utils/LockContext';
import { useCases } from '../utils/CasesContext';
import { usePeople } from '../utils/PeopleContext';
import { useMoney } from '../utils/MoneyContext';
import { useMedicines } from '../utils/MedicineContext';
import { useReminders } from '../utils/RemindersContext';
import { logWarn } from '../utils/log';

const SAFETY_TIMEOUT_MS = 3000;

export default function AppReadyGate({ children }) {
  const [fontsLoaded, fontError] = useFonts({});
  const { loaded: themeLoaded } = useTheme();
  const { loaded: langLoaded } = useLanguage();
  const { loaded: lockLoaded } = useLock();
  const { loaded: casesLoaded } = useCases();
  const { loaded: peopleLoaded } = usePeople();
  const { loaded: moneyLoaded } = useMoney();
  const { loaded: medLoaded } = useMedicines();
  const { loaded: remLoaded } = useReminders();
  const hiddenRef = useRef(false);

  const hideOnce = useCallback((timedOut) => {
    if (hiddenRef.current) return;
    hiddenRef.current = true;
    if (timedOut) logWarn('Splash hold timed out after 3s.');
    try {
      Promise.resolve(SplashScreen.hideAsync()).catch((err) =>
        logWarn(`Could not hide splash: ${err?.message || err}`)
      );
    } catch (err) {
      logWarn(`Could not hide splash: ${err?.message || err}`);
    }
  }, []);

  const allReady =
    (fontsLoaded || Boolean(fontError)) &&
    themeLoaded &&
    langLoaded &&
    lockLoaded &&
    casesLoaded &&
    peopleLoaded &&
    moneyLoaded &&
    medLoaded &&
    remLoaded;

  useEffect(() => {
    if (allReady) hideOnce(false);
  }, [allReady, hideOnce]);

  useEffect(() => {
    const timer = setTimeout(() => hideOnce(true), SAFETY_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [hideOnce]);

  return children;
}
