export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-inner">
      <div>
        <div class="footer-brand">Omni<span>Stock</span></div>
        <p class="footer-desc">Tu tienda de confianza con stock actualizado en tiempo real. Los mejores productos, al mejor precio.</p>
      </div>
      <div>
        <div class="footer-col-title">Tienda</div>
        <a class="footer-link">Todos los productos</a>
        <a class="footer-link">Novedades</a>
        <a class="footer-link">Ofertas</a>
        <a class="footer-link">Marcas</a>
      </div>
      <div>
        <div class="footer-col-title">Soporte</div>
        <a class="footer-link">Mi cuenta</a>
        <a class="footer-link">Seguir pedido</a>
        <a class="footer-link">Devoluciones</a>
        <a class="footer-link">Contacto</a>
      </div>
      <div>
        <div class="footer-col-title">Empresa</div>
        <a class="footer-link">Nosotros</a>
        <a class="footer-link">Blog</a>
        <a class="footer-link">Términos</a>
        <a class="footer-link">Privacidad</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 OmniStock. Todos los derechos reservados.</span>
      <span>Hecho con ♥ para Colombia y Latinoamérica</span>
    </div>
  `;
  return footer;
}

export function mountFooter() {
  document.body.appendChild(renderFooter());
}
