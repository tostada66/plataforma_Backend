// Pinia store muy simple para forzar recarga del avatar en toda la app
import { defineStore } from "pinia";

export const useProfileStore = defineStore("profile", {
  state: () => ({
    avatarVersion: Date.now(), // inicia con timestamp actual
  }),
  actions: {
    bumpAvatarVersion() {
      // nuevo timestamp = bust cache inmediato
      this.avatarVersion = Date.now();
      // si quieres persistir entre tabs o recargas:
      sessionStorage.setItem("avatarVersion", String(this.avatarVersion));
    },
    loadAvatarVersion() {
      const v = Number(sessionStorage.getItem("avatarVersion"));
      if (v) this.avatarVersion = v;
    },
  },
});
