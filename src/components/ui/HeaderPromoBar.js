export function renderHeaderPromoBar() {
  const div = document.createElement('div');
  div.className = 'promo-bar';
  div.id = 'promoBar';
  div.innerHTML = `🚀 Envío gratis en compras superiores a $150.000
    <span>•</span>
    Usa el código <strong>OmniStock10</strong> y obtén 10% de descuento
    <button class="promo-close" onclick="document.getElementById('promoBar').remove()">✕</button>`;
  return div;
}
