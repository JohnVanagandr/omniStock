/**
 * main.js
 * ─────────────────────────────────────────────────────────────
 * Punto de entrada de la aplicación Inventra.
 *
 * Orden de inicialización:
 *  1. Estilos globales
 *  2. Tema (dark/light desde localStorage)
 *  3. Rutas del router
 *  4. Listeners globales (sesión expirada, etc.)
 *  5. Arranque del router
 */

// ── 1. Estilos globales ───────────────────────────────────────
import "@styles/index.css";
import "@styles/animations.css";

// ── 2. Core ───────────────────────────────────────────────────
import { loadTheme } from "@store/ui.actions";
import { loadCurrentUserAction } from "@store/auth.actions";
import { registerRoutes } from "@router/routes";
import router from "@router/router";
import { logger } from "@utils/logger";
import { APP_CONFIG } from "@config/app.config";

// ── Componentes globales persistentes (siempre en DOM) ────────
import { mountToastContainer } from "@components/ui/ToastContainer.js";
import { mountModalController } from "@components/ui/ModalController.js";

async function bootstrap() {
  logger.info(`Iniciando ${APP_CONFIG.name} v${APP_CONFIG.version}`);

  // 2a. Cargar tema guardado
  loadTheme();

  // 2b. Montar componentes globales (fuera del #app para no ser reemplazados)
  mountToastContainer();
  mountModalController();

  // 2c. Intentar restaurar sesión
  await loadCurrentUserAction();

  // 3. Registrar rutas
  registerRoutes();

  // 4. Listeners de eventos globales
  _registerGlobalEvents();

  // 5. Arrancar el router
  router.init("#app");

  logger.info("Aplicación iniciada ✓");
}

function _registerGlobalEvents() {
  // Sesión expirada (disparado por http.client.js al recibir 401)
  window.addEventListener("auth:expired", () => {
    import("@store/ui.actions").then(({ openModal, addToast }) => {
      addToast(
        "warning",
        "⏰ Tu sesión expiró. Por favor inicia sesión nuevamente.",
      );
      openModal("auth");
    });
  });

  // Errores no capturados
  window.addEventListener("unhandledrejection", (event) => {
    logger.error("Promise no capturada:", event.reason);
  });
}

bootstrap().catch((err) => {
  logger.error("Error fatal al iniciar la app:", err);
  document.getElementById("app").innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:16px;font-family:sans-serif;color:#ef4444">
      <div style="font-size:3rem">💥</div>
      <h2>Error al iniciar Inventra</h2>
      <pre style="background:#f1f5f9;color:#334155;padding:12px;border-radius:8px;font-size:.8rem">${err.message}</pre>
    </div>`;
});
