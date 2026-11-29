// This file shares the household people list across the Money radar and Medicine saver screens.
// People persist under 'people' via AsyncStorage; removing a person deletes their money and medicines.
// It exports PeopleProvider and usePeople, including resetAll for Delete all data.

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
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
  const skipNextSave = useRef(false);
  const { removePersonRecords } = useMoney();
  const { removePersonMedicines } = useMedicines();

  useEffect(() => {
    async function init() {
      const stored = await loadData(STORAGE_KEY, DEFAULT_PEOPLE);
      if (Array.isArray(stored) && stored.length > 0) setPeople(stored);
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
    saveData(STORAGE_KEY, people);
  }, [people, loaded]);

  const addPerson = (name, relation) => {
    const cleanName = typeof name === 'string' ? name.trim() : '';
    if (!cleanName) return null;
    const cleanRel = ADD_RELATIONS.includes(relation) ? relation : 'other';
    const id = Date.now().toString();
    setPeople((prev) => [...prev, { id, name: cleanName, relation: cleanRel }]);
    return id;
  };

  const removePerson = (id) => {
    if (!id || id === 'me') return;
    setPeople((prev) => prev.filter((item) => item.id !== id));
    removePersonRecords(id);
    removePersonMedicines(id);
  };

  const resetAll = () => {
    skipNextSave.current = true;
    setPeople((prev) => {
      if (prev.length === 1 && prev[0].id === 'me')
        skipNextSave.current = false;
      return DEFAULT_PEOPLE;
    });
  };

  return (
    <PeopleContext.Provider
      value={{ people, loaded, addPerson, removePerson, resetAll }}
    >
      {children}
    </PeopleContext.Provider>
  );
}

export function usePeople() {
  const ctx = useContext(PeopleContext);
  if (!ctx) throw new Error('usePeople must be used within a PeopleProvider');
  return ctx;
}
