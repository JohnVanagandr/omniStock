import store from '../store';
import router, { registerRoutes } from '../router';

async function initStore() {
  // hydrate auth and cart first to avoid UI flicker
  store.hydrateFromLocalStorage();
}

export async function bootstrap() {
  // 1) Initialize store (hydrate)
  await initStore();

  // 2) Register routes and mount app
  registerRoutes();
  router.init('#app');
}

export default { bootstrap };
