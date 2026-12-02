// This file loads public content using a 3-tier strategy: network, saved local copy, or bundled fallback.
// It validates server responses with validateContent() before saving, logging only the content name on error.
// It is used by the useContent hook and app screens to access up-to-date dispute and guide data.

import { getNetworkStateAsync } from 'expo-network';
import { deriveOnline } from './useNetwork';
import { saveData, loadData } from './storage';
import { logWarn } from './log';
import { validateContent } from './validateContent';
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

function resultOf(data, source) {
  return {
    items: data.items,
    version: data.version ?? null,
    updatedOn: data.updatedOn,
    source,
    ...(data.safetyTip ? { safetyTip: data.safetyTip } : {}),
  };
}

async function checkOnline() {
  try {
    return deriveOnline(await getNetworkStateAsync());
  } catch {
    return null;
  }
}

async function knownContactIds() {
  const saved = await loadData('content_contacts', null);
  const base = saved?.items?.length ? saved.items : bundledContacts.items;
  return new Set((base || []).map((c) => c.id).filter(Boolean));
}

export async function loadContent(name, opts) {
  const fallback = BUNDLED[name] || { items: [], updatedOn: null };
  const storageKey = `content_${name}`;
  const apiUrl = (opts?.apiUrl ?? process.env.EXPO_PUBLIC_API_URL) || '';
  const online = apiUrl ? await checkOnline() : null;

  // Level 1: Fetch from backend when URL is set unless device is clearly offline.
  if (apiUrl && online !== false) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    try {
      const res = await fetch(`${apiUrl}/api/content/${name}`, {
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const ids =
          name === 'ladders' || name === 'places'
            ? await knownContactIds()
            : null;
        if (validateContent(name, data, ids).ok) {
          await saveData(storageKey, data);
          return resultOf(data, 'network');
        }
        logWarn(`Invalid server content: ${name}`);
      }
    } catch {
      clearTimeout(timer);
    }
  }

  // Level 2: Load previously saved copy from AsyncStorage.
  const saved = await loadData(storageKey, null);
  if (saved && saved.items) return resultOf(saved, 'cache');

  // Level 3: Fall back to static offline copy bundled inside the app.
  return resultOf(fallback, 'bundled');
}
