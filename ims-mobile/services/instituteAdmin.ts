// services/instituteAdmin.ts
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

const DEFAULT_API = 'http://127.0.0.1:8000';
export const API_BASE_URL =
  (Constants.manifest?.extra?.API_BASE_URL as string) || DEFAULT_API;


// ---------- AUTH HEADER (FULLY TYPE-SAFE) ----------
async function getAuthHeader(): Promise<Record<string, string>> {
  const token = await SecureStore.getItemAsync('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}


// ---------- LOGIN ----------
export async function instituteLogin(payload: { email: string; password: string }) {
  const res = await fetch(`${API_BASE_URL}/api/institute/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.message || 'Login failed');
  return json;
}


// ---------- FETCH TEACHERS ----------
export async function getTeachers() {
  const headers = await getAuthHeader();

  const res = await fetch(`${API_BASE_URL}/api/institute/teachers`, {
    method: 'GET',
    headers: {
      ...headers
    },
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.message || 'Failed to fetch teachers');
  return json;
}


// ---------- CREATE TEACHER ----------
export async function createTeacher(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  qualification?: string;
  experience_years?: string | number;
  require_password_reset?: boolean;
}) {
  const headers = await getAuthHeader();

  const res = await fetch(`${API_BASE_URL}/api/institute/teachers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.message || 'Failed to create teacher');
  return json;
}
