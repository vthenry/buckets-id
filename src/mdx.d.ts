declare module '*.mdx' {
  import type { ComponentType } from 'react'
  export const frontmatter: {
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
  const MDXComponent: ComponentType
  export default MDXComponent
}
