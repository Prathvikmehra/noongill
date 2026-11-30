// This file stores the 'lock' preference ('true'/'false', default off) and runtime locked flag.
// App lock checks the phone's fingerprint, face, or PIN; it cannot protect a phone with no screen lock.
// Used by LockGate.jsx, LockCard.jsx, AppReadyGate.jsx, and DeleteDataCard.jsx via useLock().

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'lock';
const LockContext = createContext(null);

export function LockProvider({ children }) {
  const [enabled, setEnabledState] = useState(false);
  const [locked, setLocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

  useEffect(() => {
    async function init() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const on = raw === 'true';
        setEnabledState(on);
        setLocked(on);
      } catch {
        setEnabledState(false);
        setLocked(false);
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

  const setEnabled = (next) => {
    const on = Boolean(next);
    setEnabledState(on);
    if (!on) setLocked(false);
  };

  const resetAll = () => {
    skipNextSave.current = true;
    setEnabledState((prev) => {
      if (!prev) skipNextSave.current = false;
      return false;
    });
    setLocked(false);
  };

  return (
    <LockContext.Provider
      value={{ enabled, loaded, locked, setEnabled, setLocked, resetAll }}
    >
      {children}
    </LockContext.Provider>
  );
}

export function useLock() {
  const ctx = useContext(LockContext);
  if (!ctx) throw new Error('useLock must be used within a LockProvider');
  return ctx;
}
