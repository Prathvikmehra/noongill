// This file manages the on/off reminder preference stored under 'reminders' ('true'/'false').
// It uses AsyncStorage via loadData/saveData and defaults cleanly to false (reminders off).
// Used by Settings RemindersCard, PlaceReminderCard, RemindersSync, and DeleteDataCard.

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'reminders';
const RemindersContext = createContext(null);

export function RemindersProvider({ children }) {
  const [enabled, setEnabledState] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

  useEffect(() => {
    async function init() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        setEnabledState(raw === 'true');
      } catch {
        setEnabledState(false);
      }
      setLoaded(true);
    }
    init();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    AsyncStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false').catch(
      () => {}
    );
  }, [enabled, loaded]);

  const setEnabled = (next) => setEnabledState(Boolean(next));
  const resetAll = () => {
    skipNextSave.current = true;
    setEnabledState((prev) => {
      if (!prev) skipNextSave.current = false;
      return false;
    });
  };

  return (
    <RemindersContext.Provider
      value={{ enabled, loaded, setEnabled, resetAll }}
    >
      {children}
    </RemindersContext.Provider>
  );
}

export function useReminders() {
  const ctx = useContext(RemindersContext);
  if (!ctx)
    throw new Error('useReminders must be used within RemindersProvider');
  return ctx;
}
