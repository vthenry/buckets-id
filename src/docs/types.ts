import type { ComponentType } from 'react'

export type DocsFrontmatter = {
  title: string
  description: string
  section: string
  order: number
  slug: string
  api_version: string
  updated_at: string
  related_reference?: string[]
  keywords?: string[]
}

export type DocsHeading = { depth: 2 | 3; text: string; id: string }
export type DocsModule = { default: ComponentType; frontmatter: DocsFrontmatter }
export type DocsPageRecord = DocsFrontmatter & {
  Component: ComponentType
  headings: DocsHeading[]
  searchableText: string
}
export type DocsNavSection = { label: string; items: Array<{ title: string; slug: string }> }
