import { debounce } from '../utils/debounce';
import * as productsService from '../services/productsService';
import store from '../store';

export function useProducts() {
  let timer = null;

  async function search(q) {
    if (timer) clearTimeout(timer);
    return new Promise((res, rej) => {
      timer = setTimeout(async () => {
        try {
          const data = await productsService.searchProducts(q);
          store.merge('products', { list: data, query: q });
          res(data);
        } catch (e) {
          rej(e);
        }
      }, 300);
    });
  }

  async function loadAll() {
    const data = await productsService.fetchProducts();
    store.merge('products', { list: data });
    return data;
  }

  return { search, loadAll };
}
