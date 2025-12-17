// apps/web/lib/api.js

//prefix cho các endpoint API
const API_BASE_REL = (process.env.NEXT_PUBLIC_API_URL || '/api').replace(
  /\/$/,
  ''
);


const API_BASE_ABS = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://localhost:4000'
).replace(/\/$/, '');



const SESSION_COOKIE_NAME =
  process.env.NEXT_PUBLIC_SESSION_COOKIE_NAME ||
  process.env.COOKIE_NAME ||
  'session';

function safeIdemKey() {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
  } catch {}
  return `idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function buildUrl(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const isServer = typeof window === 'undefined';

  if (isServer) {
    if (/^https?:\/\//i.test(API_BASE_REL)) return `${API_BASE_REL}${cleanPath}`;
    return `${API_BASE_ABS}${cleanPath.replace(/^\/api/, '')}`;
  }

  if (/^https?:\/\//i.test(API_BASE_REL)) return `${API_BASE_REL}${cleanPath}`;
  return `${API_BASE_REL}${cleanPath}`;
}

/**
 * Gọi API backend và parse JSON.
 * @param {string} path
 * @param {object} [sessionOrInit] - session NextAuth hoặc init cho fetch
 */
export async function getJSON(path, sessionOrInit) {
  let init;

  // Nếu truyền session NextAuth vào thì lấy token ra gắn vào header
  if (
    sessionOrInit &&
    typeof sessionOrInit === 'object' &&
    'user' in sessionOrInit
  ) {
    const s = sessionOrInit;
    const token =
      s.accessToken ||
      s.backendSessionToken ||
      s.sessionToken ||
      (s.token && s.token.accessToken) ||
      '';
    init = { headers: { Authorization: token ? `Bearer ${token}` : '' } };
  } else {
    init = sessionOrInit || undefined;
  }

  const headers = new Headers({
    'Content-Type': 'application/json',
    ...(init && init.headers ? init.headers : {}),
  });

  const requestInit = { ...init, headers, cache: 'no-store' };

  // Server-side: cố gắng đọc cookie session và forward xuống API
  if (typeof window === 'undefined') {
    try {
      const { cookies } = await import('next/headers');
      const store = cookies();
      const c = store.get(SESSION_COOKIE_NAME);
      if (c && c.value) {
        headers.set('cookie', `${c.name}=${c.value}`);
        requestInit.credentials = 'include';
      }
    } catch {
      // ignore
    }
  }

  const url = buildUrl(path);
  console.log('API Request:', url);
  const res = await fetch(url, requestInit);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} - ${url}\n${text}`);
  }
  return res.json();
}

/**
 * Gọi trực tiếp backend tuyệt đối để tạo Checkout Session.
 * (Tránh phụ thuộc vào rewrites trong dev.)
 * @param {{sku: string, qty: number}[]} items
 * @param {string} [idem]
 */
export async function createCheckoutSession(items, idem) {
  const res = await fetch(`${API_BASE_ABS}/checkout/session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'Idempotency-Key': idem || safeIdemKey(),
    },
    body: JSON.stringify({ items }),
    credentials: 'include',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} - ${text}`);
  }

  // BE trả JSON chuẩn { id, url, orderId }
  return res.json();
}
