// src/stores/auth.js
import { defineStore } from "pinia";
import { api } from "boot/axios";

const saveSession = (token, user) => {
  try {
    sessionStorage.setItem("auth", JSON.stringify({ token, user }));
  } catch {}
};
const clearSession = () => {
  try {
    sessionStorage.removeItem("auth");
  } catch {}
};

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
      saveSession(token, user);
    },
    clear() {
      this.token = null;
      this.user = null;
      this.errors = null;
      clearSession();
    },

    /**
     * Acepta login como correo o como usuario.
     * Si contiene '@' → { correo }, si no → { nombreusuario }.
     */
    async login({ login, password }) {
      try {
        this.errors = null;

        const payload = (login || "").includes("@")
          ? { correo: login, password }
          : { nombreusuario: login, password };

        const { data } = await api.post("/login", payload);

        const token = data?.token;
        const user = data?.user || data?.usuario || null;
        if (!token || !user) throw new Error("Respuesta inválida del servidor");

        this.setSession(token, user);
        return this.user;
      } catch (e) {
        this.clear(); // limpia estado + sessionStorage
        // Guarda detalle para lectura opcional desde UI
        this.errors = e?.response?.data || { message: e.message };
        // Re-lanza para que la vista muestre el mensaje
        throw e;
      }
    },

    async fetchMe() {
      if (!this.token) return null;
      const { data } = await api.get("/me");
      this.user = { ...(this.user || {}), ...(data || {}) };
      saveSession(this.token, this.user);
      return this.user;
    },

    async chooseRole(rol) {
      if (!this.token) throw new Error("No autenticado");
      const { data } = await api.post("/me/role", { rol });
      if (data?.user) this.user = data.user;
      else await this.fetchMe();
      saveSession(this.token, this.user);
      return this.user;
    },

    logout() {
      this.clear();
    },
  },
});
