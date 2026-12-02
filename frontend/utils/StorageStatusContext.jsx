// This file tracks whether the last storage save failed and which unreadable backups exist.
// Subscribes to utils/storage.js events and scans AsyncStorage keys ending with '_unreadable'.
// Mounted near the root in app/_layout.jsx; displayed calmly on Fix home and Settings DebugInfoCard.

import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { subscribeStorageStatus } from './storage';

const StorageStatusContext = createContext(null);

async function findUnreadableKeys() {
  try {
    const keys = await AsyncStorage.getAllKeys();
    return (keys || []).filter((k) => k.endsWith('_unreadable')).sort();
  } catch {
    return [];
  }
}

export function StorageStatusProvider({ children }) {
  const [lastSaveFailed, setLastSaveFailed] = useState(false);
  const [unreadableKeys, setUnreadableKeys] = useState([]);

  useEffect(() => {
    let active = true;
    const syncUnreadable = async () => {
      const found = await findUnreadableKeys();
      if (active) setUnreadableKeys(found);
    };
    syncUnreadable();
    const unsub = subscribeStorageStatus((event) => {
      if (!active) return;
      if (event.type === 'save') setLastSaveFailed(!event.ok);
      if (event.type === 'unreadable' || event.type === 'cleared') {
        syncUnreadable();
      }
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  const resetStatus = () => {
    setLastSaveFailed(false);
    setUnreadableKeys([]);
  };

  return (
    <StorageStatusContext.Provider
      value={{ lastSaveFailed, unreadableKeys, resetStatus }}
    >
      {children}
    </StorageStatusContext.Provider>
  );
}

export function useStorageStatus() {
  return (
    useContext(StorageStatusContext) || {
      lastSaveFailed: false,
      unreadableKeys: [],
      resetStatus: () => {},
    }
  );
}
