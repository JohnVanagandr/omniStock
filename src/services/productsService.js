import { http } from '../api/httpClient';

export async function fetchProducts() {
  return http('/api/products');
}

export async function searchProducts(q) {
  return http(`/api/products?q=${encodeURIComponent(q)}`);
}
