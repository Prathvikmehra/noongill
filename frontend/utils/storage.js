// This file provides safe helper functions to save and load data stored directly on the phone.
// It uses AsyncStorage, which is a local key-value storage system for React Native apps.
// It is used by any screen or component that needs to persist user data offline.

import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage stores data on the device without needing a remote server.
// Everything is serialized to JSON text before saving to disk.

export async function saveData(key, value) {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    // If the storage operation fails, we log silently and return false
    return false;
  }
}

export async function loadData(key, fallback = null) {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    if (jsonValue !== null) {
      return JSON.parse(jsonValue);
    }
    return fallback;
  } catch (error) {
    // If retrieval fails or parsing errors occur, return the safe fallback
    return fallback;
  }
}
