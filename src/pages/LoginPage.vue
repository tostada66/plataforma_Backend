<template>
  <div class="login-container">
    <!-- Izquierda: formulario -->
    <div class="login-form-section">
      <div class="form-wrapper">
        <!-- Logo -->
        <div class="logo-container">
          <div class="logo-icon">E</div>
          <div class="logo-title unselectable">EduPlatform</div>
        </div>

        <!-- Bienvenida -->
        <div class="welcome-section">
          <div class="welcome-title unselectable">¡Bienvenido de vuelta!</div>
          <div class="welcome-subtitle unselectable">
            Accede con tu cuenta para continuar tu aprendizaje
          </div>
        </div>

        <!-- Error general -->
        <div v-if="errors.general" class="error-banner q-mb-md">
          {{ errors.general }}
        </div>

        <!-- Formulario -->
        <form
          @submit.prevent="handleLogin"
          class="login-form"
          autocomplete="on"
        >
          <!-- Login (correo o usuario) -->
          <div class="input-group">
            <div class="input-label unselectable">
              Correo o nombre de usuario
            </div>
            <div class="input-wrapper">
              <q-icon name="person" class="input-icon" />
              <input
                id="login"
                v-model.trim="loginForm.login"
                type="text"
                inputmode="email"
                class="form-input"
                placeholder="tucorreo@ejemplo.com o tu_usuario"
                :class="{ error: !!errors.login }"
                @blur="validateLogin"
                autocomplete="username"
                required
              />
            </div>
            <span v-if="errors.login" class="error-message">{{
              errors.login
            }}</span>
          </div>

          <!-- Password -->
          <div class="input-group">
            <div class="input-label unselectable">Contraseña</div>
            <div class="input-wrapper">
              <q-icon name="lock" class="input-icon" />
              <input
                id="password"
                v-model="loginForm.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="Ingresa tu contraseña"
                :class="{ error: !!errors.password }"
                @blur="validatePassword"
                autocomplete="current-password"
                required
              />
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="password-toggle"
                @click="showPassword = !showPassword"
              />
            </div>
            <span v-if="errors.password" class="error-message">{{
              errors.password
            }}</span>
          </div>

          <!-- Olvido contraseña (izquierda) -->
          <div class="form-options single">
            <a class="forgot-link" href="#" @click.prevent="openIdentityDialog">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <!-- Botón login -->
          <button
            type="submit"
            class="login-btn"
            :class="{ loading: isLoading }"
            :disabled="isLoading"
          >
            <q-spinner v-if="isLoading" class="btn-spinner" />
            <span v-else>Iniciar Sesión</span>
          </button>
        </form>

        <!-- Registro -->
        <div class="signup-section">
          <div class="signup-text unselectable">
            ¿No tienes cuenta?
            <!-- usamos botón para hacer allowOnce() antes de navegar -->
            <a href="#" class="signup-link" @click.prevent="goRegister"
              >Regístrate aquí</a
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Derecha: decorativo -->
    <div class="decorative-section">
      <div class="decorative-content">
        <div class="floating-elements">
          <div class="floating-card card-1">
            <q-icon name="school" class="card-icon" />
            <div class="card-title unselectable">Aprende</div>
            <div class="card-text unselectable">
              Miles de cursos esperándote
            </div>
          </div>
          <div class="floating-card card-2">
            <q-icon name="trending_up" class="card-icon" />
            <div class="card-title unselectable">Progresa</div>
            <div class="card-text unselectable">Sigue tu evolución</div>
          </div>
          <div class="floating-card card-3">
            <q-icon name="emoji_events" class="card-icon" />
            <div class="card-title unselectable">Logra</div>
            <div class="card-text unselectable">Obtén certificaciones</div>
          </div>
        </div>

        <div class="pattern-overlay">
          <svg viewBox="0 0 400 400" class="pattern-svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(255,255,255,0.10)"
                  stroke-width="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>
    </div>

    <!-- ============ DIALOG 1: Verificación de identidad ============ -->
    <q-dialog
      v-model="identityDialog.open"
      persistent
      transition-show="scale"
      transition-hide="scale"
    >
      <q-card class="dialog-card">
        <q-card-section>
          <div class="dialog-title unselectable">Verifica tu identidad</div>
          <div class="dialog-subtitle unselectable">
            Ingresa los datos de tu registro
          </div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <div>
            <div class="input-label small unselectable">Nombres</div>
            <input
              v-model.trim="identityDialog.form.nombres"
              class="form-input"
              placeholder="Tus nombres"
              :class="{ error: !!identityDialog.errors.nombres }"
            />
            <small v-if="identityDialog.errors.nombres" class="error-message">
              {{ identityDialog.errors.nombres }}
            </small>
          </div>

          <div>
            <div class="input-label small unselectable">Apellidos</div>
            <input
              v-model.trim="identityDialog.form.apellidos"
              class="form-input"
              placeholder="Tus apellidos"
              :class="{ error: !!identityDialog.errors.apellidos }"
            />
            <small v-if="identityDialog.errors.apellidos" class="error-message">
              {{ identityDialog.errors.apellidos }}
            </small>
          </div>

          <div>
            <div class="input-label small unselectable">Nombre de usuario</div>
            <input
              v-model.trim="identityDialog.form.nombreusuario"
              class="form-input"
              placeholder="tu_usuario"
              :class="{ error: !!identityDialog.errors.nombreusuario }"
            />
            <small
              v-if="identityDialog.errors.nombreusuario"
              class="error-message"
            >
              {{ identityDialog.errors.nombreusuario }}
            </small>
          </div>

          <div
            v-if="identityDialog.errors.general"
            class="error-banner q-mt-sm"
          >
            {{ identityDialog.errors.general }}
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn
            flat
            color="grey-5"
            label="Cancelar"
            v-close-popup
            :disable="identityDialog.loading"
          />
          <q-btn
            unelevated
            color="primary"
            :label="identityDialog.loading ? 'Verificando...' : 'Siguiente'"
            :loading="identityDialog.loading"
            @click="verifyIdentity"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- ============ DIALOG 2: Nueva contraseña (con “ojito”) ============ -->
    <q-dialog
      v-model="resetDialog.open"
      persistent
      transition-show="scale"
      transition-hide="scale"
    >
      <q-card class="dialog-card">
        <q-card-section>
          <div class="dialog-title unselectable">Restablecer contraseña</div>
          <div class="dialog-subtitle unselectable">
            Crea tu nueva contraseña (mín. 8, con letras y números)
          </div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <!-- Nueva contraseña -->
          <div>
            <div class="input-label small unselectable">Nueva contraseña</div>
            <div class="password-wrapper">
              <input
                v-model="resetDialog.form.password"
                :type="showResetPass ? 'text' : 'password'"
                class="form-input"
                placeholder="Mínimo 8 caracteres"
                :class="{ error: !!resetDialog.errors.password }"
                autocomplete="new-password"
                minlength="8"
                @keydown="onResetPasswordKeyDown"
                @focus="resetFocused.password = true"
                @blur="resetFocused.password = false"
              />
              <button
                type="button"
                class="toggle-pass"
                :aria-label="
                  showResetPass ? 'Ocultar contraseña' : 'Mostrar contraseña'
                "
                @click="showResetPass = !showResetPass"
              >
                <q-icon
                  :name="showResetPass ? 'visibility_off' : 'visibility'"
                />
              </button>
            </div>

            <small v-if="resetFocused.password" class="help-text">
              Usa al menos 8 caracteres; mejor si mezclas mayúsculas, minúsculas
              y números.
            </small>
            <small
              v-if="resetFocused.password && capsLockOnReset"
              class="help-text warning"
            >
              Bloq Mayús está activado.
            </small>

            <div v-if="resetFocused.password" class="strength">
              Fortaleza:
              <strong :class="'lvl-' + resetPasswordScore">{{
                resetPasswordLabel
              }}</strong>
              <div class="bar">
                <span
                  :style="{ width: resetPasswordPercent + '%' }"
                  :class="'lvl-' + resetPasswordScore"
                />
              </div>
            </div>

            <small v-if="resetDialog.errors.password" class="error-message">
              {{ resetDialog.errors.password }}
            </small>
          </div>

          <!-- Confirmar contraseña -->
          <div>
            <div class="input-label small unselectable">
              Confirmar contraseña
            </div>
            <div class="password-wrapper">
              <input
                v-model="resetDialog.form.password_confirmation"
                :type="showResetConfirm ? 'text' : 'password'"
                class="form-input"
                placeholder="Repite la contraseña"
                :class="{ error: !!resetDialog.errors.password_confirmation }"
                autocomplete="new-password"
                @focus="resetFocused.password_confirmation = true"
                @blur="resetFocused.password_confirmation = false"
              />
              <button
                type="button"
                class="toggle-pass"
                :aria-label="
                  showResetConfirm
                    ? 'Ocultar confirmación'
                    : 'Mostrar confirmación'
                "
                @click="showResetConfirm = !showResetConfirm"
              >
                <q-icon
                  :name="showResetConfirm ? 'visibility_off' : 'visibility'"
                />
              </button>
            </div>

            <small v-if="resetFocused.password_confirmation" class="help-text">
              Debe coincidir exactamente con tu contraseña.
            </small>

            <small
              v-if="resetDialog.errors.password_confirmation"
              class="error-message"
            >
              {{ resetDialog.errors.password_confirmation }}
            </small>
          </div>

          <div v-if="resetDialog.errors.general" class="error-banner q-mt-sm">
            {{ resetDialog.errors.general }}
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn
            flat
            color="grey-5"
            label="Cancelar"
            v-close-popup
            :disable="resetDialog.loading"
          />
          <q-btn
            unelevated
            color="primary"
            :label="
              resetDialog.loading ? 'Guardando...' : 'Guardar y continuar'
            "
            :loading="resetDialog.loading"
            @click="doResetPassword"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "src/stores/auth";
import { useSessionLockStore } from "src/stores/sessionLock";
import { api } from "boot/axios";

export default {
  name: "LoginPage",
  setup() {
    // 👈 Asegúrate de tener esto
    const router = useRouter();
    const auth = useAuthStore();
    const lock = useSessionLockStore();

    const isLoading = ref(false);
    const showPassword = ref(false);

    // ===== Estado del login
    const loginForm = reactive({ login: "", password: "" });
    const errors = reactive({ login: "", password: "", general: "" });

    const validateLogin = () => {
      const v = loginForm.login.trim();
      if (!v) {
        errors.login = "Este campo es obligatorio";
        return false;
      }
      errors.login = "";
      return true;
    };
    const validatePassword = () => {
      const p = (loginForm.password || "").trim();
      if (!p) {
        errors.password = "Este campo es obligatorio";
        return false;
      }
      errors.password = "";
      return true;
    };

    const handleLogin = async () => {
      if (!validateLogin() || !validatePassword()) return;
      isLoading.value = true;
      errors.general = "";
      try {
        await auth.login({
          login: loginForm.login,
          password: loginForm.password,
        });
        await auth.fetchMe();

        lock.allowOnce(); // 👈 habilita una navegación
        if (auth.user?.rol) router.push({ name: "dashboard" });
        else router.push({ name: "choose-role" });
      } catch (error) {
        const msg =
          error?.response?.data?.message ||
          (error?.code === "ERR_NETWORK"
            ? "No se pudo conectar con el servidor."
            : "No fue posible iniciar sesión");
        errors.general = msg;
      } finally {
        isLoading.value = false;
      }
    };

    // 👇 Botón “Regístrate aquí”
    const goRegister = () => {
      lock.allowOnce();
      router.push({ name: "register" });
    };

    // ======= Recup. contraseña (igual que ya te pasé) =======
    const identityDialog = reactive({
      open: false,
      loading: false,
      form: { nombres: "", apellidos: "", nombreusuario: "" },
      errors: { nombres: "", apellidos: "", nombreusuario: "", general: "" },
    });
    const resetDialog = reactive({
      open: false,
      loading: false,
      token: "",
      form: { password: "", password_confirmation: "" },
      errors: { password: "", password_confirmation: "", general: "" },
    });

    const showResetPass = ref(false);
    const showResetConfirm = ref(false);
    const capsLockOnReset = ref(false);
    const resetFocused = reactive({
      password: false,
      password_confirmation: false,
    });

    const onResetPasswordKeyDown = (ev) => {
      if (ev?.getModifierState)
        capsLockOnReset.value = ev.getModifierState("CapsLock");
    };

    const resetPasswordScore = computed(() => {
      const v = resetDialog.form.password || "";
      let s = 0;
      if (v.length >= 8) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      if (v.length >= 12) s++;
      return Math.min(s, 4);
    });
    const resetPasswordPercent = computed(
      () => (resetPasswordScore.value / 4) * 100
    );
    const resetPasswordLabel = computed(
      () =>
        ["Muy débil", "Débil", "Media", "Fuerte", "Muy fuerte"][
          resetPasswordScore.value
        ] || "Muy débil"
    );

    const openIdentityDialog = () => {
      identityDialog.form.nombres = "";
      identityDialog.form.apellidos = "";
      identityDialog.form.nombreusuario = "";
      identityDialog.errors = {
        nombres: "",
        apellidos: "",
        nombreusuario: "",
        general: "",
      };

      resetDialog.open = false;
      resetDialog.loading = false;
      resetDialog.token = "";
      resetDialog.form.password = "";
      resetDialog.form.password_confirmation = "";
      resetDialog.errors = {
        password: "",
        password_confirmation: "",
        general: "",
      };

      showResetPass.value = false;
      showResetConfirm.value = false;

      identityDialog.open = true;
    };

    const validateIdentity = () => {
      let ok = true;
      identityDialog.errors = {
        nombres: "",
        apellidos: "",
        nombreusuario: "",
        general: "",
      };
      const nameRegex = /^[A-Za-zÀ-ÿ'´`.\s-]{2,}$/;
      if (!nameRegex.test(identityDialog.form.nombres)) {
        identityDialog.errors.nombres =
          "Ingresa tus nombres tal como en el registro";
        ok = false;
      }
      if (!nameRegex.test(identityDialog.form.apellidos)) {
        identityDialog.errors.apellidos =
          "Ingresa tus apellidos tal como en el registro";
        ok = false;
      }
      if (!identityDialog.form.nombreusuario.trim()) {
        identityDialog.errors.nombreusuario =
          "El nombre de usuario es requerido";
        ok = false;
      }
      return ok;
    };

    const verifyIdentity = async () => {
      if (!validateIdentity()) return;
      identityDialog.loading = true;
      identityDialog.errors.general = "";
      try {
        const { data } = await api.post("/password/reset", {
          step: "verify",
          nombres: identityDialog.form.nombres,
          apellidos: identityDialog.form.apellidos,
          nombreusuario: identityDialog.form.nombreusuario,
        });
        const token = data?.reset_token || "";
        if (!token || token.length !== 40)
          throw new Error("Token inválido recibido del servidor.");
        resetDialog.token = token;
        identityDialog.open = false;

        resetDialog.form.password = "";
        resetDialog.form.password_confirmation = "";
        resetDialog.errors = {
          password: "",
          password_confirmation: "",
          general: "",
        };
        showResetPass.value = false;
        showResetConfirm.value = false;

        resetDialog.open = true;
      } catch (e) {
        identityDialog.errors.general =
          e?.response?.data?.message ||
          e?.message ||
          "No pudimos verificar los datos.";
      } finally {
        identityDialog.loading = false;
      }
    };

    const validateNewPassword = () => {
      resetDialog.errors.password = "";
      resetDialog.errors.password_confirmation = "";
      const p = resetDialog.form.password || "";
      const c = resetDialog.form.password_confirmation || "";
      const strongPassRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
      if (!strongPassRegex.test(p)) {
        resetDialog.errors.password =
          "Debe tener mínimo 8 caracteres, con letras y números.";
        return false;
      }
      if (p !== c) {
        resetDialog.errors.password_confirmation =
          "Las contraseñas no coinciden.";
        return false;
      }
      return true;
    };

    const doResetPassword = async () => {
      if (!validateNewPassword()) return;
      if (!resetDialog.token || resetDialog.token.length !== 40) {
        resetDialog.errors.general =
          "Token ausente o inválido. Vuelve a verificar tu identidad.";
        return;
      }
      resetDialog.loading = true;
      resetDialog.errors.general = "";
      try {
        await api.post("/password/reset", {
          step: "update",
          reset_token: resetDialog.token,
          password: resetDialog.form.password,
          password_confirmation: resetDialog.form.password_confirmation,
        });
        resetDialog.open = false;
        loginForm.login = identityDialog.form.nombreusuario;
        if (typeof window !== "undefined" && window.$q?.notify) {
          window.$q.notify({
            type: "positive",
            message: "Contraseña actualizada. Ya puedes iniciar sesión.",
          });
        }
      } catch (e) {
        resetDialog.errors.general =
          e?.response?.data?.message ||
          "No fue posible actualizar la contraseña.";
      } finally {
        resetDialog.loading = false;
      }
    };

    return {
      // login
      loginForm,
      errors,
      isLoading,
      showPassword,
      validateLogin,
      validatePassword,
      handleLogin,
      goRegister,
      // recuperación
      identityDialog,
      resetDialog,
      openIdentityDialog,
      verifyIdentity,
      doResetPassword,
      // UI reset
      showResetPass,
      showResetConfirm,
      capsLockOnReset,
      resetFocused,
      onResetPasswordKeyDown,
      resetPasswordScore,
      resetPasswordPercent,
      resetPasswordLabel,
    };
  },
};
</script>

<style lang="scss" scoped>
@use "sass:color";

$primary: #b83a2d;
$accent: #ff6b6b;
$secondary: #ecf0f1;
$neutral: #7f8c8d;
$bg-dark: #111836;
$bg-card: #19193b;

/* ====== util: textos no editables/seleccionables ====== */
.unselectable {
  user-select: none;
  cursor: default;
}

/* Ayudas y fortaleza */
.help-text {
  color: $neutral;
  font-size: 12px;
}
.warning {
  color: #f39c12;
}
.strength {
  color: $neutral;
  font-size: 12px;
  display: grid;
  gap: 6px;
}
.strength .bar {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(124, 134, 153, 0.2);
  overflow: hidden;
}
.strength .bar span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #f7d794, #badc58, #6ab04c);
}

/* ====== Banner de error general ====== */
.error-banner {
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid $accent;
  color: $secondary;
  padding: 0.75rem 1rem;
  border-radius: 10px;
}

/* ====== Layout ====== */
.login-container {
  display: flex;
  min-height: 100vh;
  background: $bg-dark;
}
.login-form-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: $bg-dark;
  @media (max-width: 768px) {
    flex: none;
    width: 100%;
    padding: 1rem;
  }
}
.form-wrapper {
  width: 100%;
  max-width: 420px;
  padding: 2rem;
}

/* ====== Branding ====== */
.logo-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: center;
  user-select: none;
}
.logo-icon {
  width: 50px;
  height: 50px;
  background: $primary;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 24px;
  box-shadow: 0 8px 20px rgba(184, 58, 45, 0.3);
}
.logo-title {
  font-size: 28px;
  font-weight: 700;
  color: $accent;
  margin: 0;
}

/* ====== Texto bienvenida ====== */
.welcome-section {
  text-align: center;
  margin-bottom: 2rem;
}
.welcome-title {
  font-size: 32px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 0.5rem;
  line-height: 1.2;
}
.welcome-subtitle {
  font-size: 16px;
  color: $neutral;
  margin: 0;
  line-height: 1.5;
}

/* ====== Formulario ====== */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.input-label {
  font-size: 14px;
  font-weight: 600;
  color: $secondary;
  margin-bottom: 0.25rem;
  user-select: none;
  cursor: default;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.input-icon {
  position: absolute;
  left: 1rem;
  color: $neutral;
  font-size: 20px;
  z-index: 1;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  background: $bg-card;
  border: 2px solid rgba(124, 134, 153, 0.2);
  border-radius: 12px;
  color: $secondary;
  font-size: 16px;
  transition: all 0.3s ease;
  &::placeholder {
    color: $neutral;
  }
  &:focus {
    outline: none;
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.1);
  }
  &.error {
    border-color: $accent;
    box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
  }
}

/* Ojo para inputs inline (login) */
.password-toggle {
  position: absolute;
  right: 1rem;
  color: $neutral;
  cursor: pointer;
  font-size: 20px;
  transition: color 0.3s ease;
  &:hover {
    color: $primary;
  }
}

/* Wrapper y botón para ojito en diálogos (igual que registro) */
.password-wrapper {
  position: relative;
}
.toggle-pass {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: 0;
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0 4px;
  color: $secondary;
}

.error-message {
  font-size: 12px;
  color: $accent;
  margin-top: 0.25rem;
}

/* ====== Olvido contraseña (izquierda, color de marca) ====== */
.form-options.single {
  display: flex;
  justify-content: flex-start;
}
.forgot-link {
  font-size: 14px;
  color: $primary;
  text-decoration: none;
  transition: color 0.3s ease;
  &:hover {
    color: $accent;
  }
}

/* ====== Botón ====== */
.login-btn {
  width: 100%;
  padding: 1rem;
  background: $primary;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(184, 58, 45, 0.3);
  &:hover:not(:disabled) {
    background: color.adjust($primary, $lightness: -8%);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(184, 58, 45, 0.4);
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  &.loading {
    background: $neutral;
  }
}
.btn-spinner {
  width: 20px;
  height: 20px;
}

/* ====== Pie ====== */
.signup-section {
  text-align: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(124, 134, 153, 0.2);
}
.signup-text {
  font-size: 14px;
  color: $neutral;
  margin: 0;
}
.signup-link {
  color: $primary;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
  &:hover {
    color: $accent;
  }
}

/* ====== Decorativo ====== */
.decorative-section {
  flex: 1;
  background: linear-gradient(135deg, #b83a2d 0%, #111836 100%);
  position: relative;
  overflow: hidden;
  @media (max-width: 768px) {
    display: none;
  }
}
.decorative-content {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}
.floating-elements {
  position: relative;
  z-index: 2;
}
.floating-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  margin: 1rem;
  text-align: center;
  color: white;
  transform: translateY(0);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  animation: float 6s ease-in-out infinite;
  will-change: transform;
  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  }
  &.card-1 {
    animation-delay: 0s;
  }
  &.card-2 {
    animation-delay: 2s;
  }
  &.card-3 {
    animation-delay: 4s;
  }
}
.card-icon {
  font-size: 48px;
  margin-bottom: 1rem;
  display: block;
}
.card-title {
  font-size: 24px;
  margin-bottom: 0.5rem;
  font-weight: 700;
}
.card-text {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}
.pattern-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
}
.pattern-svg {
  width: 100%;
  height: 100%;
  opacity: 0.5;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-18px);
  }
}

/* ====== Diálogos ====== */
.dialog-card {
  width: 560px;
  max-width: 92vw;
  background: #141a33;
  color: $secondary;
  border-radius: 16px;
  border: 1px solid rgba(184, 58, 45, 0.25);
}
.dialog-title {
  font-size: 20px;
  font-weight: 800;
}
.dialog-subtitle {
  font-size: 14px;
  color: $neutral;
  margin-top: 4px;
}
.input-label.small {
  font-size: 13px;
  color: $secondary;
  margin-bottom: 6px;
}
.checkbox-label {
  color: $secondary;
  font-size: 14px;
}
</style>
