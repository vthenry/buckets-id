import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Activity, Boxes, Braces, ChevronDown, Database, FileCheck2, Gauge, Menu, Settings, Sparkles, X } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { API_REFERENCE_URL } from '../lib/links'

const primary = [
  ['/app','Overview',Gauge], ['/app/buckets','Micro Buckets',Boxes], ['/app/storage','Storage Connection',Database], ['/app/ai-revisions','AI Revisions',Sparkles], ['/app/reviews','Reviews',FileCheck2], ['/app/usage','Usage',Activity]
] as const
const settings = [
  ['/app/settings/mappings','ID Mappings'], ['/app/settings/categories','Photo Categories'], ['/app/settings/output-formats','Output Formats'], ['/app/settings/access-tokens','Access Tokens'], ['/app/settings/watermark','Watermark'], ['/app/settings/media-domain','Media Domain'], ['/app/settings/api-clients','API Clients'], ['/app/settings/team','Team'], ['/app/settings/organization','Organisation']
] as const

function Logo() { return <Link to="/" className="flex items-center gap-2 text-xl font-bold lowercase tracking-tighter"><Braces size={23} strokeWidth={2.25}/>buckets.id</Link> }
function SideContent({ close }: { close?:()=>void }) {
  const { session } = useAuth(); const [open, setOpen] = useState(true)
  const linkClass = ({isActive}:{isActive:boolean}) => `flex items-center gap-3 px-5 py-3 text-[10px] font-bold uppercase tracking-[.12em] transition ${isActive?'bg-black text-white':'text-gray-600 hover:bg-gray-100 hover:text-black'}`
  return <>
    <div className="border-b border-industrial p-6"><Logo/><div className="mt-3 text-[8px] font-bold uppercase tracking-[.2em] text-gray-500">IMG_ID_INFRA</div></div>
    <nav className="flex-1 overflow-y-auto py-4">
      {primary.map(([to,label,Icon])=><NavLink end={to==='/app'} key={to} to={to} onClick={close} className={linkClass}><Icon size={17}/>{label}</NavLink>)}
      <button onClick={()=>setOpen(!open)} className="mt-5 flex w-full items-center justify-between border-y border-industrial px-5 py-3 text-[9px] font-bold uppercase tracking-[.16em] text-gray-500"><span className="flex items-center gap-3"><Settings size={16}/>Settings</span><ChevronDown size={14} className={open?'rotate-180':''}/></button>
      {open && settings.map(([to,label])=><NavLink key={to} to={to} onClick={close} className={({isActive})=>`block px-12 py-2.5 text-[9px] font-bold uppercase tracking-[.12em] ${isActive?'text-black underline decoration-2 underline-offset-4':'text-gray-500 hover:text-black'}`}>{label}</NavLink>)}
    </nav>
    <div className="border-t border-industrial p-5"><div className="mb-4 flex gap-4 text-[8px] font-bold uppercase tracking-wider"><Link to="/docs/v1">Docs</Link><a href={API_REFERENCE_URL}>API</a></div><div className="flex items-center gap-3"><img src="/tenant-profile.png" alt="" className="h-8 w-8 shrink-0 border border-industrial object-cover"/><div className="min-w-0"><div className="truncate text-[9px] font-bold uppercase tracking-widest">{session?.tenant.name}</div><div className="mt-1 truncate text-[8px] uppercase text-gray-500">{session?.user.email}</div></div></div></div>
  </>
}
export function AppShell({ children }: { children:ReactNode }) {
  const [mobile, setMobile] = useState(false); const { logout } = useAuth(); const navigate = useNavigate(); const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, left: 0 }) }, [location.pathname])
  const crumb = location.pathname.replace('/app','').split('/').filter(Boolean).join(' / ') || 'overview'
  return <div className="min-h-screen bg-surface text-ink">
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-industrial bg-surface lg:flex"><SideContent/></aside>
    {mobile && <div className="fixed inset-0 z-50 lg:hidden"><button className="absolute inset-0 bg-black/30" onClick={()=>setMobile(false)} aria-label="Close navigation"/><aside className="relative flex h-full w-72 flex-col bg-surface"><button onClick={()=>setMobile(false)} className="absolute right-3 top-3 p-2"><X size={20}/></button><SideContent close={()=>setMobile(false)}/></aside></div>}
    <div className="lg:pl-64">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-industrial bg-surface/95 px-4 backdrop-blur md:px-8"><div className="flex items-center gap-4"><button className="lg:hidden" onClick={()=>setMobile(true)}><Menu size={22}/></button><div className="text-[8px] font-bold uppercase tracking-[.18em] text-gray-500">Root / {crumb}</div></div><div className="flex items-center gap-4"><Link to="/docs/v1" className="hidden text-[8px] font-bold uppercase tracking-widest sm:block">Docs</Link><a href={API_REFERENCE_URL} className="hidden text-[8px] font-bold uppercase tracking-widest md:block">API Reference</a><button onClick={async()=>{await logout();navigate('/login')}} className="text-[8px] font-bold uppercase tracking-widest">Sign out</button></div></header>
      <main className="dot-grid min-h-[calc(100vh-4rem)] px-4 py-10 md:px-8 lg:px-10">{children}</main>
      <footer className="grid gap-10 border-t border-industrial bg-white px-8 py-14 md:grid-cols-3 lg:px-16"><div><Logo/><p className="mt-5 max-w-xs text-[9px] uppercase leading-relaxed text-gray-400">Industrial strength image identity infrastructure. Built for scale.</p></div><div><div className="text-[8px] font-bold uppercase tracking-[.2em] text-gray-400">Documentation</div><div className="mt-4 space-y-2 text-[9px] font-bold uppercase"><div><a href={API_REFERENCE_URL}>API_REFERENCE</a></div><div><Link to="/docs/v1/quickstart">SDK_GUIDES</Link></div><div><Link to="/docs/v1/concepts/core-concepts">PROTOCOLS</Link></div></div></div><div><div className="text-[8px] font-bold uppercase tracking-[.2em] text-gray-400">Network</div><div className="mt-4 space-y-2 text-[9px] font-bold uppercase"><div>STATUS_OK</div><div>GITHUB_REPO</div><div><Link to="/docs/v1/security">SECURITY_MD</Link></div></div></div></footer>
    </div>
  </div>
}
