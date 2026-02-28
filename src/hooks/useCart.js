import store from '../store';
import * as cartService from '../services/cartService';

export function useCart() {
  async function add(item) {
    const auth = store.getState().auth;
    if (!auth || !auth.token) throw new Error('auth_required');
    const res = await cartService.addItem(item);
    // optimistic merge
    const current = store.getState().cart.items || [];
    store.merge('cart', { items: [...current, res] });
    return res;
  }

  function get() {
    return store.getState().cart;
  }

  return { add, get };
}
