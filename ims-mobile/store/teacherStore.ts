// store/teacherStore.ts
import { create } from "zustand";
import { API_BASE_URL } from "../utils/constants";

interface TeacherState {
  classes: any[];
  homeworkPending: number;
  attendanceSummary: any;
  fetchDashboard: (teacherId: string) => Promise<void>;
}

export const useTeacherStore = create<TeacherState>((set) => ({
  classes: [], // ✅ safe defaults prevent undefined errors
  homeworkPending: 0,
  attendanceSummary: {},

  fetchDashboard: async (teacherId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/teachers/${teacherId}/dashboard`, {
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        console.warn("Dashboard fetch failed:", res.status, res.statusText);
        return;
      }

      const data = await res.json();

      set({
        classes: Array.isArray(data.classes) ? data.classes : [],
        homeworkPending: Number(data.homeworkPending) || 0,
        attendanceSummary: data.attendanceSummary || {},
      });
    } catch (err) {
      console.error("fetchDashboard error:", err);
      // keep current state on error
    }
  },
}));
