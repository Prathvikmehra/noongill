// This file provides a custom React hook to asynchronously load and subscribe to content.
// It uses useState and useEffect from react and the loadContent helper from content.js.
// It is used by screens to display up-to-date public guidance and update status.

import { useState, useEffect } from 'react';
// Named import: uses curly braces { loadContent } to import an exact function by name rather than a default export.
import { loadContent } from './content';

export default function useContent(name) {
  const [data, setData] = useState({
    items: [],
    updatedOn: null,
    source: 'bundled',
    safetyTip: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchContent() {
      setLoading(true);
      const result = await loadContent(name);
      if (isMounted) {
        setData(result);
        setLoading(false);
      }
    }

    fetchContent();

    return () => {
      isMounted = false;
    };
  }, [name]);

  return {
    items: data.items,
    updatedOn: data.updatedOn,
    source: data.source,
    safetyTip: data.safetyTip,
    loading,
  };
}
