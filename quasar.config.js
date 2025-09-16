/* eslint-env node */
const { configure } = require("quasar/wrappers");
export default boot(() => {
  const auth = useAuthStore();
  auth.loadFromStorage(); // restaura token+user y pone Authorization por defecto
});
module.exports = configure(function () {
  return {
    // ==== Boot files ====
    boot: ["pinia", "axios"],

    // ==== CSS global ====
    css: ["app.scss"],

    // ==== Extras (iconos / fuentes) ====
    extras: ["roboto-font", "material-icons"],

    // ==== Build / Vite ====
    build: {
      vueRouterMode: "hash", // 'hash' o 'history'
      target: {
        browser: ["es2019", "edge88", "firefox78", "chrome87", "safari13.1"],
      },
      // Plugin de verificación (ESLint) durante dev/build
      vitePlugins: [
        [
          "vite-plugin-checker",
          { eslint: { lintCommand: 'eslint "./**/*.{js,mjs,cjs,vue}"' } },
        ],
      ],
    },

    // ==== Dev Server (Proxy /api -> Laravel) ====
    devServer: {
      port: 9000,
      https: false,
      open: false,
      proxy: {
        "/api": {
          target: "http://127.0.0.1:8000",
          changeOrigin: true,
          secure: false,
          // pathRewrite no es necesario; dejamos /api tal cual
        },
      },
    },

    // ==== Quasar Framework ====
    framework: {
      config: {
        // Paleta centralizada para toda la app
        brand: {
          primary: "#b83a2d", // rojo ladrillo (tu primario)
          secondary: "#ecf0f1", // gris claro
          accent: "#ff6b6b", // coral rosado
          dark: "#111836", // fondo oscuro
          positive: "#4e6851", // éxito (verde apagado)
          negative: "#ff6b6b", // usa el accent como negativo
          info: "#3498db", // azul info
          warning: "#f39c12", // naranja warning
        },
      },
      plugins: [],
    },

    // ==== Animations (opcional) ====
    animations: [],

    // ==== SSR / PWA / Capacitor / Electron (sin cambios) ====
    ssr: {
      pwa: false,
      prodPort: 3000,
      middlewares: ["render"],
    },

    pwa: {
      workboxMode: "generateSW",
      injectPwaMetaTags: true,
      swFilename: "sw.js",
      manifestFilename: "manifest.json",
      useCredentialsForManifestTag: false,
    },

    capacitor: { hideSplashscreen: true },

    electron: {
      inspectPort: 5858,
      bundler: "packager",
      builder: { appId: "broasteria-crispycrujiente" },
    },

    bex: { contentScripts: ["my-content-script"] },
  };
});
