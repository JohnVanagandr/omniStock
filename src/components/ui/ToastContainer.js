// simple toast container mount function
export function mountToastContainer() {
  if (document.getElementById('toast-container')) return;
  const div = document.createElement('div');
  div.id = 'toast-container';
  div.style.position = 'fixed';
  div.style.bottom = '1rem';
  div.style.right = '1rem';
  div.style.zIndex = 9999;
  document.body.appendChild(div);
}
