// This file manages the active light/dark theme mode and exposes the resolved colour palette.
// React Context shares the palette everywhere; useColorScheme reads the phone's system setting.
// Components rebuild their StyleSheet via useMemo whenever colors change on mode switches.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors } from '../data/colors';
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'theme';
const VALID_MODES = ['system', 'light', 'dark'];
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState('system');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, 'system');
      if (VALID_MODES.includes(stored)) setModeState(stored);
      setLoaded(true);
    }
    init();
  }, []);

  useEffect(() => {
    if (loaded) saveData(STORAGE_KEY, mode);
  }, [mode, loaded]);

  const setMode = (next) => {
    if (VALID_MODES.includes(next)) setModeState(next);
  };

  const isDark =
    mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ mode, setMode, isDark, colors, loaded }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useColors() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useColors must be used within a ThemeProvider');
  return ctx.colors;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return {
    mode: ctx.mode,
    setMode: ctx.setMode,
    isDark: ctx.isDark,
    loaded: ctx.loaded,
  };
}
