// This file verifies accessibility roles, labels, states, and press actions on reusable UI components.
// It tests Button (role and disabled state) and UrgentBanner (role, label from contacts, and openPhone call).
// Kept separate from a11y.test.jsx so every test file stays comfortably under the 120-line ceiling.

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import Button from '../components/Button';
import UrgentBanner from '../components/UrgentBanner';
import contacts from '../data/content/contacts.json';
import { t } from '../data/strings';
import { LanguageProvider } from '../utils/LanguageContext';
import { ThemeProvider } from '../utils/ThemeContext';
import * as links from '../utils/links';

const Providers = ({ children }) => (
  <ThemeProvider>
    <LanguageProvider>{children}</LanguageProvider>
  </ThemeProvider>
);

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

afterEach(() => jest.restoreAllMocks());

test('Button exposes button role and accessibilityState.disabled when enabled or disabled', async () => {
  const onPress = jest.fn();
  const v1 = await render(
    <Providers>
      <Button onPress={onPress} title="Continue" />
    </Providers>
  );
  const enabledBtn = screen.getByRole('button', { name: 'Continue' });
  expect(enabledBtn.props.accessibilityState.disabled).toBe(false);
  await fireEvent.press(enabledBtn);
  expect(onPress).toHaveBeenCalledTimes(1);
  await v1.unmount();

  const v2 = await render(
    <Providers>
      <Button disabled onPress={onPress} title="Save draft" />
    </Providers>
  );
  const disabledBtn = screen.getByRole('button', { name: 'Save draft' });
  expect(disabledBtn.props.accessibilityState.disabled).toBe(true);
  await v2.unmount();
});

test('UrgentBanner Call button has button role, localized label, and dials the fraud helpline', async () => {
  const cyber = contacts.items.find((c) => c.id === 'cybercrime-1930');
  const openPhoneSpy = jest.spyOn(links, 'openPhone').mockResolvedValue();
  const label = `${t('fix.caseDetails.callButtonPrefix')} ${cyber.phone}`;
  const recentFraud = {
    issue: 'fraud',
    createdAtMs: Date.now(),
    fraudWhen: 'hour',
  };

  const view = await render(
    <Providers>
      <UrgentBanner caseItem={recentFraud} phone={cyber.phone} />
    </Providers>
  );
  const callBtn = screen.getByRole('button', { name: label });
  expect(callBtn).toBeTruthy();
  await fireEvent.press(callBtn);
  expect(openPhoneSpy).toHaveBeenCalledWith(cyber.phone);
  await view.unmount();
});
