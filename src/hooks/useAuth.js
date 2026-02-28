import store from '../store';
import * as authService from '../services/authService';

export function useAuth() {
  async function login(credentials) {
    const data = await authService.login(credentials);
    store.merge('auth', { token: data.token, user: data.user, roles: data.user.roles || [] });
    return data.user;
  }

  function logout() {
    store.merge('auth', { token: null, user: null, roles: [] });
  }

  return {
    login,
    logout,
    state: store.getState().auth,
  };
}
