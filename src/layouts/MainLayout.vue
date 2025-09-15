<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Header: menú, logo y buscador -->
    <q-header elevated class="app-header">
      <q-toolbar class="header-toolbar">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menú"
          class="menu-btn"
          @click="toggleLeftDrawer"
        />

        <div class="logo-wrap">
          <div class="logo-icon">E</div>
          <div class="logo-text">EduPlatform</div>
        </div>

        <q-input
          v-model="search"
          dense
          clearable
          debounce="300"
          placeholder="Buscar cursos, temas, lecciones…"
          class="search-input"
          input-class="search-input-field"
          @keyup.enter="doSearch"
        >
          <template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </q-toolbar>
    </q-header>

    <!-- Drawer (sidebar) ocultable -->
    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :width="280"
      :breakpoint="768"
      bordered
      class="app-drawer"
    >
      <q-scroll-area class="fit drawer-scroll">
        <div class="drawer-inner q-py-md">
          <div class="drawer-title q-px-md q-mb-sm">Navegación</div>

          <q-list separator>
            <q-item clickable v-ripple @click="go('/DashboardPage')">
              <q-item-section avatar
                ><q-icon name="dashboard"
              /></q-item-section>
              <q-item-section>Dashboard</q-item-section>
            </q-item>

            <q-item clickable v-ripple @click="go('/explorar')">
              <q-item-section avatar><q-icon name="search" /></q-item-section>
              <q-item-section>Explorar cursos</q-item-section>
            </q-item>

            <q-item clickable v-ripple @click="go('/mis-cursos')">
              <q-item-section avatar
                ><q-icon name="menu_book"
              /></q-item-section>
              <q-item-section>Mis cursos</q-item-section>
            </q-item>

            <q-item clickable v-ripple @click="go('/progreso')">
              <q-item-section avatar
                ><q-icon name="track_changes"
              /></q-item-section>
              <q-item-section>Mi progreso</q-item-section>
            </q-item>

            <q-item clickable v-ripple @click="go('/configuracion')">
              <q-item-section avatar><q-icon name="settings" /></q-item-section>
              <q-item-section>Configuración</q-item-section>
            </q-item>
          </q-list>
        </div>
      </q-scroll-area>
    </q-drawer>

    <!-- Contenido principal -->
    <q-page-container class="page-bg">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const leftDrawerOpen = ref(true);
const search = ref("");

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function go(path) {
  router.push(path);
}

function doSearch() {
  if (!search.value?.trim()) return;
  console.log("Buscar:", search.value);
  // Ejemplo: router.push({ path: '/buscar', query: { q: search.value } })
}
</script>

<style lang="scss" scoped>
/*
  Usa tu paleta desde quasar.variables.scss mediante CSS vars:
  --q-primary  (#B83A2D), --q-accent (#FF6B6B), --q-secondary (#ECF0F1)
  Fondo oscuro: #111836 / #0D122A
*/

/* HEADER con mismo look & feel oscuro + glass */
.app-header {
  background: linear-gradient(
    135deg,
    rgba(17, 24, 54, 0.96) 0%,
    rgba(13, 18, 42, 0.96) 100%
  );
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(14px);
}

.header-toolbar {
  gap: 12px;
  min-height: 64px;
}

.menu-btn {
  color: var(--q-secondary);
}

/* Logo */
.logo-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: 12px;
}

.logo-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--q-primary);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 800;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  user-select: none;
}

.logo-text {
  color: var(--q-accent);
  font-weight: 700;
  font-size: 18px;
  letter-spacing: 0.2px;
  user-select: none;
}

/* BUSCADOR oscuro con glass (no blanco) */
.search-input {
  flex: 1;
  max-width: 780px;

  :deep(.q-field__control) {
    background: rgba(255, 255, 255, 0.06); /* capa translúcida */
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease,
      background 0.2s ease;
    backdrop-filter: blur(10px); /* efecto glass */
  }

  :deep(.q-field__control:hover) {
    border-color: rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.08);
  }

  :deep(.q-field--focused .q-field__control) {
    border-color: var(--q-primary);
    box-shadow: 0 0 0 3px rgba(184, 58, 45, 0.17);
    background: rgba(255, 255, 255, 0.1);
  }

  :deep(.q-field__native) {
    color: var(--q-secondary);
  }

  :deep(.q-field__native::placeholder) {
    color: rgba(236, 240, 241, 0.55);
  }

  :deep(.q-field__prepend .q-icon) {
    color: rgba(236, 240, 241, 0.75);
  }
}

/* DRAWER con mismo esquema oscuro + glass */
.app-drawer {
  background: rgba(7, 10, 41, 0.92);
  backdrop-filter: blur(14px);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  color: var(--q-secondary);
}

.drawer-inner {
  min-height: 100%;
}

.drawer-title {
  color: var(--q-primary);
  font-size: 12px;
  letter-spacing: 1px;
  font-weight: 700;
  text-transform: uppercase;
  opacity: 0.9;
}

/* Fondo del área de páginas */
.page-bg {
  background: linear-gradient(135deg, #111836 0%, #0d122a 100%);
  min-height: 100%;
}

/* Responsive */
@media (max-width: 768px) {
  .logo-text {
    display: none;
  }
}
</style>
