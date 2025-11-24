// services/teacher.ts
import * as SecureStore from "expo-secure-store";
import Constants from "expo-constants";

const DEFAULT_API = "http://127.0.0.1:8000";
export const API_BASE_URL =
  (Constants.manifest?.extra?.API_BASE_URL as string) || DEFAULT_API;

async function getAuthHeader(): Promise<Record<string, string>> {
  const token = await SecureStore.getItemAsync("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function teacherFetch(path: string, options: RequestInit = {}) {
  const headers = await getAuthHeader();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...headers,
    },
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.message || "API error");
  return json;
}

// ---------------------
// TEACHER API METHODS
// ---------------------
export const TeacherService = {
  me() {
    return teacherFetch("/api/teacher/me");
  },
  classInstances() {
    return teacherFetch("/api/teacher/classinstances");
  },
  classStudents(classId: string) {
    return teacherFetch(`/api/teacher/classinstances/${classId}/students`);
  },
  postAttendance(classId: string, payload: any) {
    return teacherFetch(`/api/teacher/classinstances/${classId}/attendance`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  attendanceHistory(classId: string, from: string, to: string) {
    const query = `?from=${from}&to=${to}`;
    return teacherFetch(`/api/teacher/classinstances/${classId}/attendance${query}`);
  }

};
