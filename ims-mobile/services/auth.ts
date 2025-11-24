// services/auth.ts
import api from "./api";

interface LoginPayload {
  username: string;
  password: string;
}

export async function loginUser(payload: LoginPayload) {
  const res = await api.post("/auth/login", payload);
  return res.data; // { access_token, role, user_id }
}
