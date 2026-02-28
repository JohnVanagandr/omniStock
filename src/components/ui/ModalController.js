// simple modal controller container
export function mountModalController() {
  if (document.getElementById('modal-controller')) return;
  const div = document.createElement('div');
  div.id = 'modal-controller';
  div.style.position = 'fixed';
  div.style.top = 0;
  div.style.left = 0;
  div.style.width = '100%';
  div.style.height = '100%';
  div.style.zIndex = 9998;
  document.body.appendChild(div);
}
