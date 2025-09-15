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

      <div class="grid">
        <!-- Columna izquierda: avatar / control -->
        <q-card flat bordered class="card section">
          <q-card-section>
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

            <div class="avatar-actions">
              <q-btn
                no-caps
                color="primary"
                label="Cambiar foto"
                @click="openFile"
              />
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="onFileChange"
              />
              <q-btn
                flat
                no-caps
                label="Cancelar"
                v-if="localAvatar"
                @click="cancelLocalAvatar"
              />
            </div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="center">
            <q-btn
              color="accent"
              no-caps
              :loading="busy.avatar"
              :disable="!localAvatar"
              label="Subir foto"
              @click="uploadAvatar"
            />
          </q-card-actions>
        </q-card>

        <!-- Columna derecha: formularios -->
        <div class="right-col">
          <!-- Datos de la cuenta (solo lectura visual o editable según necesites) -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="account_circle" class="q-mr-sm" /> Datos de la
                cuenta
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">Nombres</div>
                  <q-input dense v-model="form.nombres" outlined />
                </div>
                <div>
                  <div class="label">Apellidos</div>
                  <q-input dense v-model="form.apellidos" outlined />
                </div>
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">Correo</div>
                  <q-input dense v-model="form.correo" outlined />
                </div>
                <div>
                  <div class="label">Nombre de usuario</div>
                  <q-input dense v-model="form.nombreusuario" outlined />
                </div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Enlaces profesionales (editables) -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="link" class="q-mr-sm" /> Enlaces profesionales
              </div>

              <div class="form-2col">
                <div>
                  <div class="label">LinkedIn</div>
                  <q-input
                    dense
                    v-model="form.linkedin_url"
                    outlined
                    placeholder="https://www.linkedin.com/in/usuario"
                  />
                </div>
                <div>
                  <div class="label">GitHub</div>
                  <q-input
                    dense
                    v-model="form.github_url"
                    outlined
                    placeholder="https://github.com/usuario"
                  />
                </div>
              </div>

              <div class="form-1col">
                <div>
                  <div class="label">Sitio web</div>
                  <q-input
                    dense
                    v-model="form.web_url"
                    outlined
                    placeholder="https://tusitio.com"
                  />
                </div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Biografía (editable) -->
          <q-card flat bordered class="card section">
            <q-card-section>
              <div class="section-title">
                <q-icon name="article" class="q-mr-sm" /> Biografía
              </div>
              <q-input
                type="textarea"
                v-model="form.bio"
                outlined
                autogrow
                maxlength="800"
                counter
                placeholder="Cuéntanos sobre ti, tus metas e intereses..."
              />
            </q-card-section>

            <q-card-actions align="right">
              <q-btn
                color="primary"
                no-caps
                :loading="busy.save"
                label="Guardar cambios"
                @click="saveProfile"
              />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </div>

    <!-- D I Á L O G O :  Foto actualizada -->
    <q-dialog
      v-model="dialog.open"
      transition-show="scale"
      transition-hide="scale"
      persistent
    >
      <q-card class="dialog-card">
        <button class="close-x" @click="closeDialog" aria-label="Cerrar">
          <q-icon name="close" />
        </button>

        <q-card-section class="dialog-header">
          <q-icon name="check_circle" class="ok-icon" />
          <div class="dialog-title">Foto actualizada</div>
          <div class="dialog-subtitle">
            Tu nueva imagen de perfil se ha guardado correctamente.
          </div>
        </q-card-section>

        <q-card-section class="dialog-body">
          <img
            v-if="dialog.url"
            :src="dialog.url"
            :key="dialog.url"
            alt="Nueva foto"
            class="dialog-avatar"
            decoding="async"
          />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn color="primary" no-caps label="Cerrar" @click="closeDialog" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- D I Á L O G O :  Cambios guardados -->
    <q-dialog
      v-model="saveDlg.open"
      transition-show="scale"
      transition-hide="scale"
      persistent
    >
      <q-card class="dialog-card">
        <button
          class="close-x"
          @click="closeSaveDialog(false)"
          aria-label="Cerrar"
        >
          <q-icon name="close" />
        </button>

        <q-card-section class="dialog-header">
          <q-icon name="check_circle" class="ok-icon" />
          <div class="dialog-title">Perfil actualizado</div>
          <div class="dialog-subtitle">
            Tus cambios se guardaron correctamente.
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn
            flat
            no-caps
            label="Seguir editando"
            @click="closeSaveDialog(false)"
          />
          <q-btn
            color="primary"
            no-caps
            label="Salir"
            @click="closeSaveDialog(true)"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { api } from "boot/axios";
import { useSessionLockStore } from "src/stores/sessionLock";
import { useProfileStore } from "src/stores/profile";

const router = useRouter();
const lock = useSessionLockStore();
const profileStore = useProfileStore();
profileStore.loadAvatarVersion();

const me = reactive({
  idusuario: null,
  nombres: "",
  apellidos: "",
  correo: "",
  nombreusuario: "",
  rol: null,
  estudiante: { nivelacademico: null },
  foto: null,
});

const form = reactive({
  nombres: "",
  apellidos: "",
  correo: "",
  nombreusuario: "",
  linkedin_url: "",
  github_url: "",
  web_url: "",
  bio: "",
});

const msg = reactive({ error: "" });

const dialog = reactive({ open: false, url: null });
const saveDlg = reactive({ open: false });

const fileInput = ref(null);
const localAvatar = ref(null);

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

const avatarSrc = computed(() => {
  if (localAvatar.value) return URL.createObjectURL(localAvatar.value);
  return me.foto
    ? `${API_BASE}/storage/avatars/${me.foto}?v=${profileStore.avatarVersion}`
    : null;
});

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

const busy = reactive({ avatar: false, save: false });

function openFile() {
  msg.error = "";
  fileInput.value?.click();
}
function onFileChange(e) {
  msg.error = "";
  const f = e.target.files?.[0];
  if (f) localAvatar.value = f;
}
function cancelLocalAvatar() {
  msg.error = "";
  localAvatar.value = null;
  if (fileInput.value) fileInput.value.value = "";
}
function onAvatarError() {
  localAvatar.value = null;
  me.foto = null;
}

async function fetchMe() {
  try {
    const { data } = await api.get("/me");
    Object.assign(me, data || {});
    form.nombres = data?.nombres || me.nombres || "";
    form.apellidos = data?.apellidos || me.apellidos || "";
    form.correo = data?.correo || me.correo || "";
    form.nombreusuario = data?.nombreusuario || me.nombreusuario || "";
    form.linkedin_url = data?.linkedin_url || "";
    form.github_url = data?.github_url || "";
    form.web_url = data?.web_url || "";
    form.bio = data?.bio || "";
  } catch (e) {
    msg.error = e?.response?.data?.message || "No se pudo cargar tu perfil.";
  }
}

async function uploadAvatar() {
  if (!localAvatar.value) return;
  msg.error = "";
  busy.avatar = true;

  try {
    const fd = new FormData();
    fd.append("avatar", localAvatar.value);

    const { data } = await api.post("/me/profile/avatar", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    if (!data?.foto) throw new Error("Respuesta de avatar inválida.");

    me.foto = data.foto;

    localAvatar.value = null;
    if (fileInput.value) fileInput.value.value = "";

    profileStore.bumpAvatarVersion();

    dialog.url = `${API_BASE}/storage/avatars/${me.foto}?v=${profileStore.avatarVersion}`;
    dialog.open = true;
  } catch (e) {
    msg.error =
      e?.response?.data?.message || e?.message || "No se pudo subir la foto.";
  } finally {
    busy.avatar = false;
  }
}

async function saveProfile() {
  msg.error = "";
  busy.save = true;
  try {
    await api.patch("/me/profile", {
      nombres: form.nombres || null,
      apellidos: form.apellidos || null,
      correo: form.correo || null,
      nombreusuario: form.nombreusuario || null,
      linkedin_url: form.linkedin_url || null,
      github_url: form.github_url || null,
      web_url: form.web_url || null,
      bio: form.bio || null,
    });
    saveDlg.open = true;
  } catch (e) {
    msg.error = e?.response?.data?.message || "No se pudo guardar el perfil.";
  } finally {
    busy.save = false;
  }
}

function closeDialog() {
  dialog.open = false;
  setTimeout(() => (dialog.url = null), 120);
}

function closeSaveDialog(goDash) {
  saveDlg.open = false;
  if (goDash) {
    lock?.allowOnce?.();
    router.push({ name: "dashboard" });
  }
}

onMounted(fetchMe);
</script>

<style scoped>
/* ===== PALETA ===== */
:root {
  --bg-1: #0f1a36;
  --bg-2: #0b1230;
  --card: rgba(25, 25, 59, 0.62);
  --card-border: rgba(255, 255, 255, 0.2);
  --text: #ffffff;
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
.section-title,
.label,
.row-info .k,
.row-info .v {
  color: #fff;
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

/* ===== GRID ===== */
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

/* ===== FORM LAYOUT ===== */
.form-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.form-1col {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.label {
  font-size: 12px;
  margin-bottom: 4px;
  opacity: 1;
}

/* ===== AVATAR ===== */
.avatar-wrap {
  display: grid;
  place-items: center;
  padding: 18px 0;
}
.avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border: 3px solid rgba(255, 255, 255, 0.2);
}
.avatar.placeholder {
  width: 140px;
  height: 140px;
  display: grid;
  place-items: center;
  background: #b83a2d;
  color: #fff;
  font-weight: 800;
  font-size: 42px;
  border-radius: 50%;
}
.avatar-actions {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 8px;
}
.hidden {
  display: none;
}

/* ===== INPUTS: blanco y contorno visible ===== */
:deep(.q-field--outlined .q-field__control) {
  border-radius: 12px;
}
:deep(.q-field--outlined .q-field__control:before) {
  border: 1.6px solid rgba(255, 255, 255, 0.28);
}
:deep(.q-field__native),
:deep(.q-field__label),
:deep(.q-field__append .q-icon),
:deep(.q-field__prepend .q-icon) {
  color: #ffffff !important;
  opacity: 1 !important;
}
:deep(.q-field--focused .q-field__control:before) {
  border-color: #ff8a3d !important;
}
:deep(.q-field--focused .q-field__control) {
  box-shadow: 0 0 0 3px rgba(255, 138, 61, 0.15);
}

/* ===== MENSAJES / DIÁLOGOS ===== */
.banner {
  margin-bottom: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 14px;
}
.banner.error {
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid rgba(255, 107, 107, 0.4);
  color: #ffd1d1;
}
.dialog-card {
  width: 520px;
  max-width: 92vw;
  background: rgba(20, 26, 51, 0.98);
  color: #ecf0f1;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.dialog-header {
  text-align: center;
}
.ok-icon {
  font-size: 42px;
  color: #4caf50;
  margin-bottom: 6px;
}
.dialog-title {
  font-size: 20px;
  font-weight: 800;
}
.dialog-subtitle {
  font-size: 13px;
  color: #9aa3ad;
  margin-top: 2px;
}
.dialog-body {
  display: grid;
  place-items: center;
  padding-top: 0;
}
.dialog-avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  margin: 0 auto;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
  border: 2px solid rgba(236, 240, 241, 0.15);
}
.close-x {
  position: absolute;
  right: 8px;
  top: 8px;
  background: transparent;
  border: 0;
  color: #fff;
  cursor: pointer;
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
}
</style>
