import { http } from '../api/httpClient';

export async function getCart() {
  return http('/api/cart');
}

export async function addItem(item) {
  return http('/api/cart/add', { method: 'POST', body: JSON.stringify(item) });
}

export async function removeItem(itemId) {
  return http(`/api/cart/remove/${itemId}`, { method: 'DELETE' });
}
