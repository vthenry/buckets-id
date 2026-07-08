import generatedIndex from './search/generated-index.json'
import type { DocsModule, DocsPageRecord } from './types'

const modules = import.meta.glob<DocsModule>('./content/v1/**/*.mdx', { eager: true })

export function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .replace(/`|\*|_/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

const componentBySlug = new Map(
  Object.values(modules).map(module => [module.frontmatter.slug.replace(/\/$/, '') || '/docs/v1', module.default]),
)

export const docsPages: DocsPageRecord[] = generatedIndex.map(record => {
  const Component = componentBySlug.get(record.slug)
  if (!Component) throw new Error(`No MDX component found for documentation slug ${record.slug}`)
  return { ...record, Component } as DocsPageRecord
})

export const docsPageBySlug = new Map(docsPages.map(page => [page.slug, page]))
