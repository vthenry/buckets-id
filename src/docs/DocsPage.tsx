import { MDXProvider } from '@mdx-js/react'
import { Braces } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { docsPageBySlug } from './registry'
import { DocsShell } from './components/DocsShell'
import { mdxComponents } from './components/DocsPrimitives'

export function DocsPage() {
  const location = useLocation()
  const slug = location.pathname.replace(/\/$/, '') || '/docs/v1'
  const page = docsPageBySlug.get(slug)
  useEffect(() => {
    const title = page ? `${page.title} — buckets.id docs` : 'Documentation page not found — buckets.id'
    const description = page?.description || 'The requested buckets.id documentation page does not exist.'
    document.title = title
    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.content = description
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${window.location.origin}${slug}`
  }, [page, slug])
  if (!page) return <div className="dot-grid flex min-h-screen items-center justify-center px-5"><div className="w-full max-w-xl border border-black bg-white p-8"><div className="flex items-center gap-2 text-xl font-bold"><Braces/>buckets.id</div><div className="mt-12 text-[8px] font-bold uppercase tracking-[.2em] text-danger">Documentation 404</div><h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[-.04em]">Page not found</h1><p className="mt-5 text-[11px] leading-6 text-gray-500">The documentation route does not exist in V1 or has moved.</p><Link to="/docs/v1" className="mt-8 inline-flex bg-black px-5 py-3 text-[9px] font-bold uppercase tracking-wider text-white">Return to documentation</Link></div></div>
  const Content = page.Component
  return <DocsShell page={page}><MDXProvider components={mdxComponents}><Content/></MDXProvider></DocsShell>
}
