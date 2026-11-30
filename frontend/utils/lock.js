// This file wraps expo-local-authentication to check device screen lock and prompt the user.
// It allows the phone's PIN or pattern as a fallback (disableDeviceFallback: false).
// Used by LockCard.jsx and LockScreen.jsx so biometric/PIN checks stay in one small helper.

import * as LocalAuthentication from 'expo-local-authentication';
import { logWarn } from './log';

export async function canUseDeviceLock() {
  try {
    const hw = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    return Boolean(hw && enrolled);
  } catch (err) {
    logWarn(`Could not check device lock: ${err?.message || err}`);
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
    logWarn(`Authentication prompt failed: ${err?.message || err}`);
    return false;
  }
}
