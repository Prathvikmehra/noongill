// This file provides a test Tree wrapping Theme, Language, Reminders, Lock, and data providers.
// It waits until all AsyncStorage contexts finish loading so tests avoid timing races.
// Used only by Jest suites inside __tests__/.

import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { ThemeProvider, useTheme } from './ThemeContext';
import { StorageStatusProvider } from './StorageStatusContext';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { RemindersProvider, useReminders } from './RemindersContext';
import { LockProvider, useLock } from './LockContext';
import { MedicineProvider, useMedicines } from './MedicineContext';
import { MoneyProvider, useMoney } from './MoneyContext';
import { PeopleProvider, usePeople } from './PeopleContext';
import { CasesProvider, useCases } from './CasesContext';

function Probe({ ctxRef }) {
  const theme = useTheme();
  const language = useLanguage();
  const reminders = useReminders();
  const lock = useLock();
  const cases = useCases();
  const people = usePeople();
  const money = useMoney();
  const medicines = useMedicines();
  const allLoaded =
    cases.loaded &&
    people.loaded &&
    money.loaded &&
    medicines.loaded &&
    language.loaded &&
    reminders.loaded &&
    lock.loaded;

  useEffect(() => {
    if (ctxRef) {
      ctxRef.current = {
        theme,
        language,
        reminders,
        lock,
        cases,
        people,
        money,
        medicines,
      };
    }
  });
  return allLoaded ? <Text testID="providers-ready">ready</Text> : null;
}

export function Tree({ ctxRef, children }) {
  return (
    <StorageStatusProvider>
      <ThemeProvider>
        <MedicineProvider>
          <MoneyProvider>
            <PeopleProvider>
              <CasesProvider>
                <RemindersProvider>
                  <LockProvider>
                    <LanguageProvider>
                      <Probe ctxRef={ctxRef} />
                      {children}
                    </LanguageProvider>
                  </LockProvider>
                </RemindersProvider>
              </CasesProvider>
            </PeopleProvider>
          </MoneyProvider>
        </MedicineProvider>
      </ThemeProvider>
    </StorageStatusProvider>
  );
}
