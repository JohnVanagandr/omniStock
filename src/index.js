/**
 * router/index.js
 * Router SPA basado en History API.
 * Características: lazy loading, guards de auth/rol, cambio dinámico de layouts.
 */
import { store } from "@/store/index.js";
import { ROUTES } from "@/constants/routes.js";

// ─── Definición de rutas ─────────────────────────────
const routes = [
  // Tienda pública
  {
    path: ROUTES.HOME,
    component: () => import("@/pages/store/HomePage.js"),
    meta: { layout: "store", title: "Tienda" },
  },
  {
    path: ROUTES.PRODUCT_DETAIL,
    component: () => import("@/pages/store/ProductDetailPage.js"),
    meta: { layout: "store", title: "Producto" },
  },
  {
    path: ROUTES.SEARCH,
    component: () => import("@/pages/store/SearchPage.js"),
    meta: { layout: "store", title: "Buscar" },
  },
  {
    path: ROUTES.CART,
    component: () => import("@/pages/store/CartPage.js"),
    meta: { layout: "store", title: "Carrito", requiresAuth: true },
  },
  {
    path: ROUTES.CHECKOUT,
    component: () => import("@/pages/store/CheckoutPage.js"),
    meta: { layout: "store", title: "Checkout", requiresAuth: true },
  },
  {
    path: ROUTES.ORDER_SUCCESS,
    component: () => import("@/pages/store/OrderSuccessPage.js"),
    meta: { layout: "store", title: "Pedido exitoso", requiresAuth: true },
  },
  {
    path: ROUTES.ORDERS,
    component: () => import("@/pages/store/OrdersPage.js"),
    meta: { layout: "store", title: "Mis pedidos", requiresAuth: true },
  },

  // Auth
  {
    path: ROUTES.LOGIN,
    component: () => import("@/pages/auth/LoginPage.js"),
    meta: { layout: "auth", title: "Iniciar sesión", guestOnly: true },
  },
  {
    path: ROUTES.REGISTER,
    component: () => import("@/pages/auth/RegisterPage.js"),
    meta: { layout: "auth", title: "Crear cuenta", guestOnly: true },
  },
  {
    path: ROUTES.FORGOT_PASSWORD,
    component: () => import("@/pages/auth/ForgotPasswordPage.js"),
    meta: { layout: "auth", title: "Recuperar contraseña" },
  },

  // Admin
  {
    path: ROUTES.ADMIN,
    component: () => import("@/pages/admin/DashboardPage.js"),
    meta: {
      layout: "admin",
      title: "Dashboard",
      requiresAuth: true,
      roles: ["admin", "manager"],
    },
  },
  {
    path: ROUTES.ADMIN_PRODUCTS,
    component: () => import("@/pages/admin/ProductsPage.js"),
    meta: {
      layout: "admin",
      title: "Productos",
      requiresAuth: true,
      roles: ["admin", "manager"],
    },
  },
  {
    path: ROUTES.ADMIN_INVENTORY,
    component: () => import("@/pages/admin/InventoryPage.js"),
    meta: {
      layout: "admin",
      title: "Inventario",
      requiresAuth: true,
      roles: ["admin", "manager"],
    },
  },
  {
    path: ROUTES.ADMIN_ORDERS,
    component: () => import("@/pages/admin/OrdersPage.js"),
    meta: {
      layout: "admin",
      title: "Pedidos",
      requiresAuth: true,
      roles: ["admin", "manager"],
    },
  },
  {
    path: ROUTES.ADMIN_CUSTOMERS,
    component: () => import("@/pages/admin/CustomersPage.js"),
    meta: {
      layout: "admin",
      title: "Clientes",
      requiresAuth: true,
      roles: ["admin"],
    },
  },
  {
    path: ROUTES.ADMIN_REPORTS,
    component: () => import("@/pages/admin/ReportsPage.js"),
    meta: {
      layout: "admin",
      title: "Reportes",
      requiresAuth: true,
      roles: ["admin"],
    },
  },

  // 404
  {
    path: ROUTES.NOT_FOUND,
    component: () => import("@/pages/NotFoundPage.js"),
    meta: { layout: "store", title: "Página no encontrada" },
  },
];

// ─── Factory del router ──────────────────────────────
function createRouter() {
  let currentLayout = null;

  /** Navega a una nueva ruta (pushState) */
  function push(path) {
    window.history.pushState({}, "", path);
    handleChange();
  }

  /** Reemplaza la URL actual (sin agregar al historial) */
  function replace(path) {
    window.history.replaceState({}, "", path);
    handleChange();
  }

  /** Resuelve la ruta actual contra la lista de rutas */
  function resolve(path) {
    const cleanPath = path.split("?")[0];
    for (const route of routes) {
      if (route.path === "*") continue;
      const pattern =
        "^" + route.path.replace(/:([^/]+)/g, "(?<$1>[^/]+)") + "$";
      const match = cleanPath.match(new RegExp(pattern));
      if (match) return { route, params: match.groups || {} };
    }
    return { route: routes.find((r) => r.path === "*"), params: {} };
  }

  /** Extrae query string como objeto */
  function getQuery() {
    return Object.fromEntries(new URLSearchParams(window.location.search));
  }

  /** Cambia el layout si es diferente al actual (sin recargar página) */
  async function switchLayout(layoutName) {
    if (currentLayout === layoutName) return;
    try {
      const mod = await import(
        `@/components/layout/${capitalize(layoutName)}Layout.js`
      );
      const Layout = mod.default;
      const wrapper = document.getElementById("app-layout");
      if (wrapper) {
        wrapper.dataset.layout = layoutName;
        wrapper.innerHTML = Layout();
      }
      currentLayout = layoutName;
    } catch (err) {
      console.warn(`[Router] Layout "${layoutName}" no encontrado`, err);
    }
  }

  /** Ciclo principal: guards → layout → página */
  async function handleChange() {
    const path = window.location.pathname;
    const { route, params } = resolve(path);
    const meta = route.meta || {};

    // Actualizar título
    document.title = `${meta.title ? meta.title + " — " : ""}${import.meta.env.VITE_APP_NAME || "Inventra"}`;

    // Guard: autenticación requerida
    if (meta.requiresAuth && !store.getters.isLoggedIn()) {
      store.actions.setPendingRedirect(path);
      replace(ROUTES.LOGIN);
      return;
    }

    // Guard: solo invitados (ej: login cuando ya hay sesión activa)
    if (meta.guestOnly && store.getters.isLoggedIn()) {
      replace(ROUTES.HOME);
      return;
    }

    // Guard: verificar rol de usuario
    if (meta.roles && !meta.roles.includes(store.getters.userRole())) {
      replace(ROUTES.HOME);
      return;
    }

    // Cambiar layout
    await switchLayout(meta.layout || "store");

    // Cargar y renderizar la página (lazy)
    try {
      const { default: Page } = await route.component();
      const outlet = document.getElementById("router-outlet");
      if (outlet) outlet.innerHTML = await Page({ params, query: getQuery() });

      window.scrollTo({ top: 0, behavior: "instant" });

      // Evento para que los componentes puedan inicializarse tras el render
      document.dispatchEvent(
        new CustomEvent("route:changed", { detail: { path, params, meta } }),
      );
    } catch (err) {
      console.error("[Router] Error al cargar la página:", err);
    }
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /** Arranca el router */
  function init() {
    // Botones atrás/adelante del navegador
    window.addEventListener("popstate", handleChange);

    // Interceptar <a data-link> para navegación SPA sin recarga
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest("[data-link]");
      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute("href") || anchor.dataset.href;
        if (href) push(href);
      }
    });

    // Render inicial
    handleChange();
  }

  return {
    init,
    push,
    replace,
    resolve,
    currentPath: () => window.location.pathname,
  };
}

export const router = createRouter();
