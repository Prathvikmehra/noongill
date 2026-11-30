// This file manages the active app language ('en', 'hi', 'gu') and persists it in AsyncStorage.
// First launch detects the phone locale via Intl; switching wraps children in key={language} so screens remount.
// Placed inside ThemeProvider and data providers in _layout.jsx so only navigation resets while data stays live.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { LANGUAGES, setAppLanguage } from '../data/strings';
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'language';
const LanguageContext = createContext(null);

function detectPhoneLanguage() {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale || '';
    const code = locale.toLowerCase().split(/[-_]/)[0];
    if (LANGUAGES.includes(code)) return code;
  } catch {
    // Ignore Intl errors and fall back cleanly to English.
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => setAppLanguage('en'));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, null);
      const initial = LANGUAGES.includes(stored)
        ? stored
        : detectPhoneLanguage();
      setAppLanguage(initial);
      setLanguageState(initial);
      setLoaded(true);
    }
    init();
  }, []);

  useEffect(() => {
    if (loaded) saveData(STORAGE_KEY, language);
  }, [language, loaded]);

  const setLanguage = (next) => {
    if (!LANGUAGES.includes(next)) return;
    setAppLanguage(next);
    setLanguageState(next);
  };

  // Putting key={language} on this wrapper forces child navigation/screens to remount on language switches.
  return (
    <LanguageContext.Provider value={{ language, setLanguage, loaded }}>
      <View key={language} style={styles.fill}>
        {children}
      </View>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
