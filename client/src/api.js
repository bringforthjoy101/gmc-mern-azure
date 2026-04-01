// ─────────────────────────────────────────────────────────────────────────────
// client/src/api.js
//
// Thin wrapper around the fetch API for all backend calls.
//
// In development (npm start), Create React App proxies /api/* requests to the
// Express server (configured via the "proxy" field in client/package.json).
//
// In production (Azure), both the React build and Express run on the same
// origin, so no proxy is needed — relative /api/* URLs resolve correctly.
// ─────────────────────────────────────────────────────────────────────────────

const BASE = '/api/users';

// Helper — parse JSON and throw on non-ok HTTP status
async function request(url, options = {}) {
  const res  = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Request failed');
  return json;
}

// ── CRUD helpers ──────────────────────────────────────────────────────────────

export const getUsers   = ()       => request(BASE);
export const createUser = (body)   => request(BASE, { method: 'POST', body: JSON.stringify(body) });
export const updateUser = (id, body) => request(`${BASE}/${id}`, { method: 'PUT',  body: JSON.stringify(body) });
export const deleteUser = (id)     => request(`${BASE}/${id}`, { method: 'DELETE' });
