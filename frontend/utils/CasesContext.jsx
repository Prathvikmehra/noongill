// This file provides a shared React Context to store and manage user complaint cases offline.
// Context allows any screen in the app to access and update cases without manual prop passing.
// It uses createContext, useContext, useState, useEffect from React and saveData/loadData from storage.js.

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { saveData, loadData } from './storage';
import { todayText } from './dates';
import { removeCasePhotos } from './photos';

const STORAGE_KEY = 'cases';
const VALID_ISSUES = ['refund', 'fraud', 'bank', 'insurance'];

const CasesContext = createContext(null);

export function CasesProvider({ children }) {
  const [cases, setCases] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

  // Load existing cases from phone storage on initial application startup
  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, []);
      if (Array.isArray(stored)) {
        setCases(stored);
      }
      setLoaded(true);
    }
    init();
  }, []);

  // Save the full list to phone storage whenever any case changes
  useEffect(() => {
    if (!loaded) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    saveData(STORAGE_KEY, cases);
  }, [cases, loaded]);

  const addCase = (draft) => {
    // Refuse to create a case without one of the four valid issue types
    if (!draft || !VALID_ISSUES.includes(draft.issue)) {
      return null;
    }
    const id = draft.id || Date.now().toString();
    // Date.now() returns real elapsed milliseconds since 1970, used for accurate 24-hour urgency checks
    const newCase = {
      id,
      issue: draft.issue,
      company: draft.company || '',
      amount: draft.amount || '',
      reference: draft.reference || '',
      incidentDate: draft.incidentDate || '',
      fraudWhen: draft.fraudWhen || '',
      note: draft.note || '',
      createdOn: draft.createdOn || todayText(),
      createdAtMs:
        typeof draft.createdAtMs === 'number' ? draft.createdAtMs : Date.now(),
      evidence: draft.evidence || {},
      photos: Array.isArray(draft.photos) ? draft.photos : [],
      resolvedOn: draft.resolvedOn || '',
      recovered: draft.recovered || '',
    };
    setCases((prev) => [newCase, ...prev]);
    return id;
  };

  const updateCase = (id, updates) => {
    setCases((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeCase = async (id) => {
    const res = await removeCasePhotos(id);
    if (!res || !res.ok) return { ok: false };
    setCases((prev) => prev.filter((item) => item.id !== id));
    return { ok: true };
  };

  const resetAll = () => {
    skipNextSave.current = true;
    setCases((prev) => {
      if (prev.length === 0) skipNextSave.current = false;
      return [];
    });
  };

  return (
    <CasesContext.Provider
      value={{ cases, loaded, addCase, updateCase, removeCase, resetAll }}
    >
      {children}
    </CasesContext.Provider>
  );
}

export function useCases() {
  const context = useContext(CasesContext);
  if (!context) {
    throw new Error('useCases must be used within a CasesProvider');
  }
  return context;
}
