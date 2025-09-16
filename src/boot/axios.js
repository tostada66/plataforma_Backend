// src/boot/axios.js
import { boot } from "quasar/wrappers";
import axios from "axios";

// Instancia base. Usa el proxy de Quasar: /api -> backend
export const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

// --- Helper para setear/quitar el Authorization de forma centralizada ---
export function setAuthHeader(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

// Interceptor de request: si hay sesión guardada en sessionStorage, añade el token
api.interceptors.request.use((config) => {
  try {
    const raw = sessionStorage.getItem("auth");
    if (raw) {
      const { token } = JSON.parse(raw);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {}
  return config;
});

// (Opcional) Interceptor de respuesta: puedes centralizar manejo 401, etc.
// api.interceptors.response.use(
//   (res) => res,
//   (err) => Promise.reject(err)
// );

export default boot(({ app }) => {
  // Exponer axios y api en this.$axios / this.$api si usas Options API
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});
