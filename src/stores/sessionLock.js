// src/stores/sessionLock.js
import { defineStore } from "pinia";

/**
 * Arrancamos desbloqueado para permitir la 1ª navegación (/ -> /login).
 * Luego el router lo bloqueará tras montarse.
 */
export const useSessionLockStore = defineStore("sessionLock", {
  state: () => ({
    locked: false, // desbloqueado al inicio
    bypassOnce: false, // permite 1 navegación programática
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
    },
    allowOnce() {
      this.bypassOnce = true;
    },
    consumeBypass() {
      this.bypassOnce = false;
    },
  },
});
