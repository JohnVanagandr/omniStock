import store from '../store';
import router, { registerRoutes } from '../router';
import { loadTheme } from '../store/ui.actions';
import { loadCurrentUserAction } from '../store/auth.actions';
import { logger } from '../utils/logger';
import { APP_CONFIG } from '../config/app.config';

import { mountToastContainer } from '../components/ui/ToastContainer.js';
import { mountModalController } from '../components/ui/ModalController.js';
import { mountHeader } from '../components/ui/Header.js';
import { mountFooter } from '../components/ui/Footer.js';

async function initStore() {
  // hydrate auth and cart first to avoid UI flicker
  store.hydrateFromLocalStorage();
}

export async function bootstrap() {
  logger.info(`Iniciando ${APP_CONFIG.name} v${APP_CONFIG.version}`);

  // 1) initialize store
  await initStore();

  // theme + global UI
  loadTheme();
  mountToastContainer();
  mountHeader();
  mountFooter();
  // mountModalController();

  // attempt restore session
  await loadCurrentUserAction();

  // 2) Register routes and mount app
  registerRoutes();

  // global listeners
  _registerGlobalEvents();

  router.init('#app');
  logger.info('Aplicación iniciada ✓');
}

function _registerGlobalEvents() {
  window.addEventListener('auth:expired', () => {
    import('../store/ui.actions').then(({ openModal, addToast }) => {
      // simple toast for expiration
      const t = document.createElement('div');
      t.textContent = '⏰ Tu sesión expiró. Por favor inicia sesión nuevamente.';
      document.getElementById('toast-container')?.appendChild(t);
      openModal && openModal('auth');
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    logger.error('Promise no capturada:', event.reason);
  });
}

export default { bootstrap };
