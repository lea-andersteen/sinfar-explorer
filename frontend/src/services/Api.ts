
// src/services/httpClient.ts
// Configuration d'Axios avec gestion des tokens d'authentification
import axios from "axios";
import { useAuthStore } from "../stores/authStore";

const VITE_BACKEND_URL="https://boiler-api.localhost"

console.log("Backend URL:", VITE_BACKEND_URL);
const api = axios.create({
  baseURL: VITE_BACKEND_URL,
  headers: { "Content-Type": "application/json" },
});

// Interceptor pour ajouter le token
api.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`;
  }
  return config;
});

// Interceptor pour gérer le refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const authStore = useAuthStore();
    if (error.response?.status === 401) {
        authStore.clearToken();
        window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;