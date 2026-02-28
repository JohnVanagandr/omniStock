// Minimal mock handler for development. Returns Promises similar to fetch.json()
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const sampleProducts = [
  { id: 1, name: 'Zapatos deportivos', price: 59.99 },
  { id: 2, name: 'Camiseta', price: 19.99 },
  { id: 3, name: 'Pantalones', price: 39.99 },
];

export async function handleMock(url, opts = {}) {
  await delay(200);
  const path = typeof url === 'string' ? url : (url && url.url) || '';
  if (path.includes('/api/products')) {
    return { ok: true, status: 200, json: async () => sampleProducts };
  }
  if (path.includes('/auth/refresh')) {
    return { ok: true, status: 200, json: async () => ({ token: 'mock-token', user: { id: 1, name: 'Dev User', roles: ['user'] } }) };
  }
  if (path.includes('/auth/login')) {
    const body = opts.body ? JSON.parse(opts.body) : {};
    if (body.username === 'admin') {
      return { ok: true, status: 200, json: async () => ({ token: 'admin-token', user: { id: 2, name: 'Admin', roles: ['admin'] } }) };
    }
    return { ok: true, status: 200, json: async () => ({ token: 'user-token', user: { id: 3, name: 'User', roles: ['user'] } }) };
  }
  // default: 404
  return { ok: false, status: 404, json: async () => ({ message: 'Not found (mock)' }) };
}
