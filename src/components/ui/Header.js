import { renderHeaderPromoBar } from './HeaderPromoBar.js';
import { renderHeaderLogo } from './HeaderLogo.js';
import { renderHeaderNav } from './HeaderNav.js';
import { renderHeaderSearch } from './HeaderSearch.js';
import { renderHeaderActions } from './HeaderActions.js';

export function mountHeader() {
  // Promo bar
  document.body.prepend(renderHeaderPromoBar());

  // Header principal
  const header = document.createElement('header');
  header.className = 'header';
  const inner = document.createElement('div');
  inner.className = 'header-inner';
  inner.appendChild(renderHeaderLogo());
  inner.appendChild(renderHeaderNav());
  inner.appendChild(renderHeaderSearch());
  inner.appendChild(renderHeaderActions());
  header.appendChild(inner);
  document.body.prepend(header);
}
