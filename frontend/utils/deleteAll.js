// This file clears all saved user and cached-content keys except 'theme' and 'language'.
// It uses AsyncStorage getAllKeys/multiRemove and invokes each context's resetAll helper.
// Used by DeleteDataCard in Settings to safely wipe personal data while keeping user preferences.

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEEP_KEYS = ['theme', 'language'];

export async function deleteAllData(resetters) {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = (keys || []).filter((key) => !KEEP_KEYS.includes(key));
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
