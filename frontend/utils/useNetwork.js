// This hook reads the device network state and returns { online: true | false | null }.
// Uses expo-network getNetworkStateAsync and addNetworkStateListener safely.
// Used by SettingsScreen, DebugInfoCard, and content.js; never reads addresses or SSIDs.

import { useEffect, useState } from 'react';
import { addNetworkStateListener, getNetworkStateAsync } from 'expo-network';

export function deriveOnline(state) {
  if (!state) return null;
  if (state.isConnected === false || state.isInternetReachable === false) {
    return false;
  }
  if (state.isInternetReachable === true || state.isConnected === true) {
    return true;
  }
  return null;
}

export default function useNetwork() {
  const [online, setOnline] = useState(null);

  useEffect(() => {
    let active = true;
    let sub;
    try {
      getNetworkStateAsync()
        .then((s) => {
          if (active) setOnline(deriveOnline(s));
        })
        .catch(() => {});
      sub = addNetworkStateListener((s) => {
        if (active) setOnline(deriveOnline(s));
      });
    } catch {
      sub = null;
    }
    return () => {
      active = false;
      if (sub && typeof sub.remove === 'function') sub.remove();
    };
  }, []);

  return { online };
}
