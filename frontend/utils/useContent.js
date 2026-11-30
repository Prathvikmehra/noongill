// This file provides a custom React hook to asynchronously load and subscribe to content.
// It wraps loadContent in try/catch so a failure falls back to bundled JSON instead of crashing.
// It uses useState and useEffect from react, loadContent from content.js, and bundled JSON files.

import { useState, useEffect } from 'react';
// Named import: uses curly braces { loadContent } to import an exact function by name rather than a default export.
import { loadContent } from './content';
import { logWarn } from './log';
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

export default function useContent(name) {
  const [data, setData] = useState({
    items: [],
    version: null,
    updatedOn: null,
    source: null,
    safetyTip: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchContent() {
      setLoading(true);
      // Safety net: if loadContent crashes unexpectedly, catch the error, warn with the name,
      // and return the real bundled JSON copy shipped inside the app so screens never crash.
      try {
        const result = await loadContent(name);
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        logWarn(`Failed to load content "${name}": ${err?.message || err}`);
        const fallback = BUNDLED[name];
        if (isMounted && fallback) {
          setData({
            items: fallback.items || [],
            version: fallback.version ?? null,
            updatedOn: fallback.updatedOn || null,
            source: 'bundled',
            safetyTip: fallback.safetyTip || null,
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchContent();

    return () => {
      isMounted = false;
    };
  }, [name]);

  return {
    items: data.items,
    version: data.version,
    updatedOn: data.updatedOn,
    source: data.source,
    safetyTip: data.safetyTip,
    loading,
  };
}
