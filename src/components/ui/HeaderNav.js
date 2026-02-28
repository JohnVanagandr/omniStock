export function renderHeaderNav() {
  const nav = document.createElement('nav');
  nav.className = 'header-nav';
  nav.innerHTML = `
    <a class="nav-pill active" href="#" onclick="filterCategory('all', this)">Todo</a>
    <a class="nav-pill" href="#" onclick="filterCategory('clothes', this)">Ropa</a>
    <a class="nav-pill" href="#" onclick="filterCategory('tech', this)">Tecnología</a>
    <a class="nav-pill" href="#" onclick="filterCategory('home', this)">Hogar</a>
    <a class="nav-pill" href="#" onclick="filterCategory('sports', this)">Deportes</a>
  `;
  return nav;
}
