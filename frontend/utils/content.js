// This file loads public content using a 3-tier strategy: network, saved local copy, or bundled fallback.
// It uses fetch with AbortController, saveData/loadData from storage.js, and static JSON imports.
// It is used by the useContent hook and app screens to access up-to-date dispute and guide data.

import { saveData, loadData } from './storage';
import bundledContacts from '../data/content/contacts.json';
import bundledLadders from '../data/content/ladders.json';
import bundledPlaces from '../data/content/places.json';
import bundledKeywords from '../data/content/keywords.json';

const BUNDLED = {
  contacts: bundledContacts,
  ladders: bundledLadders,
  places: bundledPlaces,
  keywords: bundledKeywords,
};

// Empty string by default: if no URL is configured, we skip network fetch and rely on offline copies.
const API_URL = process.env.EXPO_PUBLIC_API_URL || '';

// Named export: imported with matching name inside curly braces like { loadContent }, avoiding default export confusion.
export async function loadContent(name) {
  const fallback = BUNDLED[name] || { items: [], updatedOn: null };
  const storageKey = `content_${name}`;

  // Level 1: Try fetching fresh data from the public backend server only if API_URL is provided
  if (API_URL) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch(`${API_URL}/api/content/${name}`, {
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (response.ok) {
        const data = await response.json();
        // Persist the newly fetched data on device so it is available offline later
        await saveData(storageKey, data);
        return {
          items: data.items,
          version: data.version ?? null,
          updatedOn: data.updatedOn,
          source: 'network',
          ...(data.safetyTip ? { safetyTip: data.safetyTip } : {}),
        };
      }
    } catch {
      clearTimeout(timer);
    }
  }

  // Level 2: Try loading previously saved copy from device AsyncStorage
  const saved = await loadData(storageKey, null);
  if (saved && saved.items) {
    return {
      items: saved.items,
      version: saved.version ?? null,
      updatedOn: saved.updatedOn,
      source: 'cache',
      ...(saved.safetyTip ? { safetyTip: saved.safetyTip } : {}),
    };
  }

  // Level 3: Fall back to static offline copy bundled inside the application
  return {
    items: fallback.items,
    version: fallback.version ?? null,
    updatedOn: fallback.updatedOn,
    source: 'bundled',
    ...(fallback.safetyTip ? { safetyTip: fallback.safetyTip } : {}),
  };
}
