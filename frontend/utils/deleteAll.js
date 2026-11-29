// This file clears all saved user and cached-content keys from phone storage except 'theme'.
// It uses AsyncStorage getAllKeys/multiRemove and invokes each context's resetAll helper.
// Used by DeleteDataCard in Settings to safely wipe personal data without faking success.

import AsyncStorage from '@react-native-async-storage/async-storage';

export async function deleteAllData(resetters) {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = (keys || []).filter((key) => key !== 'theme');
    if (toRemove.length > 0) {
      await AsyncStorage.multiRemove(toRemove);
    }
    if (Array.isArray(resetters)) {
      for (const reset of resetters) {
        if (typeof reset === 'function') reset();
      }
    }
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
