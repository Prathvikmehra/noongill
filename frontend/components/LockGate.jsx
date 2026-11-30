// This file guards app navigation behind LockScreen when the app lock is enabled.
// It tracks background time with AppState and Date.now() to re-lock after >60 seconds away.
// Placed inside data providers in app/_layout.jsx; ignores AppState changes while prompting.

import React, { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import LockScreen from './LockScreen';
import { useLock } from '../utils/LockContext';

const RELOCK_MS = 60 * 1000;

export default function LockGate({ children }) {
  const { enabled, loaded, locked, setEnabled, setLocked } = useLock();
  const bgAtRef = useRef(null);
  const authOpenRef = useRef(false);

  useEffect(() => {
    if (!enabled) bgAtRef.current = null;
  }, [enabled]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (authOpenRef.current) return;
      if (next === 'background' || next === 'inactive') {
        if (enabled && bgAtRef.current === null) {
          bgAtRef.current = Date.now();
        }
        return;
      }
      if (next === 'active' && bgAtRef.current !== null) {
        const elapsed = Date.now() - bgAtRef.current;
        bgAtRef.current = null;
        if (enabled && elapsed > RELOCK_MS) setLocked(true);
      }
    });
    return () => sub?.remove?.();
  }, [enabled, setLocked]);

  if (loaded && enabled && locked) {
    return (
      <LockScreen
        onAuthEnd={() => {
          authOpenRef.current = false;
        }}
        onAuthStart={() => {
          authOpenRef.current = true;
        }}
        onDisableLock={() => setEnabled(false)}
        onUnlock={() => setLocked(false)}
      />
    );
  }

  return children;
}
