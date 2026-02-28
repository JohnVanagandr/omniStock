import store from './index.js';
import * as authService from '../services/authService';

export async function loadCurrentUserAction() {
  const { token } = store.getState().auth;
  if (token) {
    try {
      const user = await authService.me();
      store.merge('auth', { user, roles: user.roles || [] });
    } catch (e) {
      console.warn('loadCurrentUserAction failed', e);
      // if fail, invalidate token
+      store.merge('auth', { token: null, user: null, roles: [] });
    }
  }
}
