<template>
  <q-page class="page-bg">
    <!-- Fondo dinámico -->
    <div class="bg aurora"></div>
    <div class="bg grid"></div>
    <div class="bg noise"></div>

    <div class="container">
      <div v-if="msg.error" class="banner error" aria-live="polite">
        {{ msg.error }}
      </div>

      <!-- Header -->
      <div class="header-card q-mb-lg">
        <div class="header-left">
          <div class="avatar-wrap">
            <img
              v-if="avatarSrc"
              :src="avatarSrc"
              class="avatar"
              alt="Foto de perfil"
              decoding="async"
              @error="onAvatarError"
            />
            <div v-else class="avatar placeholder" aria-label="Iniciales">
              {{ initials }}
            </div>
          </div>

          <div class="identity">
            <!-- ⚠️ NARANJA FORZADO con !important -->
            <div
              class="name"
              style="
                color: #ff8a3d !important;
                font-size: 34px;
                font-weight: 800;
                line-height: 1.12;
                letter-spacing: 0.3px;
                text-shadow: 0 2px 20px rgba(255, 138, 61, 0.25);
              "
            >
              {{ me.nombres }} {{ me.apellidos }}
            </div>
            <div class="email">{{ me.correo }}</div>

            <div class="chips">
              <q-chip
                dense
                square
                color="white"
                text-color="black"
                icon="school"
              >
                {{ levelLabel }}
              </q-chip>
              <q-chip dense square color="primary" icon="badge">
                {{ roleLabel }}
              </q-chip>
            </div>
          </div>
        </div>

        <div class="header-right">
          <q-btn
            color="accent"
            unelevated
            no-caps
            icon="edit"
            label="Editar perfil"
            class="edit-btn"
            @click="goEdit"
          />
        </div>
      </div>

      <div class="grid">
        <!-- Columna izquierda: resumen -->
        <q-card flat bordered class="card">
          <q-card-section>
            <div class="mini-info">
              <div class="row-info">
                <div class="k">
                  <q-icon name="mail" size="18px" class="q-mr-sm" />Correo
                </div>
                <div class="v nosel">{{ me.correo }}</div>
              </div>
              <div class="row-info">
                <div class="k">
                  <q-icon name="person" size="18px" class="q-mr-sm" />Usuario
                </div>
                <div class="v nosel">{{ me.nombreusuario }}</div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Columna derecha: detalles -->
        <div class="right-col">
          <!-- Datos -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="account_circle" class="q-mr-sm" /> Datos de la
                cuenta
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">Nombres</div>
                  <div class="value-box nosel">{{ me.nombres }}</div>
                </div>
                <div>
                  <div class="label">Apellidos</div>
                  <div class="value-box nosel">{{ me.apellidos }}</div>
                </div>
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">Correo electrónico</div>
                  <div class="value-box nosel">{{ me.correo }}</div>
                </div>
                <div>
                  <div class="label">Nombre de usuario</div>
                  <div class="value-box nosel">{{ me.nombreusuario }}</div>
                </div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Enlaces -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="link" class="q-mr-sm" /> Enlaces profesionales
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">LinkedIn</div>
                  <div class="value-box value-with-btn nosel">
                    <span class="truncate">{{ me.linkedin_url || "—" }}</span>
                    <q-btn
                      round
                      dense
                      flat
                      icon="open_in_new"
                      :href="linkOrNull(me.linkedin_url)"
                      target="_blank"
                      :disable="!me.linkedin_url"
                    />
                  </div>
                </div>
                <div>
                  <div class="label">GitHub</div>
                  <div class="value-box value-with-btn nosel">
                    <span class="truncate">{{ me.github_url || "—" }}</span>
                    <q-btn
                      round
                      dense
                      flat
                      icon="open_in_new"
                      :href="linkOrNull(me.github_url)"
                      target="_blank"
                      :disable="!me.github_url"
                    />
                  </div>
                </div>
              </div>

              <div class="form-1col">
                <div>
                  <div class="label">Sitio web</div>
                  <div class="value-box value-with-btn nosel">
                    <span class="truncate">{{ me.web_url || "—" }}</span>
                    <q-btn
                      round
                      dense
                      flat
                      icon="open_in_new"
                      :href="linkOrNull(me.web_url)"
                      target="_blank"
                      :disable="!me.web_url"
                    />
                  </div>
                </div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Bio -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="article" class="q-mr-sm" /> Biografía profesional
              </div>
              <div class="value-box nosel multiline">
                {{ me.bio || "—" }}
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { api } from "boot/axios";
import { useSessionLockStore } from "src/stores/sessionLock";
import { useProfileStore } from "src/stores/profile";

const router = useRouter();
const lock = useSessionLockStore();
const profileStore = useProfileStore();
profileStore.loadAvatarVersion();

const me = reactive({
  nombres: "",
  apellidos: "",
  correo: "",
  nombreusuario: "",
  rol: null,
  estudiante: { nivelacademico: null },
  foto: null,
  linkedin_url: "",
  github_url: "",
  web_url: "",
  bio: "",
});

const msg = reactive({ error: "" });
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

const avatarSrc = computed(() =>
  me.foto
    ? `${API_BASE}/storage/avatars/${me.foto}?v=${profileStore.avatarVersion}`
    : null
);
const initials = computed(() => {
  const s = `${me.nombres} ${me.apellidos}`.trim();
  return s
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase() || "")
    .join("");
});
const levelLabel = computed(() => me.estudiante?.nivelacademico || "—");
const roleLabel = computed(() => me.rol || "—");

function onAvatarError() {
  me.foto = null;
}
function goEdit() {
  lock.allowOnce();
  router.push({ name: "profile-edit" });
}
function linkOrNull(v) {
  if (!v) return null;
  return v && !/^https?:\/\//i.test(v) ? `https://${v}` : v;
}

async function load() {
  try {
    const { data } = await api.get("/me");
    Object.assign(me, data || {});
  } catch (e) {
    msg.error = e?.response?.data?.message || "No se pudo cargar tu perfil.";
  }
}
onMounted(load);
</script>

<style scoped>
/* ===== PALETA ===== */
:root {
  --bg-1: #0f1a36;
  --bg-2: #0b1230;
  --card: rgba(25, 25, 59, 0.62);
  --card-border: rgba(255, 255, 255, 0.2);
  --text: #ffffff;
  --accent: #ff6b6b;
  --section-border: rgba(255, 255, 255, 0.28);
  --section-bg: rgba(25, 25, 59, 0.72);
}

/* ===== LAYOUT / TEXTO ===== */
.page-bg {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: var(--text);
  background: linear-gradient(180deg, var(--bg-1), var(--bg-2));
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
}
.identity .email {
  color: var(--text);
  opacity: 0.9;
}
.section-title,
.label,
.row-info .k,
.row-info .v {
  color: #fff;
}

/* ===== EVITAR CURSOR / SELECCIÓN EN TEXTO FIJO ===== */
.nosel {
  user-select: none; /* no seleccionable */
  -webkit-user-select: none;
  cursor: default; /* sin cursor de texto */
}

/* ===== FONDO DINÁMICO FLUIDO ===== */
.bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.bg.aurora::before,
.bg.aurora::after {
  content: "";
  position: absolute;
  width: 130vmax;
  height: 130vmax;
  filter: blur(80px);
  opacity: 0.32;
  will-change: transform;
  background: radial-gradient(closest-side, #6a78ff 0%, transparent 60%) 18% 28%/46%
      46% no-repeat,
    radial-gradient(closest-side, #ff6b6b 0%, transparent 60%) 82% 22%/36% 36%
      no-repeat,
    radial-gradient(closest-side, #19c3aa 0%, transparent 60%) 58% 78%/42% 42%
      no-repeat;
  animation: drift-slow 90s cubic-bezier(0.22, 0.61, 0.36, 1) infinite alternate;
}
.bg.aurora::after {
  opacity: 0.26;
  transform: translate3d(-8%, -6%, 0) rotate(8deg);
  animation-duration: 130s;
}
@keyframes drift-slow {
  0% {
    transform: translate3d(-10%, -6%, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(8%, 5%, 0) rotate(8deg);
  }
  100% {
    transform: translate3d(-6%, 9%, 0) rotate(-6deg);
  }
}
.bg.grid {
  background-image: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.08) 0.5px,
    transparent 0.6px
  );
  background-size: 28px 28px;
  opacity: 0.4;
  mask-image: radial-gradient(ellipse at 50% 60%, black 60%, transparent 100%);
}
.bg.noise {
  background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=");
  mix-blend-mode: overlay;
  opacity: 0.05;
  animation: grain 1.8s steps(2) infinite;
}
@keyframes grain {
  to {
    transform: translate(-1%, 1%);
  }
}

/* ===== HEADER Y GRID ===== */
.header-card {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  padding: 18px 20px;
  margin-top: 8px;
  border-radius: 20px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.02)
  );
  border: 1.5px solid var(--card-border);
  backdrop-filter: blur(10px) saturate(120%);
  box-shadow: 0 22px 62px rgba(0, 0, 0, 0.38);
}
.header-left {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 18px;
  align-items: center;
}
.grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 16px;
}

/* ===== CARDS ===== */
.card {
  background: var(--card);
  border: 1.5px solid var(--card-border);
  color: var(--text);
  border-radius: 18px;
  backdrop-filter: blur(8px) saturate(120%);
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s;
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.32);
  background: rgba(25, 25, 59, 0.7);
}

/* ===== SECCIONES CON MARCO DESTACADO ===== */
.card.section {
  background: var(--section-bg) !important;
  border: 2px solid var(--section-border) !important;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35),
    inset 0 0 0.5px rgba(255, 255, 255, 0.35);
  position: relative;
  overflow: hidden;
}
.card.section::before {
  content: "";
  position: absolute;
  inset: -1px;
  pointer-events: none;
  border-radius: 16px;
  padding: 1px;
  background: conic-gradient(
    from 140deg,
    rgba(255, 255, 255, 0.12),
    rgba(255, 255, 255, 0) 20% 60%,
    rgba(255, 255, 255, 0.12)
  );
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
.card.section:hover {
  background: rgba(25, 25, 59, 0.78) !important;
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.4),
    inset 0 0 0.5px rgba(255, 255, 255, 0.45);
}

/* ===== TÍTULO DE SECCIÓN ===== */
.section-title {
  color: #fff !important;
  font-weight: 800;
  margin-bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.12),
    rgba(255, 255, 255, 0.04)
  );
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  box-shadow: inset 0 0 0.5px rgba(255, 255, 255, 0.45);
}

/* ===== BOXES DE LECTURA ===== */
.value-box {
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1.6px solid rgba(255, 255, 255, 0.28);
  border-radius: 12px;
  color: #fff;
  box-shadow: inset 0 0 0.5px rgba(255, 255, 255, 0.35);
}
.value-with-btn :deep(.q-btn) {
  margin-left: 6px;
}
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
}
.multiline {
  min-height: 84px;
  padding: 10px 12px;
  align-items: flex-start;
  line-height: 1.5;
  white-space: pre-wrap;
}

/* ===== AVATAR ===== */
.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}
.avatar.placeholder {
  display: grid;
  place-items: center;
  background: #b83a2d;
  color: #fff;
  font-weight: 800;
  font-size: 40px;
}

/* ===== LADO IZQUIERDO / SEPARADORES ===== */
.mini-info {
  padding: 4px 12px 12px;
  font-size: 13px;
}
.row-info {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.28);
}
.row-info:last-child {
  border-bottom: 0;
}

/* ===== MENSAJES ===== */
.banner {
  position: relative;
  z-index: 1;
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 14px;
}
.banner.error {
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid rgba(255, 107, 107, 0.4);
  color: #ffd1d1;
}

/* ===== RESPONSIVE ===== */
.right-col {
  display: grid;
  gap: 16px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .header-card {
    grid-template-columns: 1fr;
  }
  .header-right {
    justify-self: start;
  }
}
</style>
