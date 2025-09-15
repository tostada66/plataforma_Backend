<!-- src/pages/DashboardPage.vue -->
<template>
  <q-page class="q-pa-md page-dark">
    <div class="row items-center q-mb-md">
      <div class="text-h5 text-white">Dashboard</div>
      <q-space />

      <q-btn
        color="primary"
        no-caps
        icon="person"
        label="Ir a mi perfil"
        @click="goProfileView"
      />
    </div>

    <q-banner dense class="banner">
      Aquí irá el contenido de tu panel más adelante.
    </q-banner>
  </q-page>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useSessionLockStore } from "src/stores/sessionLock";

const router = useRouter();
const lock = useSessionLockStore();

function goProfileView() {
  // libera UNA navegación programática antes de cambiar de ruta
  try {
    lock?.allowOnce?.();
  } catch (e) {}
  router.push({ name: "profile-view" });
}
</script>

<style scoped>
.page-dark {
  background: linear-gradient(135deg, #111836 0%, #0d122a 100%);
  min-height: 100vh;
}
.banner {
  background: rgba(25, 25, 59, 0.9);
  color: #ecf0f1;
  border-radius: 12px;
}
</style>
