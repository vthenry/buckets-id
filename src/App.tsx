import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import { AppShell } from './components/AppShell'
import { ProtectedRoute } from './components/ProtectedRoute'
import { DocsPage } from './docs/DocsPage'
import { AIRevisionsPage } from './pages/AIRevisionsPage'
import { AuthPage } from './pages/AuthPage'
import { BucketDetailPage } from './pages/BucketDetailPage'
import { BucketsPage } from './pages/BucketsPage'
import { LandingPage } from './pages/LandingPage'
import { OverviewPage } from './pages/OverviewPage'
import { PhotoDetailPage } from './pages/PhotoDetailPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { SettingsPage } from './pages/SettingsPage'
import { StoragePage } from './pages/StoragePage'
import { UsagePage } from './pages/UsagePage'

function Dashboard({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute><AppShell>{children}</AppShell></ProtectedRoute>
}

export default function App() {
  return <BrowserRouter><AuthProvider><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/docs" element={<Navigate to="/docs/v1" replace/>}/>
    <Route path="/docs/v1/*" element={<DocsPage/>}/>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/signup" element={<AuthPage mode="signup"/>}/>
    <Route path="/app" element={<Dashboard><OverviewPage/></Dashboard>}/>
    <Route path="/app/buckets" element={<Dashboard><BucketsPage/></Dashboard>}/>
    <Route path="/app/buckets/:id" element={<Dashboard><BucketDetailPage/></Dashboard>}/>
    <Route path="/app/photos/:id" element={<Dashboard><PhotoDetailPage/></Dashboard>}/>
    <Route path="/app/storage" element={<Dashboard><StoragePage/></Dashboard>}/>
    <Route path="/app/ai-revisions" element={<Dashboard><AIRevisionsPage/></Dashboard>}/>
    <Route path="/app/reviews" element={<Dashboard><ReviewsPage/></Dashboard>}/>
    <Route path="/app/usage" element={<Dashboard><UsagePage/></Dashboard>}/>
    <Route path="/app/settings/:section" element={<Dashboard><SettingsPage/></Dashboard>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></AuthProvider></BrowserRouter>
}
