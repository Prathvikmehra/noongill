// This file wraps expo-local-authentication to check device screen lock and prompt the user.
// It allows the phone's PIN or pattern as a fallback (disableDeviceFallback: false).
// Used by LockCard.jsx and LockScreen.jsx so biometric/PIN checks stay in one small helper.

import * as LocalAuthentication from 'expo-local-authentication';

export async function canUseDeviceLock() {
  try {
    const hw = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    return Boolean(hw && enrolled);
  } catch (err) {
    console.warn('Could not check device lock:', err);
    return false;
  }
}

export async function promptDeviceUnlock(promptMessage, cancelLabel) {
  try {
    const res = await LocalAuthentication.authenticateAsync({
      promptMessage,
      cancelLabel,
      disableDeviceFallback: false,
    });
    return Boolean(res && res.success);
  } catch (err) {
    console.warn('Authentication prompt failed:', err);
    return false;
  }
}
