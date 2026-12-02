// This file provides safe save and load helpers over AsyncStorage with shape verification.
// Failed writes log the key name only and report status; corrupt reads keep one `${key}_unreadable` backup.
// Used by all data contexts, Settings preferences, and content.js.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { logWarn } from './log';
import { isValidShape } from './storageShape';

const listeners = new Set();

export function subscribeStorageStatus(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notifyStatus(event) {
  for (const fn of listeners) fn(event);
}

export function notifyStorageCleared() {
  notifyStatus({ type: 'cleared' });
}

async function keepUnreadableCopy(key, raw) {
  try {
    await AsyncStorage.setItem(`${key}_unreadable`, raw);
  } catch (err) {
    logWarn(`Could not save backup for "${key}": ${err?.message || err}`);
  }
  notifyStatus({ type: 'unreadable', key });
}

export async function saveData(key, value, opts) {
  try {
    const payload = opts?.raw ? String(value) : JSON.stringify(value);
    await AsyncStorage.setItem(key, payload);
    notifyStatus({ type: 'save', ok: true, key });
    return { ok: true };
  } catch (err) {
    logWarn(`Save failed for "${key}": ${err?.message || err}`);
    notifyStatus({ type: 'save', ok: false, key });
    return { ok: false };
  }
}

export async function loadData(key, fallback = null, opts) {
  let raw = null;
  try {
    raw = await AsyncStorage.getItem(key);
  } catch (err) {
    logWarn(`Read failed for "${key}": ${err?.message || err}`);
    return fallback;
  }
  if (raw === null) return fallback;

  if (opts?.raw) {
    if (isValidShape(key, raw, true)) return raw;
    await keepUnreadableCopy(key, raw);
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw);
    if (isValidShape(key, parsed, false)) return parsed;
  } catch {
    // Fall through to keep one unreadable backup of invalid JSON text.
  }
  await keepUnreadableCopy(key, raw);
  return fallback;
}
