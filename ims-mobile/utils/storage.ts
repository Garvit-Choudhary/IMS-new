/*

// utils/storage.ts
import { Platform } from "react-native";
// try both import styles (covering interop edge-cases)
import * as SecureStoreNamespace from "expo-secure-store";
const SecureStore: any = (SecureStoreNamespace as any)?.default ?? SecureStoreNamespace;

export async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === "web") {
    try {
      return Promise.resolve(localStorage.getItem(key));
    } catch {
      return Promise.resolve(null);
    }
  }
  if (!SecureStore || typeof SecureStore.getItemAsync !== "function") {
    // defensive fallback
    console.warn("SecureStore.getItemAsync not available, falling back to null");
    return null;
  }
  return await SecureStore.getItemAsync(key);
}

export async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === "web") {
    try {
      localStorage.setItem(key, value);
      return Promise.resolve();
    } catch {
      return Promise.resolve();
    }
  }
  return await SecureStore.setItemAsync(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (Platform.OS === "web") {
    try {
      localStorage.removeItem(key);
      return Promise.resolve();
    } catch {
      return Promise.resolve();
    }
  }
  return await SecureStore.deleteItemAsync(key);
}
*/

// utils/storage.ts
import { Platform } from "react-native";
import * as SecureStoreNamespace from "expo-secure-store";

const SecureStore: any = (SecureStoreNamespace as any)?.default ?? SecureStoreNamespace;

// getItem
export async function getItem(key: string): Promise<string | null> {
  try {
    if (Platform.OS === "web") {
      return Promise.resolve(localStorage.getItem(key));
    }
    if (typeof SecureStore.getItemAsync === "function") {
      return await SecureStore.getItemAsync(key);
    }
    console.warn("SecureStore.getItemAsync not available");
    return null;
  } catch (err) {
    console.warn("Error in getItem:", err);
    return null;
  }
}

// saveItem
export async function saveItem(key: string, value: string): Promise<void> {
  try {
    if (Platform.OS === "web") {
      localStorage.setItem(key, value);
      return;
    }
    if (typeof SecureStore.setItemAsync === "function") {
      await SecureStore.setItemAsync(key, value);
      return;
    }
    console.warn("SecureStore.setItemAsync not available");
  } catch (err) {
    console.warn("Error in saveItem:", err);
  }
}

// removeItem
export async function removeItem(key: string): Promise<void> {
  try {
    if (Platform.OS === "web") {
      localStorage.removeItem(key);
      return;
    }
    if (typeof SecureStore.deleteItemAsync === "function") {
      await SecureStore.deleteItemAsync(key);
      return;
    }
    console.warn("SecureStore.deleteItemAsync not available");
  } catch (err) {
    console.warn("Error in removeItem:", err);
  }
}
