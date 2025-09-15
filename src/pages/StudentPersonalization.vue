<template>
  <div class="personalization-container">
    <!-- Floating Tech Shapes -->
    <div class="floating-shapes">
      <div class="shape shape1"></div>
      <div class="shape shape2"></div>
      <div class="shape shape3"></div>
      <div class="shape shape4"></div>
      <div class="shape shape5"></div>
    </div>

    <div class="form-card">
      <!-- Header -->
      <div class="header-section">
        <h2 class="page-title no-select">Personalicemos tu experiencia</h2>
        <p class="page-subtitle no-select">
          Cuéntanos qué te interesa para recomendarte el mejor contenido
        </p>
      </div>

      <!-- Interests Section -->
      <div class="interests-section">
        <h3 class="section-title no-select">¿Qué temas te interesan?</h3>
        <p class="section-subtitle no-select">
          Selecciona todas las áreas que te gustaría explorar. Puedes elegir
          varias opciones.
        </p>

        <!-- Interest Cards Grid -->
        <div class="interests-grid">
          <div
            v-for="interest in developmentAreas"
            :key="interest.id"
            class="interest-card"
            :class="{ selected: selectedInterests.includes(interest.id) }"
            @click="toggleInterest(interest.id)"
          >
            <div class="card-icon">
              <q-icon :name="interest.icon" />
            </div>
            <h4 class="card-title no-select">{{ interest.title }}</h4>
            <p class="card-description no-select">{{ interest.description }}</p>
          </div>
        </div>
      </div>

      <!-- Progress Indicator -->
      <div class="progress-section">
        <div class="progress-info">
          <span class="progress-text no-select">Paso 3 de 3</span>
          <div class="progress-bar">
            <div class="progress-fill" style="width: 100%"></div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button class="skip-btn" @click="handleSkip">
          <span class="no-select">Omitir por ahora</span>
        </button>

        <button
          class="continue-btn"
          :disabled="isLoading"
          :class="{ loading: isLoading }"
          @click="handleContinue"
        >
          <q-spinner v-if="isLoading" class="btn-spinner" />
          <span v-else class="no-select">Continuar</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { api } from "boot/axios";
import { useSessionLockStore } from "src/stores/sessionLock";

export default {
  name: "StudentPersonalization",
  setup() {
    const router = useRouter();
    const $q = useQuasar();
    const lock = useSessionLockStore();

    const isLoading = ref(false);
    const selectedInterests = ref([]);

    const developmentAreas = ref([
      {
        id: "programming",
        title: "Programación",
        description: "Desarrollo web, móvil y más",
        icon: "code",
      },
      {
        id: "design",
        title: "Diseño",
        description: "UX/UI, gráfico, interfaces",
        icon: "palette",
      },
      {
        id: "data-science",
        title: "Data Science",
        description: "Análisis, ML, IA",
        icon: "analytics",
      },
      {
        id: "languages",
        title: "Lenguajes",
        description: "JavaScript, Python, y más",
        icon: "terminal",
      },
      {
        id: "cybersecurity",
        title: "Ciberseguridad",
        description: "Seguridad de sistemas y vulnerabilidades",
        icon: "security",
      },
      {
        id: "logic",
        title: "Lógica",
        description: "Razonamiento y pensamiento crítico",
        icon: "psychology",
      },
    ]);

    const toggleInterest = (interestId) => {
      const i = selectedInterests.value.indexOf(interestId);
      if (i > -1) selectedInterests.value.splice(i, 1);
      else selectedInterests.value.push(interestId);
    };

    const handleContinue = async () => {
      if (isLoading.value) return;
      isLoading.value = true;
      try {
        await api.patch("/me/interests", {
          intereses: selectedInterests.value,
        });

        // permitir navegación si tienes bloqueo del navegador
        lock.allowOnce();

        router.push({ name: "profile" });
      } catch (error) {
        console.error("Error saving interests:", error);
        $q.notify?.({
          type: "negative",
          message:
            error?.response?.data?.message ||
            "No se pudieron guardar tus intereses.",
        });
      } finally {
        isLoading.value = false;
      }
    };

    const handleSkip = async () => {
      try {
        // opcional: guardar que no eligió intereses
        // await api.patch("/me/interests", { intereses: [] });
      } catch {}
      lock.allowOnce();
      router.push({ name: "profile" });
    };

    return {
      selectedInterests,
      developmentAreas,
      isLoading,
      toggleInterest,
      handleContinue,
      handleSkip,
    };
  },
};
</script>

<style lang="scss" scoped>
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

.personalization-container {
  min-height: 100vh;
  background: $bg-dark;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow: hidden;
}
.personalization-container::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b83a2d' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  opacity: 0.3;
  z-index: 1;
}
.personalization-container::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
      circle at 20% 80%,
      rgba(255, 107, 107, 0.1) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 20%,
      rgba(243, 156, 18, 0.1) 0%,
      transparent 50%
    );
  z-index: 2;
}

.floating-shapes {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
}
.shape {
  position: absolute;
  opacity: 0.1;
  animation: floatTech 20s infinite linear;
}
.shape1 {
  top: 20%;
  left: 10%;
  width: 8px;
  height: 8px;
  background: $primary;
  border-radius: 2px;
}
.shape2 {
  top: 60%;
  left: 80%;
  width: 12px;
  height: 12px;
  background: $accent;
  border-radius: 50%;
  animation-delay: -5s;
}
.shape3 {
  top: 40%;
  left: 60%;
  width: 6px;
  height: 6px;
  background: $warning;
  animation-delay: -10s;
}
.shape4 {
  top: 70%;
  left: 20%;
  width: 4px;
  height: 4px;
  background: $accent;
  border-radius: 50%;
  animation-delay: -15s;
}
.shape5 {
  top: 30%;
  left: 90%;
  width: 10px;
  height: 10px;
  background: $primary;
  border-radius: 2px;
  animation-delay: -8s;
}

@keyframes floatTech {
  0% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(20px, -20px) rotate(90deg);
  }
  50% {
    transform: translate(0, -40px) rotate(180deg);
  }
  75% {
    transform: translate(-20px, -20px) rotate(270deg);
  }
  100% {
    transform: translate(0, 0) rotate(360deg);
  }
}

.form-card {
  width: 100%;
  max-width: 900px;
  background: rgba(25, 25, 59, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(184, 58, 45, 0.2);
  position: relative;
  z-index: 10;
}

/* Header */
.header-section {
  text-align: center;
  margin-bottom: 1.25rem;
}
.page-title {
  font-size: 28px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 0.5rem;
}
.page-subtitle {
  font-size: 15px;
  color: $neutral;
}

/* Interests */
.interests-section {
  margin-bottom: 1.5rem;
}
.section-title {
  font-size: 20px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 0.25rem;
}
.section-subtitle {
  font-size: 14px;
  color: $neutral;
  margin-bottom: 1rem;
}

.interests-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}
.interest-card {
  background: $bg-card;
  border: 2px solid rgba(124, 134, 153, 0.2);
  border-radius: 16px;
  padding: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  &:hover {
    border-color: rgba(184, 58, 45, 0.4);
    transform: translateY(-3px);
  }
  &.selected {
    border-color: $accent;
    background: rgba(255, 107, 107, 0.1);
    box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.2);
    .card-icon {
      background: $accent;
      color: #fff;
    }
    .card-title {
      color: $accent;
    }
  }
}
.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(124, 134, 153, 0.2);
  display: grid;
  place-items: center;
  margin-bottom: 0.5rem;
  .q-icon {
    font-size: 26px;
    color: $secondary;
  }
}
.card-title {
  font-size: 16px;
  font-weight: 700;
  color: $secondary;
  margin: 0 0 0.25rem 0;
}
.card-description {
  font-size: 13px;
  color: $neutral;
  margin: 0;
}

/* Progress */
.progress-section {
  margin: 1.25rem 0;
  text-align: center;
}
.progress-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
.progress-text {
  font-size: 14px;
  color: $neutral;
  font-weight: 500;
}
.progress-bar {
  width: 220px;
  height: 6px;
  background: rgba(124, 134, 153, 0.2);
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, $primary, $accent);
  border-radius: 3px;
}

/* Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  @media (max-width: 480px) {
    flex-direction: column;
  }
}
.skip-btn {
  padding: 0.75rem 1.5rem;
  background: transparent;
  color: $neutral;
  border: 2px solid rgba(124, 134, 153, 0.3);
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    border-color: $neutral;
    color: $secondary;
  }
}
.continue-btn {
  padding: 0.75rem 2rem;
  background: $primary;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 140px;
  box-shadow: 0 4px 15px rgba(184, 58, 45, 0.3);
  &:hover:not(:disabled) {
    filter: brightness(0.92);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(184, 58, 45, 0.4);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  &.loading {
    background: $neutral;
  }
}
.btn-spinner {
  width: 16px;
  height: 16px;
}
</style>
