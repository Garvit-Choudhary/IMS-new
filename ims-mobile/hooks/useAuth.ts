// hooks/useAuth.ts
import { useRouter } from "expo-router";
import { useAuthStore } from "../store/authStore";
import { saveItem, removeItem } from "../utils/storage";
import { loginUser } from "../services/auth";
import { Alert } from "react-native";

export function useAuth() {
  const router = useRouter();
  const { setAuth, logout } = useAuthStore();

  const handleLogin = async (username: string, password: string) => {
    try {
      // Call backend login API
      const res = await loginUser({ username, password });
      const { access_token, role, user_id } = res;

      // ✅ Persist credentials securely
      await saveItem("token", access_token);
      await saveItem("role", role);
      await saveItem("userId", user_id);
      await saveItem("username", username);

      // ✅ Update global auth state
      setAuth(access_token, role, user_id, username);

      // ✅ Redirect based on role
      if (role === "admin") router.replace("/institute_admin/dashboard");
      else if (role === "teacher") router.replace("/teacher/dashboard");
      else if (role === "student") router.replace("/student/dashboard");
      else Alert.alert("Unknown role");

    } catch (err: any) {
      console.error("Login Error:", err);
      Alert.alert("Login Failed", err?.response?.data?.detail || "Invalid credentials");
    }
  };

  const handleLogout = async () => {
    try {
      await removeItem("token");
      await removeItem("role");
      await removeItem("userId");
      await removeItem("username");
      logout();
      router.replace("../app/(auth)/login");
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  return { handleLogin, handleLogout };
}
