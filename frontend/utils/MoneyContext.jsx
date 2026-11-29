// This file provides a shared React Context storing unclaimed money records per person and place.
// Records persist on device under the key 'money' via utils/storage.js so nothing leaves the phone.
// It is used by PeopleContext, FindHomeScreen, MoneyScreen, and PlaceScreen.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'money';
const VALID_STATUSES = [
  'notChecked',
  'nothing',
  'found',
  'claimStarted',
  'received',
];
const EMPTY_RECORD = { status: 'notChecked', amount: '', note: '' };
const MoneyContext = createContext(null);

export function MoneyProvider({ children }) {
  const [records, setRecords] = useState({});
  const [loaded, setLoaded] = useState(false);

  // Load saved records from device storage on startup.
  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, {});
      if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
        setRecords(stored);
      }
      setLoaded(true);
    }
    init();
  }, []);

  // Write the full records map back whenever it changes.
  useEffect(() => {
    if (loaded) saveData(STORAGE_KEY, records);
  }, [records, loaded]);

  const getRecord = (personId, placeId) => {
    const entry = records?.[personId]?.[placeId];
    if (!entry) return { ...EMPTY_RECORD };
    return {
      status: VALID_STATUSES.includes(entry.status)
        ? entry.status
        : 'notChecked',
      amount: entry.amount || '',
      note: entry.note || '',
    };
  };

  const setRecord = (personId, placeId, record) => {
    if (!personId || !placeId || !record) return;
    const status = VALID_STATUSES.includes(record.status)
      ? record.status
      : 'notChecked';
    const next = {
      status,
      amount: typeof record.amount === 'string' ? record.amount : '',
      note: typeof record.note === 'string' ? record.note : '',
    };
    setRecords((prev) => ({
      ...prev,
      [personId]: { ...(prev[personId] || {}), [placeId]: next },
    }));
  };

  const removePersonRecords = (personId) => {
    if (!personId) return;
    setRecords((prev) => {
      if (!prev[personId]) return prev;
      const copy = { ...prev };
      delete copy[personId];
      return copy;
    });
  };

  return (
    <MoneyContext.Provider
      value={{ records, loaded, getRecord, setRecord, removePersonRecords }}
    >
      {children}
    </MoneyContext.Provider>
  );
}

export function useMoney() {
  const context = useContext(MoneyContext);
  if (!context) {
    throw new Error('useMoney must be used within a MoneyProvider');
  }
  return context;
}
