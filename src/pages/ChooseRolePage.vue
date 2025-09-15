<template>
  <div class="welcome-page-container">
    <!-- Formas flotantes -->
    <div class="tech-background">
      <div class="floating-element element1"></div>
      <div class="floating-element element2"></div>
      <div class="floating-element element3"></div>
      <div class="floating-element element4"></div>
      <div class="floating-element element5"></div>
    </div>

    <!-- Contenido principal -->
    <div class="main-content-card">
      <!-- Cabecera -->
      <div class="welcome-header">
        <div class="user-avatar">
          <q-icon name="person" />
        </div>
        <h1 class="greeting-title">¡Hola, {{ firstName }}!</h1>
        <p class="greeting-subtitle">
          Selecciona tu tipo de cuenta para comenzar tu experiencia
          personalizada
        </p>
      </div>

      <!-- Opciones de rol -->
      <div class="role-options">
        <!-- Opción Estudiante -->
        <div
          class="role-option"
          :class="{ 'is-selected': selectedRole === 'estudiante' }"
          @click="selectRole('estudiante')"
        >
          <div class="option-icon">
            <q-icon name="school" />
          </div>
          <h3 class="option-name">Estudiante</h3>
          <div class="option-benefits">
            <div class="benefit-item">Aprende a tu ritmo</div>
            <div class="benefit-item">Evaluaciones interactivas</div>
            <div class="benefit-item">Certificados oficiales</div>
            <div class="benefit-item">Sistema de gamificación</div>
            <div class="benefit-item">Progreso detallado</div>
          </div>
        </div>

        <!-- Opción Docente -->
        <div
          class="role-option"
          :class="{ 'is-selected': selectedRole === 'profesor' }"
          @click="selectRole('profesor')"
        >
          <div class="option-icon">
            <q-icon name="menu_book" />
          </div>
          <h3 class="option-name">Docente</h3>
          <div class="option-benefits">
            <div class="benefit-item">Crea contenido educativo</div>
            <div class="benefit-item">Cursos personalizados</div>
            <div class="benefit-item">Herramientas de evaluación</div>
            <div class="benefit-item">Panel de administración</div>
            <div class="benefit-item">Reportes avanzados</div>
          </div>
        </div>
      </div>

      <!-- Línea divisoria -->
      <div class="divider-line"></div>

      <!-- Botones de acción -->
      <div class="action-buttons">
        <button
          class="secondary-button"
          :disabled="isLoading"
          @click="handleExit"
        >
          <q-icon name="logout" />
          Cerrar Sesión
        </button>

        <button
          class="primary-button"
          :class="{ 'is-loading': isLoading }"
          :disabled="!selectedRole || isLoading"
          @click="handleContinue"
        >
          <q-spinner v-if="isLoading" class="loading-spinner" />
          <span v-else>Continuar</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useQuasar } from "quasar";
import { useRouter } from "vue-router";
import { useAuthStore } from "src/stores/auth";
import { api } from "boot/axios";

const $q = useQuasar();
const router = useRouter();
const auth = useAuthStore();

const selectedRole = ref("");
const isLoading = ref(false);

const firstName = computed(
  () => (auth.user?.nombres || "Usuario").split(" ")[0]
);

onMounted(() => {
  if (!auth?.token || !auth?.user) {
    router.replace("/login");
    return;
  }
  if (auth.user?.rol && auth.user.rol !== null) {
    router.replace("/DashboardPage");
    return;
  }
});

function selectRole(role) {
  selectedRole.value = role;
}

async function handleContinue() {
  if (!selectedRole.value) return;
  isLoading.value = true;
  try {
    if (typeof auth.chooseRole === "function") {
      await auth.chooseRole(selectedRole.value);
    } else {
      await api.post("/me/role", { rol: selectedRole.value });
      auth.user = { ...(auth.user || {}), rol: selectedRole.value };
    }
    $q.notify({ type: "positive", message: "Rol asignado correctamente" });
    router.replace("/DashboardPage");
  } catch (e) {
    const msg = e?.response?.data?.message || "Error al asignar el rol";
    $q.notify({ type: "negative", message: msg });
  } finally {
    isLoading.value = false;
  }
}

function handleExit() {
  if (typeof auth.clearSession === "function") {
    auth.clearSession();
  }
  router.replace("/login");
}
</script>

<style lang="scss" scoped>
$primary-red: #b83a2d;
$coral-accent: #ff6b6b;
$text-light: #ecf0f1;
$text-muted: #7f8c8d;
$dark-blue: #111836;
$card-blue: #19193b;
$orange-warm: #f39c12;

.welcome-page-container {
  min-height: 100vh;
  background: $dark-blue;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.04;
    background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b83a2d' fill-opacity='1'%3E%3Cpath d='M20 20l10-10v20l-10-10zm0 0l-10-10v20l10-10z'/%3E%3C/g%3E%3C/svg%3E");
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    top: 25%;
    right: 15%;
    width: 350px;
    height: 350px;
    background: radial-gradient(
      circle,
      rgba(255, 107, 107, 0.06) 0%,
      transparent 65%
    );
    border-radius: 50%;
    z-index: 1;
  }
}

.tech-background {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.floating-element {
  position: absolute;
  border-radius: 10px;
  opacity: 0.7;
  animation: floatAround 6s ease-in-out infinite;

  &.element1 {
    top: 12%;
    left: 8%;
    width: 55px;
    height: 55px;
    background: linear-gradient(45deg, $primary-red, $coral-accent);
    animation-delay: 0s;
  }

  &.element2 {
    top: 68%;
    left: 6%;
    width: 38px;
    height: 38px;
    background: linear-gradient(45deg, $coral-accent, $orange-warm);
    animation-delay: -1.5s;
  }

  &.element3 {
    top: 22%;
    right: 12%;
    width: 48px;
    height: 48px;
    background: linear-gradient(45deg, $orange-warm, $primary-red);
    animation-delay: -3s;
    border-radius: 50%;
  }

  &.element4 {
    bottom: 18%;
    right: 8%;
    width: 32px;
    height: 32px;
    background: linear-gradient(45deg, $primary-red, $orange-warm);
    animation-delay: -4.5s;
    transform: rotate(45deg);
  }

  &.element5 {
    top: 48%;
    left: 2%;
    width: 22px;
    height: 22px;
    background: $coral-accent;
    animation-delay: -0.8s;
    border-radius: 50%;
  }
}

@keyframes floatAround {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-18px) rotate(90deg);
  }
  66% {
    transform: translateY(12px) rotate(180deg);
  }
}

.main-content-card {
  width: 100%;
  max-width: 720px;
  background: rgba(25, 25, 59, 0.96);
  border-radius: 18px;
  padding: 2rem;
  backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
  position: relative;
  z-index: 10;
}

.welcome-header {
  text-align: center;
  margin-bottom: 2rem;

  .user-avatar {
    width: 65px;
    height: 65px;
    margin: 0 auto 1rem;
    border-radius: 16px;
    background: linear-gradient(
      135deg,
      rgba(184, 58, 45, 0.25),
      rgba(255, 107, 107, 0.25)
    );
    display: grid;
    place-items: center;
    backdrop-filter: blur(15px);
    border: 1px solid rgba(184, 58, 45, 0.35);

    .q-icon {
      font-size: 34px;
      color: $text-light;
    }
  }
}

.greeting-title {
  font-size: 26px;
  font-weight: 700;
  color: $coral-accent;
  margin: 0 0 0.5rem 0;
}

.greeting-subtitle {
  font-size: 14px;
  color: $text-muted;
  margin: 0;
  line-height: 1.4;
}

.role-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

.role-option {
  background: rgba(25, 25, 59, 0.85);
  border: 2px solid rgba(124, 134, 153, 0.25);
  border-radius: 14px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.25s ease;
  position: relative;
  backdrop-filter: blur(10px);

  &:hover {
    border-color: rgba(184, 58, 45, 0.45);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(184, 58, 45, 0.12);
  }

  &.is-selected {
    border-color: $primary-red;
    box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.25);
    background: rgba(184, 58, 45, 0.08);

    .option-icon {
      background: linear-gradient(135deg, $primary-red, $coral-accent);
      box-shadow: 0 4px 12px rgba(184, 58, 45, 0.35);

      .q-icon {
        color: white;
      }
    }

    .option-name {
      color: $coral-accent;
    }
  }
}

.option-icon {
  width: 56px;
  height: 56px;
  background: rgba(124, 134, 153, 0.25);
  border-radius: 14px;
  display: grid;
  place-items: center;
  margin-bottom: 1rem;
  transition: all 0.25s ease;

  .q-icon {
    font-size: 30px;
    color: $text-light;
    transition: color 0.25s ease;
  }
}

.option-name {
  font-size: 19px;
  font-weight: 700;
  color: $text-light;
  margin-bottom: 1rem;
  transition: color 0.25s ease;
}

.option-benefits {
  .benefit-item {
    font-size: 13px;
    color: $text-muted;
    margin-bottom: 0.4rem;
    padding-left: 0.8rem;
    position: relative;
    line-height: 1.3;

    &:first-child {
      font-weight: 600;
      color: $text-light;
      margin-bottom: 0.6rem;
    }

    &:not(:first-child)::before {
      content: "•";
      color: $coral-accent;
      position: absolute;
      left: 0;
      font-weight: bold;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.divider-line {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(124, 134, 153, 0.25),
    transparent
  );
  margin: 1.5rem 0;
}

.action-buttons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 520px) {
    flex-direction: column-reverse;
    gap: 1rem;
  }
}

.secondary-button {
  padding: 0.7rem 1.4rem;
  background: transparent;
  color: $text-muted;
  border: 2px solid rgba(127, 140, 141, 0.3);
  border-radius: 11px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  .q-icon {
    font-size: 16px;
  }

  &:hover:not(:disabled) {
    border-color: $text-muted;
    background: rgba(127, 140, 141, 0.08);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.primary-button {
  padding: 0.7rem 1.8rem;
  background: $primary-red;
  color: white;
  border: none;
  border-radius: 11px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  box-shadow: 0 4px 12px rgba(184, 58, 45, 0.25);
  min-width: 130px;

  &:hover:not(:disabled) {
    background: darken($primary-red, 6%);
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(184, 58, 45, 0.35);
  }

  &:disabled {
    opacity: 0.75;
    cursor: not-allowed;
    transform: none;
  }

  &.is-loading {
    background: rgba(184, 58, 45, 0.85);
  }
}

.loading-spinner {
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  .welcome-page-container {
    padding: 1rem;
  }

  .main-content-card {
    padding: 1.5rem;
  }

  .greeting-title {
    font-size: 22px;
  }

  .role-option {
    padding: 1.25rem;
  }

  .option-icon {
    width: 50px;
    height: 50px;

    .q-icon {
      font-size: 26px;
    }
  }

  .option-name {
    font-size: 17px;
  }
}

@media (max-width: 520px) {
  .main-content-card {
    padding: 1.25rem;
  }

  .welcome-header .user-avatar {
    width: 55px;
    height: 55px;

    .q-icon {
      font-size: 28px;
    }
  }

  .greeting-title {
    font-size: 20px;
  }

  .greeting-subtitle {
    font-size: 13px;
  }
}
</style>
