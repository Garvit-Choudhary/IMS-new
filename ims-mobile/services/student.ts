// services/student.ts
import api from "./api";

// Fetch student dashboard data dynamically from backend
export async function getStudentDashboard(studentId: string) {
  try {
    const res = await api.get(`/students/${studentId}/dashboard`);
    return res.data;
  } catch (error: any) {
    console.error("❌ Error fetching student dashboard:", error?.message);
    throw error;
  }
}

// You can extend this file later for more endpoints:
export async function getStudentHomework(studentId: string) {
  const res = await api.get(`/students/${studentId}/homework`);
  return res.data;
}

export async function getStudentAttendance(studentId: string) {
  const res = await api.get(`/students/${studentId}/attendance`);
  return res.data;
}

export async function getStudentAnnouncements(studentId: string) {
  const res = await api.get(`/students/${studentId}/announcements`);
  return res.data;
}
