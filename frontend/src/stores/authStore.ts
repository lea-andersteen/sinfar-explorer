
// src/stores/authStore.ts
import { defineStore } from "pinia";

interface AuthState {
  token: string | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: localStorage.getItem("token")
  }),

  actions: {
    setToken(token: string) {
      this.token = token;
      localStorage.setItem("token", token);
    },

    clearToken() {
      this.token = null;
      localStorage.removeItem("token");
    },

       isAuthenticated(): boolean {
      return !!this.token;
    },
  }})
