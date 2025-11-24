import { create } from "zustand";
import { API_BASE_URL } from "../utils/constants";

interface StudentState {
  summary: any;
  notifications: any[];
  fetchDashboard: (studentId: string) => Promise<void>;
}

export const useStudentStore = create<StudentState>((set) => ({
  summary: {},
  notifications: [],
  fetchDashboard: async (studentId) => {
    const res = await fetch(`${API_BASE_URL}/students/${studentId}/dashboard`);
    const data = await res.json();
    set({ summary: data.summary, notifications: data.notifications });
  },
}));
