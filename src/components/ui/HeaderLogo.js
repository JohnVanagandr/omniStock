export function renderHeaderLogo() {
  const a = document.createElement('a');
  a.href = '#';
  a.className = 'logo';
  a.innerHTML = 'Omni<span>Stock</span>';
  return a;
}
