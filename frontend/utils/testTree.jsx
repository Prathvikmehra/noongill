// This file provides a test Tree wrapping the four offline data providers and an async ready flag.
// It waits until all AsyncStorage contexts finish loading so smoke tests avoid timing races.
// Used only by __tests__/screens.test.jsx and __tests__/contexts.test.jsx.

import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { MedicineProvider, useMedicines } from './MedicineContext';
import { MoneyProvider, useMoney } from './MoneyContext';
import { PeopleProvider, usePeople } from './PeopleContext';
import { CasesProvider, useCases } from './CasesContext';

function Probe({ ctxRef }) {
  const cases = useCases();
  const people = usePeople();
  const money = useMoney();
  const medicines = useMedicines();
  const allLoaded =
    cases.loaded && people.loaded && money.loaded && medicines.loaded;

  useEffect(() => {
    if (ctxRef) ctxRef.current = { cases, people, money, medicines };
  });
  return allLoaded ? <Text testID="providers-ready">ready</Text> : null;
}

export function Tree({ ctxRef, children }) {
  return (
    <MedicineProvider>
      <MoneyProvider>
        <PeopleProvider>
          <CasesProvider>
            <Probe ctxRef={ctxRef} />
            {children}
          </CasesProvider>
        </PeopleProvider>
      </MoneyProvider>
    </MedicineProvider>
  );
}
