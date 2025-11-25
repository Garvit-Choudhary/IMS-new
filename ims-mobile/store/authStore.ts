// store/authStore.ts
import { create } from "zustand";
import { getItem, saveItem, removeItem } from "../utils/storage";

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
    await Promise.all([
      saveItem("token", token),
      saveItem("role", role),
      saveItem("userId", userId),
      saveItem("username", username),
    ]);

    set({ token, role, userId, username });
  },

  clearAuth: async () => {
    await Promise.all([
      removeItem("token"),
      removeItem("role"),
      removeItem("userId"),
      removeItem("username"),
    ]);

    set({ token: null, role: null, userId: null, username: null });
  },

  loadAuth: async () => {
    const [token, role, userId, username] = await Promise.all([
      getItem("token"),
      getItem("role"),
      getItem("userId"),
      getItem("username"),
    ]);

    set({
      token: token || null,
      role: role || null,
      userId: userId || null,
      username: username || null,
    });
  },
}));
