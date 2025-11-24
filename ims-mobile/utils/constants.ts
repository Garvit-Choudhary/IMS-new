// utils/constants.ts
import { Platform } from "react-native";
import Constants from "expo-constants";

/**
 * This file ensures API_BASE_URL works on:
 * - Expo Go (LAN mode)
 * - Physical devices
 * - Android emulator (10.0.2.2)
 * - iOS simulator (localhost)
 * - Production
 */

// Default (Web + iOS simulator fallback)
let localURL = "http://127.0.0.1:8000";

// 📌 Get Expo LAN IP (works for physical devices)
const debuggerHost = Constants?.debuggerHost;
// e.g., "192.168.1.25:19000"

if (debuggerHost) {
  const lanIP = debuggerHost.split(":")[0];
  if (lanIP && lanIP.match(/\d+\.\d+\.\d+\.\d+/)) {
    localURL = `http://${lanIP}:8000`;
  }
}

// 📌 Android Emulator (special localhost mapping)
if (Platform.OS === "android" && !debuggerHost) {
  localURL = "http://10.0.2.2:8000";
}

// 📌 iOS Simulator
if (Platform.OS === "ios" && !debuggerHost) {
  localURL = "http://localhost:8000";
}

// 📌 Production URL
const productionURL = "https://api.yourdomain.com";

// 🔥 Final export
export const API_BASE_URL = __DEV__ ? localURL : productionURL;

console.log("🔥 IMS API Base URL:", API_BASE_URL);
