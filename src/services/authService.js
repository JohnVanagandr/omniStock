import { http } from '../api/httpClient';

export async function login(credentials) {
  return http('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
}

export async function refresh() {
  return http('/auth/refresh', { method: 'POST' });
}

export async function me() {
  return http('/auth/me');
}
