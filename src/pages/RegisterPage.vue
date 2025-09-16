<template>
  <div class="register-container">
    <!-- Floating Tech Shapes -->
    <div class="floating-shapes">
      <div class="shape shape1"></div>
      <div class="shape shape2"></div>
      <div class="shape shape3"></div>
      <div class="shape shape4"></div>
      <div class="shape shape5"></div>
    </div>

    <div
      class="form-wrapper"
      role="form"
      aria-labelledby="title"
      aria-describedby="subtitle"
    >
      <!-- Brand -->
      <div class="logo-container">
        <div class="logo-icon">E</div>
        <div class="logo-title no-select">EduPlatform</div>
      </div>

      <!-- Titular -->
      <div class="welcome-section">
        <div id="title" class="welcome-title no-select">Crear cuenta</div>
        <div id="subtitle" class="welcome-subtitle no-select">
          Regístrate para empezar a aprender
        </div>
      </div>

      <!-- Error global -->
      <div v-if="errors.general" class="error-banner q-mb-md" role="alert">
        {{ errors.general }}
      </div>

      <!-- Formulario -->
      <form
        @submit.prevent="onSubmit"
        class="register-form"
        autocomplete="on"
        novalidate
      >
        <div class="grid">
          <!-- Nombres -->
          <div
            class="input-group"
            :class="{ 'has-error': touched.nombres && fieldErrors.nombres }"
          >
            <label class="input-label" for="nombres">Nombres</label>
            <input
              id="nombres"
              v-model.trim="form.nombres"
              class="form-input"
              placeholder="Tus nombres"
              required
              minlength="2"
              maxlength="60"
              autocomplete="given-name"
              :aria-invalid="touched.nombres && !!fieldErrors.nombres"
              :aria-describedby="
                (focused.nombres ? 'nombres_help ' : '') +
                (touched.nombres && fieldErrors.nombres ? 'nombres_err' : '')
              "
              @focus="focused.nombres = true"
              @blur="
                focused.nombres = false;
                touch('nombres');
              "
            />
            <small v-if="focused.nombres" id="nombres_help" class="help-text">
              Ingresa tus nombres reales, mínimo 2 caracteres.
            </small>
            <small
              v-if="touched.nombres && fieldErrors.nombres"
              id="nombres_err"
              class="error-text"
            >
              {{ fieldErrors.nombres }}
            </small>
          </div>

          <!-- Apellidos -->
          <div
            class="input-group"
            :class="{ 'has-error': touched.apellidos && fieldErrors.apellidos }"
          >
            <label class="input-label" for="apellidos">Apellidos</label>
            <input
              id="apellidos"
              v-model.trim="form.apellidos"
              class="form-input"
              placeholder="Tus apellidos"
              required
              minlength="2"
              maxlength="60"
              autocomplete="family-name"
              :aria-invalid="touched.apellidos && !!fieldErrors.apellidos"
              :aria-describedby="
                (focused.apellidos ? 'apellidos_help ' : '') +
                (touched.apellidos && fieldErrors.apellidos
                  ? 'apellidos_err'
                  : '')
              "
              @focus="focused.apellidos = true"
              @blur="
                focused.apellidos = false;
                touch('apellidos');
              "
            />
            <small
              v-if="focused.apellidos"
              id="apellidos_help"
              class="help-text"
            >
              Apellido(s) como aparecen en tu documento.
            </small>
            <small
              v-if="touched.apellidos && fieldErrors.apellidos"
              id="apellidos_err"
              class="error-text"
            >
              {{ fieldErrors.apellidos }}
            </small>
          </div>

          <!-- Correo -->
          <div
            class="input-group"
            :class="{ 'has-error': touched.correo && fieldErrors.correo }"
          >
            <label class="input-label" for="correo">Correo</label>
            <input
              id="correo"
              v-model.trim="form.correo"
              type="email"
              class="form-input"
              placeholder="tucorreo@ejemplo.com"
              required
              inputmode="email"
              autocomplete="email"
              :aria-invalid="touched.correo && !!fieldErrors.correo"
              :aria-describedby="
                (focused.correo ? 'correo_help ' : '') +
                (touched.correo && fieldErrors.correo ? 'correo_err' : '')
              "
              @input="normalizeEmail"
              @focus="focused.correo = true"
              @blur="
                focused.correo = false;
                touch('correo');
              "
            />
            <small v-if="focused.correo" id="correo_help" class="help-text">
              Usa un correo válido al que tengas acceso (te enviaremos
              confirmación).
            </small>
            <small
              v-if="touched.correo && fieldErrors.correo"
              id="correo_err"
              class="error-text"
            >
              {{ fieldErrors.correo }}
            </small>
          </div>

          <!-- Nombre de usuario -->
          <div
            class="input-group"
            :class="{
              'has-error': touched.nombreusuario && fieldErrors.nombreusuario,
            }"
          >
            <label class="input-label" for="nombreusuario"
              >Nombre de usuario</label
            >
            <input
              id="nombreusuario"
              v-model="form.nombreusuario"
              class="form-input"
              placeholder="tu_usuario"
              required
              autocomplete="username"
              spellcheck="false"
              :aria-invalid="
                touched.nombreusuario && !!fieldErrors.nombreusuario
              "
              :aria-describedby="
                (focused.nombreusuario ? 'user_help ' : '') +
                (touched.nombreusuario && fieldErrors.nombreusuario
                  ? 'user_err'
                  : '')
              "
              @input="sanitizeUsername"
              @focus="focused.nombreusuario = true"
              @blur="
                focused.nombreusuario = false;
                touch('nombreusuario');
              "
            />
            <small
              v-if="focused.nombreusuario"
              id="user_help"
              class="help-text"
            >
              3–20 caracteres. Permitidos: letras, números, puntos y guión bajo.
              Sin espacios (ej. <span class="mono">juan_perez.23</span>).
            </small>
            <small
              v-if="touched.nombreusuario && fieldErrors.nombreusuario"
              id="user_err"
              class="error-text"
            >
              {{ fieldErrors.nombreusuario }}
            </small>
          </div>

          <!-- Contraseña -->
          <div
            class="input-group"
            :class="{ 'has-error': touched.password && fieldErrors.password }"
          >
            <label class="input-label" for="password">Contraseña</label>
            <div class="password-wrapper">
              <input
                :type="showPass ? 'text' : 'password'"
                id="password"
                v-model="form.password"
                class="form-input"
                placeholder="Mínimo 8 caracteres"
                required
                autocomplete="new-password"
                minlength="8"
                :aria-invalid="touched.password && !!fieldErrors.password"
                :aria-describedby="
                  (focused.password
                    ? 'pass_help pass_strength ' +
                      (capsLockOn ? 'caps_help ' : '')
                    : '') +
                  (touched.password && fieldErrors.password ? 'pass_err' : '')
                "
                @keydown="onPasswordKeyDown"
                @focus="focused.password = true"
                @blur="
                  focused.password = false;
                  touch('password');
                "
              />
              <button
                type="button"
                class="toggle-pass"
                :aria-label="
                  showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'
                "
                @click="showPass = !showPass"
              >
                <q-icon :name="showPass ? 'visibility_off' : 'visibility'" />
              </button>
            </div>
            <small v-if="focused.password" id="pass_help" class="help-text">
              Usa al menos 8 caracteres; mejor si combinas mayúsculas,
              minúsculas, números y símbolos.
            </small>
            <small
              v-if="focused.password && capsLockOn"
              id="caps_help"
              class="help-text warning"
              >Bloq Mayús está activado.</small
            >
            <div v-if="focused.password" id="pass_strength" class="strength">
              Fortaleza:
              <strong :class="'lvl-' + passwordScore">{{
                passwordLabel
              }}</strong>
              <div class="bar">
                <span
                  :style="{ width: passwordPercent + '%' }"
                  :class="'lvl-' + passwordScore"
                ></span>
              </div>
            </div>
            <small
              v-if="touched.password && fieldErrors.password"
              id="pass_err"
              class="error-text"
            >
              {{ fieldErrors.password }}
            </small>
          </div>

          <!-- Confirmar contraseña -->
          <div
            class="input-group"
            :class="{
              'has-error':
                touched.password_confirmation &&
                fieldErrors.password_confirmation,
            }"
          >
            <label class="input-label" for="password_confirmation"
              >Confirmar contraseña</label
            >
            <div class="password-wrapper">
              <input
                :type="showConfirm ? 'text' : 'password'"
                id="password_confirmation"
                v-model="form.password_confirmation"
                class="form-input"
                placeholder="Repite la contraseña"
                required
                autocomplete="new-password"
                :aria-invalid="
                  touched.password_confirmation &&
                  !!fieldErrors.password_confirmation
                "
                :aria-describedby="
                  (focused.password_confirmation ? 'confirm_help ' : '') +
                  (touched.password_confirmation &&
                  fieldErrors.password_confirmation
                    ? 'confirm_err'
                    : '')
                "
                @focus="focused.password_confirmation = true"
                @blur="
                  focused.password_confirmation = false;
                  touch('password_confirmation');
                "
              />
              <button
                type="button"
                class="toggle-pass"
                :aria-label="
                  showConfirm ? 'Ocultar confirmación' : 'Mostrar confirmación'
                "
                @click="showConfirm = !showConfirm"
              >
                <q-icon :name="showConfirm ? 'visibility_off' : 'visibility'" />
              </button>
            </div>
            <small
              v-if="focused.password_confirmation"
              id="confirm_help"
              class="help-text"
            >
              Debe coincidir exactamente con tu contraseña.
            </small>
            <small
              v-if="
                touched.password_confirmation &&
                fieldErrors.password_confirmation
              "
              id="confirm_err"
              class="error-text"
            >
              {{ fieldErrors.password_confirmation }}
            </small>
          </div>

          <!-- Tipo de cuenta -->
          <div
            class="input-group"
            :class="{
              'has-error': roleTouched && (!form.tipo || fieldErrors.tipo),
            }"
          >
            <label class="input-label" for="tipo_cuenta_fake"
              >Tipo de cuenta</label
            >
            <div
              id="tipo_cuenta_fake"
              class="form-input role-input"
              role="button"
              tabindex="0"
              :aria-invalid="roleTouched && (!!fieldErrors.tipo || !form.tipo)"
              :aria-describedby="
                (roleFocused ? 'tipo_help ' : '') +
                (roleTouched && (!form.tipo || fieldErrors.tipo)
                  ? 'tipo_err'
                  : '')
              "
              @click="openRoleDialog"
              @keydown.enter.prevent="openRoleDialog"
              @keydown.space.prevent="openRoleDialog"
              @focus="roleFocused = true"
              @blur="roleFocused = false"
            >
              <span v-if="form.tipo">{{ labelRol(form.tipo) }}</span>
              <span v-else class="placeholder">Selecciona tu rol</span>
              <q-icon name="arrow_drop_down" class="suffix-icon" />
            </div>
            <small v-if="roleFocused" id="tipo_help" class="help-text"
              >Elige si usarás la plataforma como Estudiante o Profesor.</small
            >
            <small
              v-if="roleTouched && (!form.tipo || fieldErrors.tipo)"
              id="tipo_err"
              class="error-text"
            >
              {{ fieldErrors.tipo || "Debes elegir un tipo de cuenta." }}
            </small>
          </div>
        </div>

        <!-- Botón principal -->
        <button
          type="submit"
          class="register-btn"
          :disabled="loading || !canSubmit"
          :aria-disabled="loading || !canSubmit"
        >
          <q-spinner v-if="loading" class="btn-spinner" />
          <span v-else>Crear cuenta</span>
        </button>

        <div class="back-login no-select">
          ¿Ya tienes cuenta?
          <!-- Cambiamos a un handler que levanta el lock antes de navegar -->
          <a href="#" class="signup-link" @click.prevent="goLogin">
            Inicia sesión
          </a>
        </div>
      </form>
    </div>

    <!-- Modal flotante para elegir rol -->
    <q-dialog
      v-model="showRoleDialog"
      persistent
      transition-show="scale"
      transition-hide="scale"
    >
      <q-card class="role-card-modal">
        <q-card-section class="modal-header">
          <div class="modal-title no-select">Elige tu tipo de cuenta</div>
          <div class="modal-subtitle no-select">
            Esto nos ayuda a personalizar tu experiencia.
          </div>
        </q-card-section>

        <q-card-section>
          <div class="role-grid">
            <div
              class="role-card"
              :class="{ selected: selectedRole === 'estudiante' }"
              @click="selectedRole = 'estudiante'"
            >
              <div class="role-icon"><q-icon name="school" /></div>
              <div class="role-title no-select">Estudiante</div>
              <ul class="role-features">
                <li class="no-select">Explora cursos y aprende a tu ritmo</li>
                <li class="no-select">Evaluaciones interactivas</li>
                <li class="no-select">Seguimiento de progreso</li>
              </ul>
            </div>

            <div
              class="role-card"
              :class="{ selected: selectedRole === 'profesor' }"
              @click="selectedRole = 'profesor'"
            >
              <div class="role-icon"><q-icon name="person" /></div>
              <div class="role-title no-select">Profesor</div>
              <ul class="role-features">
                <li class="no-select">Crea y administra cursos</li>
                <li class="no-select">Herramientas de evaluación</li>
                <li class="no-select">Panel de reportes</li>
              </ul>
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-5" v-close-popup />
          <q-btn
            unelevated
            color="primary"
            label="Continuar"
            :disable="!selectedRole"
            @click="confirmRole"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { api } from "boot/axios";
import { useAuthStore } from "src/stores/auth";
import { useSessionLockStore } from "src/stores/sessionLock";

export default {
  name: "RegisterPage",
  setup() {
    const router = useRouter();
    const $q = useQuasar();
    const auth = useAuthStore();
    const lock = useSessionLockStore();

    const loading = ref(false);
    const showRoleDialog = ref(false);
    const selectedRole = ref("");
    const roleTouched = ref(false);
    const roleFocused = ref(false);

    const showPass = ref(false);
    const showConfirm = ref(false);
    const capsLockOn = ref(false);

    const form = reactive({
      nombres: "",
      apellidos: "",
      correo: "",
      nombreusuario: "",
      password: "",
      password_confirmation: "",
      tipo: "",
    });

    const touched = reactive({
      nombres: false,
      apellidos: false,
      correo: false,
      nombreusuario: false,
      password: false,
      password_confirmation: false,
    });

    const focused = reactive({
      nombres: false,
      apellidos: false,
      correo: false,
      nombreusuario: false,
      password: false,
      password_confirmation: false,
    });

    const fieldErrors = reactive({
      nombres: "",
      apellidos: "",
      correo: "",
      nombreusuario: "",
      password: "",
      password_confirmation: "",
      tipo: "",
    });
    const errors = reactive({ general: "" });

    const labelRol = (v) =>
      v === "profesor" ? "Profesor" : v === "estudiante" ? "Estudiante" : "";

    const openRoleDialog = () => {
      showRoleDialog.value = true;
      selectedRole.value = form.tipo || "";
    };

    const confirmRole = () => {
      if (!selectedRole.value) return;
      form.tipo = selectedRole.value;
      roleTouched.value = true;
      showRoleDialog.value = false;
      fieldErrors.tipo = "";
    };

    const touch = (k) => {
      touched[k] = true;
      validateField(k);
    };

    // Validaciones locales
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const usernameRegex = /^[a-zA-Z0-9._]{3,20}$/;

    const passwordScore = computed(() => {
      const v = form.password || "";
      let s = 0;
      if (v.length >= 8) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      if (v.length >= 12) s++;
      return Math.min(s, 4);
    });
    const passwordPercent = computed(() => (passwordScore.value / 4) * 100);
    const passwordLabel = computed(
      () =>
        ["Muy débil", "Débil", "Media", "Fuerte", "Muy fuerte"][
          passwordScore.value
        ] || "Muy débil"
    );

    const normalizeEmail = () => {
      form.correo = (form.correo || "").toLowerCase().trim();
      if (touched.correo) validateField("correo");
    };

    const sanitizeUsername = () => {
      form.nombreusuario = (form.nombreusuario || "")
        .replace(/\s+/g, "")
        .replace(/[^a-zA-Z0-9._]/g, "")
        .slice(0, 20);
      if (touched.nombreusuario) validateField("nombreusuario");
    };

    const validateField = (k) => {
      switch (k) {
        case "nombres":
          fieldErrors.nombres = !form.nombres
            ? "Este campo es obligatorio."
            : form.nombres.length < 2
            ? "Debe tener al menos 2 caracteres."
            : "";
          break;
        case "apellidos":
          fieldErrors.apellidos = !form.apellidos
            ? "Este campo es obligatorio."
            : form.apellidos.length < 2
            ? "Debe tener al menos 2 caracteres."
            : "";
          break;
        case "correo":
          fieldErrors.correo = !form.correo
            ? "El correo es obligatorio."
            : !emailRegex.test(form.correo)
            ? "Formato de correo no válido."
            : "";
          break;
        case "nombreusuario":
          fieldErrors.nombreusuario = !form.nombreusuario
            ? "El nombre de usuario es obligatorio."
            : !usernameRegex.test(form.nombreusuario)
            ? "Debe tener 3–20 caracteres (letras, números, punto o guión bajo)."
            : "";
          break;
        case "password":
          fieldErrors.password = !form.password
            ? "La contraseña es obligatoria."
            : form.password.length < 8
            ? "Debe tener al menos 8 caracteres."
            : passwordScore.value < 2
            ? "Aumenta la seguridad (combina mayúsculas, minúsculas, números y símbolos)."
            : "";
          if (touched.password_confirmation)
            validateField("password_confirmation");
          break;
        case "password_confirmation":
          fieldErrors.password_confirmation = !form.password_confirmation
            ? "Confirma tu contraseña."
            : form.password_confirmation !== form.password
            ? "Las contraseñas no coinciden."
            : "";
          break;
      }
    };

    // Valida en vivo SOLO campos tocados
    watch(
      () => ({ ...form }),
      () => {
        Object.keys(touched).forEach((k) => {
          if (touched[k]) validateField(k);
        });
      }
    );

    // Habilitar botón sin “pintar” errores
    const canSubmit = computed(() => {
      const filled =
        form.nombres &&
        form.apellidos &&
        form.correo &&
        form.nombreusuario &&
        form.password &&
        form.password_confirmation &&
        form.tipo;
      if (!filled) return false;
      if (!emailRegex.test(form.correo)) return false;
      if (!usernameRegex.test(form.nombreusuario)) return false;
      if (form.password.length < 8) return false;
      if (form.password !== form.password_confirmation) return false;
      return true;
    });

    const onPasswordKeyDown = (ev) => {
      if (ev.getModifierState)
        capsLockOn.value = ev.getModifierState("CapsLock");
    };

    // 👉 Handler para el link "Inicia sesión"
    const goLogin = () => {
      lock.allowOnce(); // 🔓 libera el guard una vez
      router.push({ name: "login" }); // navega por nombre
    };

    // Submit
    const onSubmit = async () => {
      errors.general = "";
      Object.keys(touched).forEach((k) => (touched[k] = true));
      [
        "nombres",
        "apellidos",
        "correo",
        "nombreusuario",
        "password",
        "password_confirmation",
      ].forEach(validateField);
      roleTouched.value = true;
      if (!form.tipo) fieldErrors.tipo = "Debes elegir un tipo de cuenta.";

      const hasErrors = Object.values(fieldErrors).some(Boolean) || !form.tipo;
      if (hasErrors) {
        $q.notify?.({
          type: "warning",
          message: "Revisa los campos marcados.",
        });
        return;
      }

      loading.value = true;
      try {
        const { data } = await api.post("/register", {
          nombres: form.nombres.trim(),
          apellidos: form.apellidos.trim(),
          correo: form.correo.trim().toLowerCase(),
          nombreusuario: form.nombreusuario.trim(),
          password: form.password,
          password_confirmation: form.password_confirmation,
        });

        const token = data?.token || null;
        const usuario = data?.usuario || data?.user || null;
        const needsRole = data?.needs_role === true;

        if (!token || !usuario) {
          errors.general =
            "Registro completado sin token o usuario. Revisa el backend.";
          $q.notify?.({ type: "negative", message: errors.general });
          return;
        }

        auth.token = token;
        auth.user = usuario;
        try {
          sessionStorage.setItem(
            "auth",
            JSON.stringify({ token, user: usuario })
          );
        } catch {}

        if (needsRole && form.tipo) {
          await api.post("/me/role", { rol: form.tipo });
          try {
            const me = await api.get("/me");
            auth.user = { ...(auth.user || {}), ...me.data };
          } catch {}
        }

        // Redirección según rol
        lock.allowOnce();
        if (form.tipo === "estudiante") {
          router.push({ name: "onboarding-experience" });
        } else {
          router.push({ name: "profile-edit" }); // profesor → editar perfil
        }

        $q.notify?.({ type: "positive", message: "Registro exitoso" });
      } catch (e) {
        if (e?.response?.status === 422) {
          const errs = e.response.data?.errors || {};
          fieldErrors.nombres = errs.nombres?.[0] || "";
          fieldErrors.apellidos = errs.apellidos?.[0] || "";
          fieldErrors.correo = errs.correo?.[0] || "";
          fieldErrors.nombreusuario = errs.nombreusuario?.[0] || "";
          fieldErrors.password = errs.password?.[0] || "";
          fieldErrors.password_confirmation =
            errs.password_confirmation?.[0] || "";
          fieldErrors.tipo = errs.tipo?.[0] || fieldErrors.tipo;

          const primera =
            fieldErrors.correo ||
            fieldErrors.nombreusuario ||
            fieldErrors.password ||
            fieldErrors.password_confirmation ||
            fieldErrors.nombres ||
            fieldErrors.apellidos ||
            fieldErrors.tipo ||
            "Verifica los datos ingresados.";
          errors.general = primera;
        } else {
          const msgBase =
            e?.response?.data?.message ||
            e?.message ||
            "No fue posible registrar la cuenta. Verifica los datos.";
          errors.general = msgBase;
        }
        $q.notify?.({ type: "negative", message: errors.general });
      } finally {
        loading.value = false;
      }
    };

    return {
      form,
      errors,
      fieldErrors,
      loading,
      onSubmit,
      // modal rol
      showRoleDialog,
      selectedRole,
      roleTouched,
      roleFocused,
      openRoleDialog,
      confirmRole,
      labelRol,
      // UX/validación
      touch,
      normalizeEmail,
      sanitizeUsername,
      canSubmit,
      passwordScore,
      passwordPercent,
      passwordLabel,
      onPasswordKeyDown,
      capsLockOn,
      showPass,
      showConfirm,
      touched,
      focused,
      goLogin, // <- exponer handler
    };
  },
};
</script>

<style scoped lang="scss">
/* OJO: quitamos @use "sass:color" para evitar 500 si el proyecto no tiene dart-sass */
$primary: #b83a2d;
$accent: #ff6b6b;
$secondary: #ecf0f1;
$neutral: #7f8c8d;
$bg-dark: #111836;
$bg-card: #19193b;
$warning: #f39c12;

.no-select {
  user-select: none;
  cursor: default;
}
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", "Courier New", monospace;
}

.register-container {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: $bg-dark;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b83a2d' fill-opacity='0.8'%3E%3Cpath d='M30 30l15-15v30l-15-15zm0 0l-15-15v30l15-15z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    top: 20%;
    right: 10%;
    width: 300px;
    height: 300px;
    background: radial-gradient(
      circle,
      rgba(255, 107, 107, 0.1) 0%,
      transparent 70%
    );
    border-radius: 50%;
    z-index: 1;
  }
}

.floating-shapes {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
.shape {
  position: absolute;
  border-radius: 12px;
  opacity: 0.6;
  animation: float 8s ease-in-out infinite;
}
.shape.shape1 {
  top: 10%;
  left: 15%;
  width: 60px;
  height: 60px;
  background: linear-gradient(45deg, $primary, $accent);
}
.shape.shape2 {
  top: 70%;
  left: 10%;
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, $accent, $warning);
  animation-delay: -2s;
}
.shape.shape3 {
  top: 20%;
  right: 20%;
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, $warning, $primary);
  border-radius: 50%;
  animation-delay: -4s;
}
.shape.shape4 {
  bottom: 20%;
  right: 15%;
  width: 35px;
  height: 35px;
  background: linear-gradient(45deg, $primary, $warning);
  transform: rotate(45deg);
  animation-delay: -6s;
}
.shape.shape5 {
  top: 50%;
  left: 5%;
  width: 25px;
  height: 25px;
  background: $accent;
  border-radius: 50%;
  animation-delay: -1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  33% {
    transform: translateY(-20px) rotate(120deg);
  }
  66% {
    transform: translateY(10px) rotate(240deg);
  }
}

.form-wrapper {
  width: 100%;
  max-width: 520px;
  padding: 2rem;
  background: rgba(25, 25, 59, 0.95);
  border-radius: 20px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  position: relative;
  z-index: 10;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1.5rem;
}
.logo-icon {
  width: 50px;
  height: 50px;
  background: $primary;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 24px;
  box-shadow: 0 8px 20px rgba(184, 58, 45, 0.3);
}
.logo-title {
  font-size: 28px;
  font-weight: 700;
  color: $accent;
}

.welcome-section {
  text-align: center;
  margin-bottom: 1.5rem;
}
.welcome-title {
  color: $secondary;
  font-size: 26px;
  font-weight: 700;
}
.welcome-subtitle {
  color: $neutral;
}

.register-form {
  display: grid;
  gap: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.grid .input-group:nth-child(3),
.grid .input-group:nth-child(4),
.grid .input-group:nth-child(5),
.grid .input-group:nth-child(6),
.grid .input-group:nth-child(7) {
  grid-column: span 2;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  position: relative;
}
.input-label {
  color: $secondary;
  font-size: 14px;
  font-weight: 600;
  @extend .no-select;
}
.help-text {
  color: $neutral;
  font-size: 12px;
}
.warning {
  color: $warning;
}

.form-input {
  width: 100%;
  padding: 0.9rem 1rem;
  background: rgba(25, 25, 59, 0.8);
  border: 2px solid rgba(124, 134, 153, 0.2);
  border-radius: 12px;
  color: $secondary;
  transition: 0.2s;
  backdrop-filter: blur(10px);
  &::placeholder {
    color: rgba(127, 140, 141, 0.7);
  }
  &:focus {
    outline: none;
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.1);
    background: rgba(25, 25, 59, 0.9);
  }
}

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
.strength strong {
  font-weight: 700;
}
.strength strong.lvl-0,
.strength .bar span.lvl-0 {
  filter: saturate(0.6) brightness(0.7);
}

.role-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  .placeholder {
    color: $neutral;
  }
  .suffix-icon {
    font-size: 22px;
    opacity: 0.8;
  }
}

/* ROJO solo si tocado + error */
.has-error .form-input,
.has-error .role-input {
  border-color: $primary;
  box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.1);
}
.error-text {
  color: $accent;
  font-size: 12px;
  margin-top: 4px;
}

.register-btn {
  width: 100%;
  padding: 1rem;
  background: $primary;
  color: #fff;
  border: 0;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(184, 58, 45, 0.3);
  &:hover:not(:disabled) {
    /* reemplazo de color.adjust */
    filter: brightness(0.92);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(184, 58, 45, 0.4);
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}

.btn-spinner {
  width: 20px;
  height: 20px;
}

.error-banner {
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid $accent;
  color: $secondary;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.back-login {
  text-align: center;
  margin-top: 1rem;
  color: $neutral;
}
.signup-link {
  color: $primary;
  text-decoration: none;
  font-weight: 600;
  &:hover {
    color: $accent;
  }
}

/* Modal estilos */
.role-card-modal {
  width: 860px;
  max-width: 92vw;
  background: rgba(20, 26, 51, 0.95);
  color: $secondary;
  border-radius: 16px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.modal-header {
  text-align: center;
}
.modal-title {
  font-size: 20px;
  font-weight: 700;
}
.modal-subtitle {
  color: $neutral;
  margin-top: 4px;
}

.role-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
}
.role-card {
  background: rgba(25, 25, 59, 0.8);
  border: 2px solid rgba(124, 134, 153, 0.2);
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: 0.2s;
  backdrop-filter: blur(10px);
  &:hover {
    border-color: rgba(184, 58, 45, 0.4);
    transform: translateY(-2px);
  }
  &.selected {
    border-color: $primary;
    background: rgba(184, 58, 45, 0.1);
    box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.2);
  }
}
.role-icon {
  width: 52px;
  height: 52px;
  background: rgba(124, 134, 153, 0.2);
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 8px;
  .q-icon {
    font-size: 28px;
  }
}
.role-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  @extend .no-select;
}
.role-features {
  list-style: none;
  padding: 0;
  margin: 0;
  li {
    color: $neutral;
    font-size: 14px;
    margin-bottom: 6px;
  }
}

@media (max-width: 480px) {
  .register-container {
    padding: 1rem;
  }
  .form-wrapper {
    padding: 1.5rem;
  }
  .grid {
    grid-template-columns: 1fr;
  }
  .grid .input-group:nth-child(3),
  .grid .input-group:nth-child(4),
  .grid .input-group:nth-child(5),
  .grid .input-group:nth-child(6),
  .grid .input-group:nth-child(7) {
    grid-column: span 1;
  }
}
</style>
