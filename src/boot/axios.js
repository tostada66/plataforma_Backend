import { boot } from "quasar/wrappers";
import axios from "axios";

// Usa proxy de Quasar: /api -> http://127.0.0.1:8000 (o VITE_API_BASE si quieres)
export const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

// ⬇️ Agrega Authorization si hay token en sessionStorage.auth
api.interceptors.request.use((config) => {
  const raw = sessionStorage.getItem("auth");
  if (raw) {
    try {
      const { token } = JSON.parse(raw);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {}
  }
  return config;
});

export default boot(({ app }) => {
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});
