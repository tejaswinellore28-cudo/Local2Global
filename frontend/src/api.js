const API = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://onrender.com' : '/api');

export async function api(path, opts = {}) {
  const token = localStorage.getItem('token');
  const validToken = token && token !== 'undefined' ? token : null;

  const r = await fetch(API + path, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(validToken ? { Authorization: `Bearer ${validToken}` } : {}),
    },
  });

  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(d.error || 'Request failed');
  return d;
}
