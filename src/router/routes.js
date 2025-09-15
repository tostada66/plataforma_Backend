// src/router/routes.js
const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      // Home -> login
      { path: "", redirect: { name: "login" } },

      // Públicas
      {
        path: "login",
        name: "login",
        component: () => import("pages/LoginPage.vue"),
      },
      {
        path: "register",
        name: "register",
        component: () => import("pages/RegisterPage.vue"),
      },

      // Onboarding (auth)
      {
        path: "onboarding/experience",
        name: "onboarding-experience",
        component: () => import("pages/StudentExperienceLevel.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "onboarding/personalize",
        name: "onboarding-personalize",
        component: () => import("pages/StudentPersonalization.vue"),
        meta: { requiresAuth: true },
      },

      // Perfil (auth) — SOLO ESTAS TRES rutas
      {
        path: "profile/view",
        name: "profile-view",
        component: () => import("pages/ProfileViewCard.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "profile/edit",
        name: "profile-edit",
        component: () => import("pages/ProfilePage.vue"),
        meta: { requiresAuth: true },
      },
      // /profile redirige a la vista
      { path: "profile", redirect: { name: "profile-view" } },

      // Elegir rol (auth)
      {
        path: "choose-role",
        name: "choose-role",
        component: () => import("pages/ChooseRolePage.vue"),
        meta: { requiresAuth: true },
      },

      // Dashboard (auth) — usa minúsculas en el path
      {
        path: "dashboard",
        name: "dashboard",
        component: () => import("pages/DashboardPage.vue"),
        meta: { requiresAuth: true },
      },
    ],
  },

  // 404 (catch-all)
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
