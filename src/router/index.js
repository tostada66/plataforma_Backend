// src/router/index.js
import { route } from "quasar/wrappers";
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from "vue-router";
import routes from "./routes";

export default route(async function () {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === "history"
    ? createWebHistory
    : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  const { useAuthStore } = await import("src/stores/auth");
  const { useSessionLockStore } = await import("src/stores/sessionLock");

  Router.beforeEach((to, from, next) => {
    const auth = useAuthStore();
    const lock = useSessionLockStore();

    // Bloqueo global (salvo bypass)
    if (!lock.canNavigate) {
      return next(false);
    }
    if (lock.bypassOnce) lock.consumeBypass();

    // 1) Rutas protegidas
    if (to.meta?.requiresAuth && !auth.isLoggedIn) {
      return next({ path: "/login" });
    }

    // 2) Usuario logueado sin rol -> forzar selección
    if (
      auth.isLoggedIn &&
      auth.user &&
      !auth.user.rol &&
      to.path !== "/choose-role"
    ) {
      return next({ path: "/choose-role" });
    }

    // 3) Usuario con rol que intenta ir a /choose-role -> dashboard
    if (auth.isLoggedIn && auth.user?.rol && to.path === "/choose-role") {
      return next({ path: "/DashboardPage" });
    }

    next();
  });

  // Cuando el router esté listo, activamos el bloqueo
  Router.isReady().then(() => {
    const lock = useSessionLockStore();
    lock.lock(); // desde aquí sólo se navega con allowOnce()
  });

  return Router;
});
