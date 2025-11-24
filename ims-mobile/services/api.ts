// services/api.ts
import axios from "axios";
import { getItem } from "../utils/storage";
import { API_BASE_URL } from "../utils/constants";

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Attach token from SecureStore (or localStorage on web)
api.interceptors.request.use(async (config) => {
  try {
    const token = await getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.warn("Error reading token from storage:", err);
  }
  return config;
});

export default api;
