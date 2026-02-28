// simple reactive store with modules and pub/sub
const subscribers = new Set();

const defaultState = {
  auth: { user: null, token: null, roles: [] },
  cart: { items: [] },
  ui: { theme: 'light', layout: 'store' },
  products: { list: [], query: '' },
};

let state = JSON.parse(JSON.stringify(defaultState));

function notify() {
  subscribers.forEach((s) => s(getState()));
}

export function subscribe(cb) {
  subscribers.add(cb);
  cb(getState());
  return () => subscribers.delete(cb);
}

export function getState() {
  return state;
}

export function commit(path, value) {
  // path like 'auth.user' or 'cart'
  const parts = path.split('.');
  let target = state;
  for (let i = 0; i < parts.length - 1; i++) {
    target = target[parts[i]];
    if (!target) return;
  }
  target[parts[parts.length - 1]] = value;
  notify();
}

export function merge(moduleName, patch) {
  state[moduleName] = { ...(state[moduleName] || {}), ...patch };
  notify();
}

export function hydrateFromLocalStorage() {
  try {
    const rawAuth = localStorage.getItem('store.auth');
    const rawCart = localStorage.getItem('store.cart');
    if (rawAuth) {
      state.auth = { ...state.auth, ...JSON.parse(rawAuth) };
    }
    if (rawCart) {
      state.cart = { ...state.cart, ...JSON.parse(rawCart) };
    }
  } catch (e) {
    console.warn('Failed to hydrate store', e);
  }
  notify();
}

export function persistToLocalStorage() {
  try {
    localStorage.setItem('store.auth', JSON.stringify(state.auth));
    localStorage.setItem('store.cart', JSON.stringify(state.cart));
  } catch (e) {
    console.warn('Failed to persist store', e);
  }
}

// auto-persist on changes (debounced minimal)
let _persistTimer = null;
subscribe(() => {
  clearTimeout(_persistTimer);
  _persistTimer = setTimeout(persistToLocalStorage, 200);
});

export default {
  subscribe,
  getState,
  commit,
  merge,
  hydrateFromLocalStorage,
  persistToLocalStorage,
};
