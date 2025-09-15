// src/stores/auth.js
import { defineStore } from "pinia";
import { api } from "boot/axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: null,
    user: null,
    errors: null,
  }),
  getters: {
    isLoggedIn: (s) => !!s.token,
  },
  actions: {
    setSession(token, user) {
      this.token = token;
      this.user = user;
      this.errors = null;
    },
    clear() {
      this.token = null;
      this.user = null;
      this.errors = null;
    },

    async login({ login, password }) {
      try {
        this.errors = null;
        const { data } = await api.post("/login", { login, password });
        const token = data?.token;
        const user = data?.user || data?.usuario || null;
        if (!token || !user) throw new Error("Respuesta inválida del servidor");
        this.setSession(token, user);
        return this.user;
      } catch (e) {
        this.clear();
        this.errors = e?.response?.data || { message: e.message };
        throw e;
      }
    },

    async fetchMe() {
      if (!this.token) return null;
      const { data } = await api.get("/me");
      // mezcla conservando token
      this.user = { ...(this.user || {}), ...(data || {}) };
      return this.user;
    },

    async chooseRole(rol) {
      if (!this.token) throw new Error("No autenticado");
      const { data } = await api.post("/me/role", { rol });
      // Si el backend devuelve user actualizado, úsalo:
      if (data?.user) this.user = data.user;
      else await this.fetchMe();
      return this.user;
    },

    logout() {
      // Si tienes endpoint /logout, podrías llamarlo aquí.
      this.clear();
    },
  },
});
