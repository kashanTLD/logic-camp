export type Tokens = {
  accessToken: string | null;
  refreshToken: string | null;
};

export type ApiClientOptions = {
  baseURL?: string;
  authBasePath?: string;
};

const DEFAULT_BASE_URL = (typeof window !== 'undefined' && (window as any).__API_BASE_URL__) ||
  (import.meta as any)?.env?.VITE_API_URL ||
  'http://localhost:3000/api';

const DEFAULT_AUTH_BASE = '/admin/auth';

let inMemoryTokens: Tokens = {
  accessToken: null,
  refreshToken: null,
};

const storage = {
  getTokens(): Tokens {
    try {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');
      return { accessToken, refreshToken };
    } catch {
      return { accessToken: null, refreshToken: null };
    }
  },
  setTokens(tokens: Tokens) {
    inMemoryTokens = tokens;
    try {
      if (tokens.accessToken) localStorage.setItem('accessToken', tokens.accessToken);
      else localStorage.removeItem('accessToken');
      if (tokens.refreshToken) localStorage.setItem('refreshToken', tokens.refreshToken);
      else localStorage.removeItem('refreshToken');
    } catch {}
  },
};

function readTokens(): Tokens {
  if (!inMemoryTokens.accessToken && !inMemoryTokens.refreshToken) {
    inMemoryTokens = storage.getTokens();
  }
  return inMemoryTokens;
}

let refreshPromise: Promise<string | null> | null = null;

export class ApiClient {
  private baseURL: string;
  private authBasePath: string;

  constructor(options: ApiClientOptions = {}) {
    this.baseURL = (options.baseURL || DEFAULT_BASE_URL).replace(/\/$/, '');
    this.authBasePath = options.authBasePath || DEFAULT_AUTH_BASE;
  }

  setTokens(tokens: Tokens) {
    storage.setTokens(tokens);
  }

  getTokens(): Tokens {
    return readTokens();
  }

  clearTokens() {
    this.setTokens({ accessToken: null, refreshToken: null });
  }

  async login(email: string, password: string) {
    const url = `${this.baseURL}${this.authBasePath}/login`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);

    const payload: any = data?.data ?? data;
    const accessToken: string | undefined = payload?.accessToken;
    const refreshToken: string | undefined = payload?.refreshToken;
    if (accessToken) this.setTokens({ accessToken, refreshToken: refreshToken || null });
    return payload;
  }

  async refresh(): Promise<string | null> {
    const { refreshToken } = this.getTokens();
    if (!refreshToken) return null;

    if (!refreshPromise) {
      const url = `${this.baseURL}${this.authBasePath}/refresh`;
      refreshPromise = fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      })
        .then(async (res) => {
          const data = await this.parseJson(res);
          if (!res.ok) throw this.buildError(res, data);
          const payload: any = data?.data ?? data;
          const newAccess = payload?.accessToken || null;
          const newRefresh = payload?.refreshToken || null;
          if (newAccess) this.setTokens({ accessToken: newAccess, refreshToken: newRefresh });
          return newAccess;
        })
        .catch(() => {
          this.clearTokens();
          return null;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    return refreshPromise;
  }

  async fetch(input: string, init: RequestInit = {}, opts?: { skipAuth?: boolean }) {
    const url = input.startsWith('http') ? input : `${this.baseURL}${input}`;

    const headers = new Headers(init.headers || {});
    if (!opts?.skipAuth) {
      const { accessToken } = this.getTokens();
      if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
    }
    headers.set('Accept', 'application/json');

    const doFetch = async (): Promise<Response> => {
      return fetch(url, { ...init, headers });
    };

    let res = await doFetch();

    if (res.status === 401 && !opts?.skipAuth) {
      const newAccess = await this.refresh();
      if (newAccess) {
        headers.set('Authorization', `Bearer ${newAccess}`);
        res = await doFetch();
      }
    }

    return res;
  }

  async get<T = any>(path: string, init: RequestInit = {}) {
    const res = await this.fetch(path, { ...init, method: 'GET' });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);
    return data as T;
  }

  async post<T = any>(path: string, body?: any, init: RequestInit = {}) {
    const res = await this.fetch(path, {
      ...init,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);
    return data as T;
  }

  async put<T = any>(path: string, body?: any, init: RequestInit = {}) {
    const res = await this.fetch(path, {
      ...init,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);
    return data as T;
  }

  async patch<T = any>(path: string, body?: any, init: RequestInit = {}) {
    const res = await this.fetch(path, {
      ...init,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);
    return data as T;
  }

  async delete<T = any>(path: string, init: RequestInit = {}) {
    const res = await this.fetch(path, {
      ...init,
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
    });
    const data = await this.parseJson(res);
    if (!res.ok) throw this.buildError(res, data);
    return data as T;
  }

  async parseJson(res: Response) {
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      try { return await res.json(); } catch { return null; }
    }
    return null;
  }

  buildError(res: Response, data: any) {
    const msg = data?.message || `Request failed with status ${res.status}`;
    const err = new Error(msg) as any;
    err.status = res.status;
    err.data = data;
    return err;
  }
}

export const api = new ApiClient();
