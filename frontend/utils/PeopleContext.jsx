// This file shares the household people list across the Money radar and Medicine saver screens.
// People persist under 'people' via AsyncStorage; removing a person deletes their money and medicines.
// It uses createContext, useContext, useState, useEffect, storage.js, useMoney, and useMedicines.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadData, saveData } from './storage';
import { useMoney } from './MoneyContext';
import { useMedicines } from './MedicineContext';

const STORAGE_KEY = 'people';
const DEFAULT_PEOPLE = [{ id: 'me', name: 'Me', relation: 'me' }];
const ADD_RELATIONS = ['parent', 'spouse', 'passed', 'other'];
const PeopleContext = createContext(null);

export function PeopleProvider({ children }) {
  const [people, setPeople] = useState(DEFAULT_PEOPLE);
  const [loaded, setLoaded] = useState(false);
  const { removePersonRecords } = useMoney();
  const { removePersonMedicines } = useMedicines();

  // Load saved household members on startup; fall back to Me if empty.
  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, DEFAULT_PEOPLE);
      if (Array.isArray(stored) && stored.length > 0) {
        setPeople(stored);
      }
      setLoaded(true);
    }
    init();
  }, []);

  // Save the updated people list back to phone storage after loading completes.
  useEffect(() => {
    if (loaded) saveData(STORAGE_KEY, people);
  }, [people, loaded]);

  const addPerson = (name, relation) => {
    const cleanName = typeof name === 'string' ? name.trim() : '';
    if (!cleanName) return null;
    const cleanRelation = ADD_RELATIONS.includes(relation) ? relation : 'other';
    const id = Date.now().toString();
    setPeople((prev) => [
      ...prev,
      { id, name: cleanName, relation: cleanRelation },
    ]);
    return id;
  };

  const removePerson = (id) => {
    // Never remove the default 'me' entry.
    if (!id || id === 'me') return;
    setPeople((prev) => prev.filter((item) => item.id !== id));
    removePersonRecords(id);
    removePersonMedicines(id);
  };

  return (
    <PeopleContext.Provider value={{ people, loaded, addPerson, removePerson }}>
      {children}
    </PeopleContext.Provider>
  );
}

export function usePeople() {
  const context = useContext(PeopleContext);
  if (!context) {
    throw new Error('usePeople must be used within a PeopleProvider');
  }
  return context;
}
