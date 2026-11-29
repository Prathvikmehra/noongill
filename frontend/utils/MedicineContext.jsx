// This file provides a shared React Context storing household medicines on device.
// Records persist under 'medicines' via storage.js; resetAll clears state during full wipe.
// Exports MedicineProvider and useMedicines for MedicineScreen, MedicineForm, and PeopleContext.

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { loadData, saveData } from './storage';

const STORAGE_KEY = 'medicines';
const MedicineContext = createContext(null);

export function MedicineProvider({ children }) {
  const [medicines, setMedicines] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const skipNextSave = useRef(false);

  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, []);
      if (Array.isArray(stored)) setMedicines(stored);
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
    saveData(STORAGE_KEY, medicines);
  }, [medicines, loaded]);

  const addMedicine = (draft) => {
    const cleanName = typeof draft?.name === 'string' ? draft.name.trim() : '';
    if (!draft?.personId || !cleanName) return null;
    const id = draft.id || Date.now().toString();
    const item = {
      id,
      personId: draft.personId,
      name: cleanName,
      brandPrice: draft.brandPrice || '',
      genericPrice: draft.genericPrice || '',
      strips: draft.strips || '1',
      refillEvery: draft.refillEvery || '30',
      lastRefill: draft.lastRefill || '',
      note: draft.note || '',
    };
    setMedicines((prev) => [item, ...prev]);
    return id;
  };

  const updateMedicine = (id, updates) => {
    if (!id || !updates) return;
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m))
    );
  };

  const removeMedicine = (id) => {
    if (!id) return;
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const removePersonMedicines = (personId) => {
    if (!personId) return;
    setMedicines((prev) => prev.filter((m) => m.personId !== personId));
  };

  const resetAll = () => {
    skipNextSave.current = true;
    setMedicines((prev) => {
      if (prev.length === 0) skipNextSave.current = false;
      return [];
    });
  };

  return (
    <MedicineContext.Provider
      value={{
        medicines,
        loaded,
        addMedicine,
        updateMedicine,
        removeMedicine,
        removePersonMedicines,
        resetAll,
      }}
    >
      {children}
    </MedicineContext.Provider>
  );
}

export function useMedicines() {
  const ctx = useContext(MedicineContext);
  if (!ctx)
    throw new Error('useMedicines must be used within a MedicineProvider');
  return ctx;
}
