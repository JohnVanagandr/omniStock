import store from '../store';

class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

const isMock = !!(import.meta.env && import.meta.env.VITE_ENABLE_MOCK_API === 'true');

let refreshing = false;
let queue = [];

async function refreshToken() {
  if (refreshing) return new Promise((res, rej) => queue.push({ res, rej }));
  refreshing = true;
  try {
    const auth = store.getState().auth;
    const resp = await fetch('/auth/refresh', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: auth.token }) });
    if (!resp.ok) throw new ApiError('Refresh failed', resp.status);
    const data = await resp.json();
    store.merge('auth', { token: data.token, user: data.user });
    refreshing = false;
    queue.forEach((p) => p.res(data));
    queue = [];
    return data;
  } catch (err) {
    refreshing = false;
    queue.forEach((p) => p.reject(err));
    queue = [];
    throw err;
  }
}

function timeoutFetch(url, opts = {}, ms = 10000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  return fetch(url, { ...opts, signal: controller.signal }).finally(() => clearTimeout(id));
}

export async function http(url, opts = {}) {
  if (isMock) {
    // delegate to mock handler (import dynamically to avoid bundling in prod)
    const mod = await import('./mock');
    return mod.handleMock(url, opts);
  }

  const token = store.getState().auth.token;
  const headers = { ...(opts.headers || {}), 'content-type': 'application/json' };
  if (token) headers.authorization = `Bearer ${token}`;

  const res = await timeoutFetch(url, { ...opts, headers }, opts.timeout || 10000);
  if (res.status === 401) {
    try {
      await refreshToken();
      const newToken = store.getState().auth.token;
      if (newToken) headers.authorization = `Bearer ${newToken}`;
      const retry = await timeoutFetch(url, { ...opts, headers }, opts.timeout || 10000);
      if (!retry.ok) throw new ApiError('Request failed', retry.status, await retry.text());
      return retry.json();
    } catch (e) {
      window.dispatchEvent(new CustomEvent('auth:expired'));
      throw e;
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError('API error', res.status, body);
  }
  return res.json().catch(() => null);
}

export { ApiError };
