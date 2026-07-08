import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, refreshToken, setAccessToken } from '../lib/api'

type Session = { user: { id: string; email: string }; tenant: { id: string; name: string; role: string; review_policy: string } }
type AuthValue = { session: Session | null; loading: boolean; login: (email:string,password:string)=>Promise<void>; signup:(email:string,password:string,organization_name:string,access_code:string)=>Promise<void>; logout:()=>Promise<void> }
const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { refreshToken().then(async token => { if (token) setSession(await api<Session>('/auth/me')); }).finally(() => setLoading(false)) }, [])
  const authenticate = async (path: string, payload: object) => {
    const data = await api<any>(path, { method: 'POST', body: JSON.stringify(payload) })
    setAccessToken(data.access_token); setSession({ user: data.user, tenant: data.tenant })
  }
  const value = useMemo<AuthValue>(() => ({
    session, loading,
    login: (email,password) => authenticate('/auth/login', { email, password }),
    signup: (email,password,organization_name,access_code) => authenticate('/auth/register', { email, password, organization_name, access_code }),
    logout: async () => { await api('/auth/logout', { method: 'POST' }); setAccessToken(null); setSession(null) }
  }), [session, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth() { const v = useContext(AuthContext); if (!v) throw new Error('AuthProvider missing'); return v }
