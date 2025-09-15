<template>
  <div class="experience-container">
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
        <h2 class="page-title no-select">¿Cuál es tu nivel de experiencia?</h2>
        <p class="page-subtitle no-select">
          Esto nos ayudará a personalizar el contenido y sugerir cursos
          adecuados para ti
        </p>
      </div>

      <!-- Experience Levels -->
      <div class="levels-section">
        <div
          v-for="level in experienceLevels"
          :key="level.id"
          class="level-card"
          :class="{ selected: selectedLevel === level.id }"
          @click="selectLevel(level.id)"
        >
          <div class="level-icon">
            <q-icon :name="level.icon" />
          </div>
          <h3 class="level-title no-select">{{ level.title }}</h3>
          <p class="level-description no-select">{{ level.description }}</p>
          <ul class="level-features">
            <li
              v-for="feature in level.features"
              :key="feature"
              class="no-select"
            >
              {{ feature }}
            </li>
          </ul>
          <div class="level-badge">
            <span class="badge-text no-select">{{ level.timeEstimate }}</span>
          </div>
        </div>
      </div>

      <!-- Progress Indicator -->
      <div class="progress-section" v-if="selectedLevel">
        <div class="progress-info">
          <span class="progress-text no-select">Paso 2 de 3 completado</span>
          <div class="progress-bar">
            <div class="progress-fill" style="width: 66%"></div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button
          class="continue-btn"
          :disabled="!selectedLevel || isLoading"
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
  name: "StudentExperienceLevel",
  setup() {
    const router = useRouter();
    const $q = useQuasar();
    const lock = useSessionLockStore();

    const isLoading = ref(false);
    const selectedLevel = ref("");

    const experienceLevels = ref([
      {
        id: "beginner",
        title: "Principiante",
        description:
          "Soy nuevo en programación o tengo conocimientos muy básicos",
        icon: "play_circle",
        timeEstimate: "0-6 meses",
        features: [
          "Conceptos básicos de programación",
          "Sintaxis fundamental",
          "Proyectos guiados paso a paso",
          "Explicaciones detalladas",
        ],
      },
      {
        id: "intermediate",
        title: "Intermedio",
        description:
          "Tengo algunos conocimientos y he trabajado en proyectos pequeños",
        icon: "trending_up",
        timeEstimate: "6 meses - 2 años",
        features: [
          "Estructuras de datos avanzadas",
          "Patrones de diseño",
          "Proyectos más complejos",
          "Mejores prácticas",
        ],
      },
      {
        id: "advanced",
        title: "Avanzado",
        description:
          "Tengo experiencia sólida y busco especializarme o actualizarme",
        icon: "rocket_launch",
        timeEstimate: "2+ años",
        features: [
          "Arquitecturas complejas",
          "Optimización y performance",
          "Liderazgo técnico",
          "Tecnologías emergentes",
        ],
      },
    ]);

    const selectLevel = (levelId) => {
      selectedLevel.value = levelId;
    };

    const handleContinue = async () => {
      if (!selectedLevel.value || isLoading.value) return;
      isLoading.value = true;
      try {
        await api.patch("/me/experience", { nivel: selectedLevel.value });

        // Permitir la navegación (si tienes bloqueo de back/adelante)
        lock.allowOnce();

        router.push("/onboarding/personalize");
      } catch (error) {
        console.error("Error saving experience level:", error);
        $q.notify?.({
          type: "negative",
          message:
            error?.response?.data?.message ||
            "No se pudo guardar tu nivel de experiencia.",
        });
      } finally {
        isLoading.value = false;
      }
    };

    return {
      selectedLevel,
      experienceLevels,
      isLoading,
      selectLevel,
      handleContinue,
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

.experience-container {
  min-height: 100vh;
  background: $bg-dark;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow: hidden;
}
.experience-container::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23b83a2d' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  opacity: 0.3;
  z-index: 1;
}
.experience-container::after {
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
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 3;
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
  max-width: 800px;
  background: rgba(25, 25, 59, 0.9);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(184, 58, 45, 0.2);
  position: relative;
  z-index: 10;
}

.header-section {
  text-align: center;
  margin-bottom: 2rem;
}
.page-title {
  font-size: 28px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 0.5rem;
  line-height: 1.2;
}
.page-subtitle {
  font-size: 15px;
  color: $neutral;
  margin: 0;
  line-height: 1.5;
}

.levels-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

.level-card {
  background: $bg-card;
  border: 2px solid rgba(124, 134, 153, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  min-height: 320px;
  display: flex;
  flex-direction: column;

  &:hover {
    border-color: rgba(184, 58, 45, 0.4);
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(184, 58, 45, 0.1);
  }
  &.selected {
    border-color: $accent;
    background: rgba(255, 107, 107, 0.1);
    box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.2);
    .level-icon {
      background: $accent;
      color: #fff;
      transform: scale(1.1);
    }
    .level-title {
      color: $accent;
    }
    .level-badge {
      background: $accent;
      color: #fff;
    }
  }
}

.level-icon {
  width: 60px;
  height: 60px;
  background: rgba(124, 134, 153, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
  .q-icon {
    font-size: 32px;
    color: $secondary;
  }
}
.level-title {
  font-size: 22px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}
.level-description {
  font-size: 14px;
  color: $neutral;
  margin-bottom: 1rem;
  line-height: 1.4;
  flex-grow: 1;
}

.level-features {
  list-style: none;
  padding: 0;
  margin-bottom: 1rem;
  li {
    font-size: 13px;
    color: $secondary;
    margin-bottom: 0.4rem;
    padding-left: 1rem;
    position: relative;
    &::before {
      content: "•";
      color: $primary;
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  }
}

.level-badge {
  background: rgba(124, 134, 153, 0.2);
  color: $secondary;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  transition: all 0.3s ease;
  margin-top: auto;
}

.progress-section {
  margin-bottom: 2rem;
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
  width: 200px;
  height: 6px;
  background: rgba(124, 134, 153, 0.2);
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, $primary, $accent);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.action-buttons {
  display: flex;
  justify-content: center;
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
  box-shadow: 0 4px 15px rgba(184, 58, 45, 0.3);
  min-width: 140px;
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

@media (max-width: 480px) {
  .experience-container {
    padding: 1rem;
  }
  .form-card {
    padding: 1.5rem;
  }
  .page-title {
    font-size: 24px;
  }
  .level-card {
    padding: 1.2rem;
    min-height: 240px;
  }
  .level-icon {
    width: 50px;
    height: 50px;
    .q-icon {
      font-size: 28px;
    }
  }
  .level-title {
    font-size: 20px;
  }
}
</style>
