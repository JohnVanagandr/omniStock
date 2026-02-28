import store from '../store';

class Router {
  constructor() {
    this.routes = [];
    this.rootEl = null;
    this.current = null;
  }

  addRoute(path, loader, { auth = false, roles = [], layout = 'store' } = {}) {
    this.routes.push({ path, loader, auth, roles, layout });
  }

  findRoute(path) {
    return this.routes.find((r) => r.path === path) || null;
  }

  async loadRoute(route) {
    if (!route) return this.renderNotFound();
    // guards
    const authState = store.getState().auth;
    if (route.auth && !authState.token) {
      return this.navigate('/auth/login');
    }
    if (route.roles && route.roles.length) {
      const has = route.roles.some((r) => (authState.roles || []).includes(r));
      if (!has) return this.renderForbidden();
    }

    // dynamic layout
    document.body.dataset.layout = route.layout || 'store';

    // lazy load page
    const mod = await route.loader();
    // Solo actualiza el contenido de #productsGrid
    const grid = document.getElementById('productsGrid');
    if (mod && mod.default && grid) {
      grid.innerHTML = '';
      const node = await mod.default();
      if (typeof node === 'string') grid.innerHTML = node;
      else if (node instanceof Node) grid.appendChild(node);
    }
  }

  renderNotFound() {
    if (this.rootEl) this.rootEl.innerHTML = '<h2>404 - Not Found</h2>';
  }

  renderForbidden() {
    if (this.rootEl) this.rootEl.innerHTML = '<h2>403 - Forbidden</h2>';
  }

  navigate(path) {
    history.pushState({}, '', path);
    return this._onRouteChange();
  }

  async _onRouteChange() {
    const path = location.pathname || '/';
    const route = this.findRoute(path);
    this.current = path;
    await this.loadRoute(route);
  }

  init(rootSelector) {
    this.rootEl = document.querySelector(rootSelector);
    window.addEventListener('popstate', () => this._onRouteChange());
    // delegate links
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('http') || a.target) return;
      e.preventDefault();
      this.navigate(href);
    });
    this._onRouteChange();
  }
}

// default route definitions centralized here (lazy imports)
const ROUTES = [
  { path: '/', loader: () => import('../pages/homePage.js'), auth: false, layout: 'store' },
  { path: '/shop', loader: () => import('../pages/shopPage.js'), auth: false, layout: 'store' },
  { path: '/admin', loader: () => import('../pages/adminPage.js'), auth: true, roles: ['admin'], layout: 'admin' },
  { path: '/auth/login', loader: () => import('../pages/authPage.js'), auth: false, layout: 'auth' },
];

const router = new Router();

export function registerRoutes() {
  ROUTES.forEach((r) => router.addRoute(r.path, r.loader, { auth: r.auth, roles: r.roles || [], layout: r.layout }));
}

export default router;
