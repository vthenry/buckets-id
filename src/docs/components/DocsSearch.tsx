import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { docsPages } from '../registry'

export function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(true) }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
  useEffect(() => { if (open) window.setTimeout(() => input.current?.focus(), 0) }, [open])
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return docsPages.slice(0, 8)
    return docsPages.map(page => {
      const title = page.title.toLowerCase()
      const headings = page.headings.map(h => h.text.toLowerCase()).join(' ')
      const keywords = (page.keywords || []).join(' ').toLowerCase()
      const body = page.searchableText.toLowerCase()
      const score = title === needle ? 100 : title.includes(needle) ? 70 : headings.includes(needle) ? 50 : keywords.includes(needle) ? 35 : body.includes(needle) ? 10 : 0
      return { page, score }
    }).filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 10).map(item => item.page)
  }, [query])
  const go = (slug: string) => { setOpen(false); setQuery(''); navigate(slug) }
  return <>
    <button onClick={() => setOpen(true)} className="flex min-h-10 w-full items-center justify-between border border-industrial bg-white px-3 text-[9px] font-bold uppercase tracking-wider text-gray-500 hover:border-black"><span className="flex items-center gap-2"><Search size={14}/>Search docs</span><kbd className="border border-industrial px-1.5 py-1 text-[8px]">⌘K</kbd></button>
    {open && <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/45 px-4 pt-[10vh]" role="dialog" aria-modal="true"><button className="absolute inset-0" aria-label="Close search" onClick={() => setOpen(false)}/><div className="relative w-full max-w-2xl border border-black bg-white shadow-2xl"><div className="flex items-center border-b border-industrial"><Search size={18} className="ml-4"/><input ref={input} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search titles, headings, keywords and content" className="min-h-14 flex-1 px-4 text-xs outline-none"/><button onClick={() => setOpen(false)} className="min-h-11 px-4"><X size={18}/></button></div><div className="max-h-[60vh] overflow-y-auto p-2">{results.length ? results.map(page => <button key={page.slug} onClick={() => go(page.slug)} className="block w-full border-b border-industrial px-4 py-4 text-left hover:bg-surface"><div className="text-[10px] font-extrabold uppercase">{page.title}</div><div className="mt-1 text-[9px] leading-5 text-gray-500">{page.description}</div><div className="mt-2 text-[8px] font-bold uppercase tracking-wider text-gray-400">{page.section}</div></button>) : <div className="p-10 text-center text-[10px] uppercase text-gray-500">No matching documentation</div>}</div></div></div>}
  </>
}
