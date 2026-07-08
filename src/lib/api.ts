const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1'
let accessToken: string | null = null
let refreshing: Promise<string | null> | null = null

export function setAccessToken(token: string | null) { accessToken = token }
export function getAccessToken() { return accessToken }

async function refreshToken(): Promise<string | null> {
  if (refreshing) return refreshing
  refreshing = fetch(`${API_BASE}/auth/refresh`, { method: 'POST', credentials: 'include' })
    .then(async r => { if (!r.ok) return null; const data = await r.json(); setAccessToken(data.access_token); return data.access_token })
    .finally(() => { refreshing = null })
  return refreshing
}

export async function api<T = unknown>(path: string, options: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(options.headers)
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`)
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers, credentials: 'include' })
  if (response.status === 401 && retry && !path.startsWith('/auth/')) {
    const token = await refreshToken()
    if (token) return api<T>(path, options, false)
  }
  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`
    try { const body = await response.json(); message = body?.error?.message || body?.detail || message } catch { /* noop */ }
    throw new Error(message)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export { refreshToken }
