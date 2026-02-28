export function renderHeaderSearch() {
  const div = document.createElement('div');
  div.className = 'search-wrap';
  div.innerHTML = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
    <input class="search-input" type="text" placeholder="Buscar productos…" id="searchInput" oninput="handleSearch(this.value)" />
  `;
  return div;
}
