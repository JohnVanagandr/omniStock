import './style.css'


    // ======================================================
    // DATA — Productos de muestra
    // ======================================================
    const PRODUCTS = [
      { id: 1, name: 'Camisa Oxford Blanca Slim Fit', brand: 'Eleganza', category: 'clothes', emoji: '👕', price: 89900, original: 112000, stock: 142, maxStock: 200, badge: 'sale', rating: 4.5, reviews: 128 },
      { id: 2, name: 'Laptop UltraBook Pro 14" i7', brand: 'TechPro', category: 'tech', emoji: '💻', price: 3299000, original: null, stock: 8, maxStock: 50, badge: 'low', rating: 4.8, reviews: 64 },
      { id: 3, name: 'Silla Ergonómica Premium', brand: 'ErgoMax', category: 'home', emoji: '🪑', price: 649000, original: null, stock: 0, maxStock: 30, badge: 'out', rating: 4.6, reviews: 89 },
      { id: 4, name: 'Samsung Galaxy S24 FE 256GB', brand: 'Samsung', category: 'tech', emoji: '📱', price: 2499000, original: 2799000, stock: 34, maxStock: 100, badge: 'sale', rating: 4.7, reviews: 210 },
      { id: 5, name: 'Zapatillas Running Trail X9', brand: 'Sportek', category: 'sports', emoji: '👟', price: 189000, original: null, stock: 55, maxStock: 120, badge: 'new', rating: 4.4, reviews: 42 },
      { id: 6, name: 'Mochila Urbana Impermeable', brand: 'UrbanPack', category: 'clothes', emoji: '🎒', price: 124000, original: 155000, stock: 78, maxStock: 150, badge: 'sale', rating: 4.3, reviews: 97 },
      { id: 7, name: 'Cafetera Espresso Automática', brand: 'CafeMaster', category: 'home', emoji: '☕', price: 549000, original: null, stock: 22, maxStock: 40, badge: null, rating: 4.9, reviews: 156 },
      { id: 8, name: 'Audífonos Bluetooth ANC Pro', brand: 'SoundMax', category: 'tech', emoji: '🎧', price: 399000, original: 499000, stock: 48, maxStock: 80, badge: 'sale', rating: 4.6, reviews: 189 },
      { id: 9, name: 'Camiseta Deportiva DryFit', brand: 'ActiveWear', category: 'sports', emoji: '🏃', price: 59000, original: null, stock: 210, maxStock: 300, badge: null, rating: 4.2, reviews: 73 },
      { id: 10, name: 'Lámpara de Escritorio LED', brand: 'LumiHome', category: 'home', emoji: '💡', price: 89000, original: 110000, stock: 65, maxStock: 100, badge: 'sale', rating: 4.5, reviews: 44 },
      { id: 11, name: 'Reloj Smart Watch Series 5', brand: 'Chrono', category: 'tech', emoji: '⌚', price: 799000, original: null, stock: 19, maxStock: 50, badge: 'new', rating: 4.7, reviews: 331 },
      { id: 12, name: 'Pantalón Jogger Premium', brand: 'Eleganza', category: 'clothes', emoji: '👖', price: 98000, original: null, stock: 93, maxStock: 150, badge: null, rating: 4.1, reviews: 58 },
    ];

    // ======================================================
    // STATE
    // ======================================================
    let state = {
      isLoggedIn: false,
      user: null,
      cart: [],
      pendingProduct: null,
      currentCategory: 'all',
      searchQuery: '',
      sortBy: 'relevance',
    };

    // ======================================================
    // RENDER PRODUCTS
    // ======================================================
    function getFilteredProducts() {
      let list = [...PRODUCTS];
      if (state.currentCategory !== 'all')
        list = list.filter(p => p.category === state.currentCategory);
      if (state.searchQuery)
        list = list.filter(p =>
          p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (state.sortBy === 'popular') list.sort((a, b) => b.reviews - a.reviews);
      return list;
    }

    function formatPrice(p) {
      return '$' + p.toLocaleString('es-CO');
    }

    function stockClass(p) {
      const r = p.stock / p.maxStock;
      if (r === 0) return 'out';
      if (r < 0.2) return 'low';
      if (r < 0.5) return 'medium';
      return 'high';
    }

    function badgeHTML(badge) {
      if (!badge) return '';
      const map = {
        sale: ['badge-sale', '🏷️ Oferta'],
        new: ['badge-new', '✨ Nuevo'],
        low: ['badge-low', '⚡ Últimas'],
        out: ['badge-out', 'Agotado'],
      };
      const [cls, label] = map[badge];
      return `<span class="product-badge ${cls}">${label}</span>`;
    }

    function starsHTML(r) {
      let s = '';
      for (let i = 1; i <= 5; i++)
        s += i <= Math.floor(r) ? '★' : (i - r < 1 ? '½' : '☆');
      return s.replace('½', '⯨');
    }

    function renderProducts() {
      const grid = document.getElementById('productsGrid');
      const list = getFilteredProducts();
      document.getElementById('resultCount').textContent = list.length;

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <div class="empty-title">Sin resultados</div>
            <div class="empty-desc">Intenta con otros filtros o un término de búsqueda diferente</div>
          </div>`;
        return;
      }

      grid.innerHTML = list.map((p, i) => {
        const sc = stockClass(p);
        const pct = Math.round((p.stock / p.maxStock) * 100);
        const isOut = p.stock === 0;
        const discount = p.original
          ? `<span class="price-discount">-${Math.round((1 - p.price / p.original) * 100)}%</span>`
          : '';
        return `
          <div class="product-card" style="animation-delay:${i * 0.04}s">
            <div class="product-image">
              <span style="user-select:none;pointer-events:none">${p.emoji}</span>
              <div class="product-badges">${badgeHTML(p.badge)}</div>
              <button class="wishlist-btn" onclick="toggleWishlist(this)" title="Guardar">♡</button>
            </div>
            <div class="product-info">
              <span class="product-brand">${p.brand}</span>
              <span class="product-name">${p.name}</span>
              <div class="product-rating">
                <span class="stars">★★★★★</span>
                <span class="rating-count">(${p.reviews})</span>
              </div>
              ${!isOut ? `
              <div class="stock-track">
                <div class="stock-info">
                  <span class="stock-label">Disponible</span>
                  <span class="stock-qty">${p.stock} uds.</span>
                </div>
                <div class="stock-bar">
                  <div class="stock-fill ${sc}" style="width:${pct}%"></div>
                </div>
              </div>` : ''}
            </div>
            <div class="product-footer">
              <div class="price-block">
                ${p.original ? `<span class="price-original">${formatPrice(p.original)}</span>` : ''}
                <span class="price-current" style="${isOut ? 'color:var(--text-3)' : ''}">${formatPrice(p.price)}</span>
                ${discount}
              </div>
              <button
                class="add-btn ${isOut ? 'out-stock' : ''}"
                ${isOut ? 'disabled title="Agotado"' : `onclick="handleAddToCart(${p.id})" title="Añadir al carrito"`}
              >
                ${isOut
            ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>`
            : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
          }
              </button>
            </div>
          </div>`;
      }).join('');
    }

    // ======================================================
    // CART LOGIC
    // ======================================================
    function handleAddToCart(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product || product.stock === 0) return;

      // Si NO está autenticado → pedir login
      if (!state.isLoggedIn) {
        state.pendingProduct = product;
        openAuthModal(product);
        return;
      }

      addToCart(product);
    }

    function addToCart(product) {
      const existing = state.cart.find(i => i.id === product.id);
      if (existing) {
        if (existing.qty < product.stock) {
          existing.qty++;
          showToast('success', '✅', `Cantidad actualizada (${existing.qty})`);
        } else {
          showToast('error', '⚠️', 'No hay más stock disponible');
        }
      } else {
        state.cart.push({ ...product, qty: 1 });
        showToast('success', '🛒', `"${product.name.slice(0, 30)}…" añadido al carrito`);
      }
      renderCart();
    }

    function removeFromCart(productId) {
      state.cart = state.cart.filter(i => i.id !== productId);
      renderCart();
    }

    function changeQty(productId, delta) {
      const item = state.cart.find(i => i.id === productId);
      if (!item) return;
      const product = PRODUCTS.find(p => p.id === productId);
      item.qty = Math.max(1, Math.min(item.qty + delta, product.stock));
      renderCart();
    }

    function renderCart() {
      const container = document.getElementById('cartItems');
      const badge = document.getElementById('cartBadge');
      const total = document.getElementById('cartTotal');

      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);

      if (totalQty > 0) {
        badge.style.display = 'flex';
        badge.textContent = totalQty;
      } else {
        badge.style.display = 'none';
      }

      total.textContent = formatPrice(totalPrice);

      if (!state.cart.length) {
        container.innerHTML = `
          <div class="empty-state" id="emptyCart">
            <div class="empty-icon">🛒</div>
            <div class="empty-title">Tu carrito está vacío</div>
            <div class="empty-desc">Agrega productos para verlos aquí</div>
          </div>`;
        return;
      }

      container.innerHTML = state.cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${formatPrice(item.price)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Eliminar">✕</button>
        </div>`).join('');
    }

    function toggleCart() {
      const drawer = document.getElementById('cartDrawer');
      const overlay = document.getElementById('cartOverlay');
      const isOpen = drawer.classList.contains('open');
      drawer.classList.toggle('open');
      overlay.classList.toggle('show');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    }

    function handleCheckout() {
      if (!state.isLoggedIn) {
        toggleCart();
        openAuthModal(null, 'Debes iniciar sesión para completar tu compra');
        return;
      }
      showToast('success', '🎉', '¡Procesando tu pedido!');
    }

    // ======================================================
    // AUTH MODAL
    // ======================================================
    function openAuthModal(product = null, notice = null) {
      const overlay = document.getElementById('authOverlay');
      const preview = document.getElementById('authProductPreview');
      const noticeEl = document.getElementById('authNoticeText');

      if (product) {
        document.getElementById('authProductEmoji').textContent = product.emoji;
        document.getElementById('authProductName').textContent = product.name;
        document.getElementById('authProductPrice').textContent = formatPrice(product.price);
        preview.style.display = 'flex';
      } else {
        preview.style.display = 'none';
      }

      noticeEl.textContent = notice || 'Debes iniciar sesión para añadir productos al carrito';

      overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeAuthModal() {
      document.getElementById('authOverlay').classList.remove('show');
      document.body.style.overflow = '';
    }

    function handleOverlayClick(e) {
      if (e.target === e.currentTarget) closeAuthModal();
    }

    function switchTab(tab) {
      const isLogin = tab === 'login';
      document.getElementById('loginForm').style.display = isLogin ? 'flex' : 'none';
      document.getElementById('registerForm').style.display = isLogin ? 'none' : 'flex';
      document.getElementById('tabLogin').classList.toggle('active', isLogin);
      document.getElementById('tabRegister').classList.toggle('active', !isLogin);
      document.getElementById('authFooterNote').innerHTML = isLogin
        ? `¿No tienes cuenta? <a onclick="switchTab('register')">Regístrate gratis</a>`
        : `¿Ya tienes cuenta? <a onclick="switchTab('login')">Iniciar sesión</a>`;
    }

    function handleLogin() {
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPass').value;

      if (!email || !pass) {
        showToast('error', '⚠️', 'Por favor completa todos los campos');
        return;
      }

      // Simulación de login exitoso
      state.isLoggedIn = true;
      state.user = { name: 'Usuario', email, initials: email.slice(0, 2).toUpperCase() };
      closeAuthModal();
      updateAuthUI();
      showToast('success', '👋', `¡Bienvenido de vuelta, ${email}!`);

      // Si había un producto pendiente, lo añade al carrito
      if (state.pendingProduct) {
        setTimeout(() => {
          addToCart(state.pendingProduct);
          state.pendingProduct = null;
        }, 400);
      }
    }

    function handleRegister() {
      state.isLoggedIn = true;
      state.user = { name: 'Nuevo usuario', email: 'nuevo@usuario.com', initials: 'NU' };
      closeAuthModal();
      updateAuthUI();
      showToast('success', '🎉', '¡Cuenta creada con éxito! Bienvenido a OmniStock');
      if (state.pendingProduct) {
        setTimeout(() => {
          addToCart(state.pendingProduct);
          state.pendingProduct = null;
        }, 400);
      }
    }

    function updateAuthUI() {
      const area = document.getElementById('authArea');
      if (state.isLoggedIn && state.user) {
        area.innerHTML = `
          <div class="user-chip" onclick="handleLogout()">
            <div class="user-avatar">${state.user.initials}</div>
            <span>${state.user.email.split('@')[0]}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>`;
      } else {
        area.innerHTML = `
          <button class="auth-btn" onclick="openAuthModal()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Iniciar sesión
          </button>`;
      }
    }

    function handleLogout() {
      state.isLoggedIn = false;
      state.user = null;
      state.cart = [];
      updateAuthUI();
      renderCart();
      showToast('info', '👋', 'Sesión cerrada correctamente');
    }

    function togglePass(id, btn) {
      const input = document.getElementById(id);
      input.type = input.type === 'password' ? 'text' : 'password';
      btn.textContent = input.type === 'password' ? '👁' : '🙈';
    }

    // ======================================================
    // FILTERS & SEARCH
    // ======================================================
    function filterCategory(cat, el) {
      state.currentCategory = cat;

      // Update cat strip
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      document.querySelectorAll('.nav-pill').forEach(c => c.classList.remove('active'));

      if (el) {
        el.classList.add('active');
        // Sync both nav and strip
        const idx = ['all', 'clothes', 'tech', 'home', 'sports', 'beauty', 'toys'].indexOf(cat);
        const strip = document.querySelectorAll('.cat-chip');
        if (strip[idx]) strip[idx].classList.add('active');
        const navItems = document.querySelectorAll('.nav-pill');
        const navMap = { all: 0, clothes: 1, tech: 2, home: 3, sports: 4 };
        if (navMap[cat] !== undefined && navItems[navMap[cat]]) navItems[navMap[cat]].classList.add('active');
      }

      renderProducts();
    }

    function handleSearch(q) {
      state.searchQuery = q;
      renderProducts();
    }

    function handleSort(val) {
      state.sortBy = val;
      renderProducts();
    }

    // ======================================================
    // WISHLIST (visual only)
    // ======================================================
    function toggleWishlist(btn) {
      btn.classList.toggle('active');
      btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
      showToast(
        btn.classList.contains('active') ? 'success' : 'info',
        btn.classList.contains('active') ? '❤️' : '💔',
        btn.classList.contains('active') ? 'Añadido a favoritos' : 'Eliminado de favoritos'
      );
    }

    // ======================================================
    // FILTER COLLAPSE
    // ======================================================
    function toggleFilter(head) {
      const card = head.closest('.filter-card');
      const body = card.querySelector('.filter-body');
      const isOpen = card.classList.contains('open');
      card.classList.toggle('open');
      if (body) body.style.display = isOpen ? 'none' : 'flex';
    }

    // Init open state for filters
    document.querySelectorAll('.filter-card.open .filter-body').forEach(b => b.style.display = 'flex');

    // ======================================================
    // TOAST
    // ======================================================
    function showToast(type, icon, message) {
      const stack = document.getElementById('toastStack');
      const id = 'toast_' + Date.now();
      const el = document.createElement('div');
      el.className = `toast ${type}`;
      el.id = id;
      el.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-text">${message}</span>
        <button class="toast-close" onclick="document.getElementById('${id}').remove()">✕</button>`;
      stack.appendChild(el);
      setTimeout(() => {
        el.style.transition = 'opacity .3s, transform .3s';
        el.style.opacity = '0';
        el.style.transform = 'translateX(20px)';
        setTimeout(() => el.remove(), 320);
      }, 3500);
    }

    // ======================================================
    // INIT
    // ======================================================
    renderProducts();
    renderCart();
