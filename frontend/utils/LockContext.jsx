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
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'lock';
const LockContext = createContext(null);

export function LockProvider({ children }) {
  const [enabled, setEnabledState] = useState(false);
  const [locked, setLocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

  useEffect(() => {
    async function init() {
      const raw = await loadData(STORAGE_KEY, 'false', { raw: true });
      const on = raw === 'true';
      setEnabledState(on);
      setLocked(on);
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
    saveData(STORAGE_KEY, enabled ? 'true' : 'false', { raw: true });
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
