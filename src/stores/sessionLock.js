// src/stores/sessionLock.js
import { defineStore } from "pinia";

/**
 * Desbloqueado al inicio para permitir la 1ª navegación (/ -> /login).
 * El router guard será quien bloquee rutas privadas según meta.requiresAuth.
 */
export const useSessionLockStore = defineStore("sessionLock", {
  state: () => ({
    locked: false, // bloquea rutas privadas cuando true
    bypassOnce: false, // permite 1 navegación programática (router.push)
  }),

  getters: {
    canNavigate: (s) => !s.locked || s.bypassOnce,
  },

  actions: {
    lock() {
      this.locked = true;
    },
    unlock() {
      this.locked = false;
      this.bypassOnce = false;
    },
    allowOnce() {
      this.bypassOnce = true;
    },
    consumeBypass() {
      this.bypassOnce = false;
    },
  },
});
