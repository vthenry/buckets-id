import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Loading } from './UI'
export function ProtectedRoute({ children }: { children:React.ReactNode }) { const { session, loading } = useAuth(); if (loading) return <Loading/>; return session ? children : <Navigate to="/login" replace/> }
