// This file provides a shared React Context storing unclaimed money records per person and place.
// Records persist under 'money' via utils/storage.js; resetAll clears state on full data wipe.
// It is used by PeopleContext, FindHomeScreen, MoneyScreen, PlaceScreen, and DeleteDataCard.

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'money';
// prettier-ignore
const VALID_STATUSES = ['notChecked', 'nothing', 'found', 'claimStarted', 'received'];
const EMPTY_RECORD = {
  status: 'notChecked',
  amount: '',
  note: '',
  followUp: '',
};
const MoneyContext = createContext(null);

export function MoneyProvider({ children }) {
  const [records, setRecords] = useState({});
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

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

  useEffect(() => {
    if (!loaded) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    saveData(STORAGE_KEY, records);
  }, [records, loaded]);

  const getRecord = (personId, placeId) => {
    const entry = records?.[personId]?.[placeId];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      return { ...EMPTY_RECORD };
    }
    return {
      status: VALID_STATUSES.includes(entry.status)
        ? entry.status
        : 'notChecked',
      amount: typeof entry.amount === 'string' ? entry.amount : '',
      note: typeof entry.note === 'string' ? entry.note : '',
      followUp: typeof entry.followUp === 'string' ? entry.followUp : '',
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
      followUp: typeof record.followUp === 'string' ? record.followUp : '',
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

  const resetAll = () => {
    skipNextSave.current = true;
    setRecords((prev) => {
      if (Object.keys(prev).length === 0) skipNextSave.current = false;
      return {};
    });
  };

  return (
    <MoneyContext.Provider
      value={{
        records,
        loaded,
        getRecord,
        setRecord,
        removePersonRecords,
        resetAll,
      }}
    >
      {children}
    </MoneyContext.Provider>
  );
}

export function useMoney() {
  const ctx = useContext(MoneyContext);
  if (!ctx) throw new Error('useMoney must be used within a MoneyProvider');
  return ctx;
}
