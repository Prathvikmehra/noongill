// This file cancels scheduled reminders and clears all saved keys except 'theme' and 'language'.
// It fails closed if cancelling phone reminders throws, never faking a partial data wipe.
// Used by DeleteDataCard in Settings to safely reset cases, people, money, medicines, and reminders.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { cancelAllReminders } from './reminders';
import { removeAllEvidencePhotos } from './photos';
import { notifyStorageCleared } from './storage';

const KEEP_KEYS = ['theme', 'language'];

export async function deleteAllData(resetters) {
  try {
    const cancelled = await cancelAllReminders();
    if (!cancelled || !cancelled.ok) return { ok: false };
    const removedPhotos = await removeAllEvidencePhotos();
    if (!removedPhotos || !removedPhotos.ok) return { ok: false };
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = (keys || []).filter((key) => !KEEP_KEYS.includes(key));
    if (toRemove.length > 0) {
      await AsyncStorage.multiRemove(toRemove);
    }
    notifyStorageCleared();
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
