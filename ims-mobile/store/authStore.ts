// store/authStore.ts
import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

interface AuthState {
  token: string | null;
  role: string | null;
  userId: string | null;
  username: string | null;

  setAuth: (payload: {
    token: string;
    role: string;
    userId: string;
    username: string;
  }) => Promise<void>;

  clearAuth: () => Promise<void>;
  loadAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  role: null,
  userId: null,
  username: null,

  setAuth: async ({ token, role, userId, username }) => {
    await SecureStore.setItemAsync("token", token);
    await SecureStore.setItemAsync("role", role);
    await SecureStore.setItemAsync("userId", userId);
    await SecureStore.setItemAsync("username", username);

    set({ token, role, userId, username });
  },

  clearAuth: async () => {
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("role");
    await SecureStore.deleteItemAsync("userId");
    await SecureStore.deleteItemAsync("username");

    set({ token: null, role: null, userId: null, username: null });
  },

  loadAuth: async () => {
    const token = await SecureStore.getItemAsync("token");
    const role = await SecureStore.getItemAsync("role");
    const userId = await SecureStore.getItemAsync("userId");
    const username = await SecureStore.getItemAsync("username");

    set({
      token: token || null,
      role: role || null,
      userId: userId || null,
      username: username || null,
    });
  },
}));
