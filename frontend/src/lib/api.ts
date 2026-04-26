/**
 * API client for Vitality Hub backend (replaces Supabase)
 */

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function getToken(): string | null {
  return localStorage.getItem("vitality_token");
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function handleResponse<T>(res: Response): Promise<{ data: T | null; error: { message: string } | null }> {
  const text = await res.text();
  let json: any;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = {};
  }
  if (!res.ok) {
    return { data: null, error: { message: json.error || res.statusText || "Request failed" } };
  }
  return { data: json as T, error: null };
}

export const api = {
  async get<T>(path: string): Promise<{ data: T | null; error: { message: string } | null }> {
    const res = await fetch(`${API_BASE}${path}`, { headers: getHeaders() });
    return handleResponse<T>(res);
  },

  async post<T>(path: string, body?: unknown): Promise<{ data: T | null; error: { message: string } | null }> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(res);
  },

  async put<T>(path: string, body?: unknown): Promise<{ data: T | null; error: { message: string } | null }> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: "PUT",
      headers: getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(res);
  },

  async patch<T>(path: string, body?: unknown): Promise<{ data: T | null; error: { message: string } | null }> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: "PATCH",
      headers: getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(res);
  },

  async delete<T>(path: string): Promise<{ data: T | null; error: { message: string } | null }> {
    const res = await fetch(`${API_BASE}${path}`, { method: "DELETE", headers: getHeaders() });
    return handleResponse<T>(res);
  },
};

// Auth API (mimics Supabase auth responses)
export const authApi = {
  async signIn(email: string, password: string) {
    const { data, error } = await api.post<{ access_token: string; refresh_token: string; user: { id: string; email: string; user_metadata: { full_name?: string } } }>("/auth/signin", { email, password });
    if (error) return { data: null, error };
    if (data) {
      localStorage.setItem("vitality_token", data.access_token);
      return { data: { user: data.user, session: { user: data.user } }, error: null };
    }
    return { data: null, error: { message: "Unknown error" } };
  },

  async signUp(email: string, password: string, fullName?: string) {
    const { data, error } = await api.post<{ access_token: string; refresh_token: string; user: { id: string; email: string; user_metadata: { full_name?: string } } }>("/auth/signup", { email, password, full_name: fullName });
    if (error) return { data: null, error };
    if (data) {
      localStorage.setItem("vitality_token", data.access_token);
      return { data: { user: data.user, session: { user: data.user } }, error: null };
    }
    return { data: null, error: { message: "Unknown error" } };
  },

  signOut() {
    localStorage.removeItem("vitality_token");
  },

  async getSession() {
    const token = getToken();
    if (!token) return { data: { session: null }, error: null };
    const { data, error } = await api.get<{ user: { id: string; email: string; user_metadata?: { full_name?: string } } }>("/auth/session");
    if (error || !data?.user) return { data: { session: null }, error };
    return { data: { session: { user: data.user } }, error: null };
  },
};
