// src/stores/navigation.js
import { defineStore } from "pinia";

export const useNavigationStore = defineStore("navigation", {
  state: () => ({
    // Bloquea la navegación del navegador (back/forward/escribir URL)
    locked: true,
    // Pase para permitir UNA navegación programática (se consume en el guard)
    bypassOnce: false,
  }),
  actions: {
    allowNextOnce() {
      this.bypassOnce = true;
    },
    lock() {
      this.locked = true;
    },
    unlock() {
      this.locked = false;
    },
  },
});
