import { promises as fs } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { parse as parseYaml } from 'yaml'

const root = process.cwd()
const contentRoot = path.join(root, 'src/docs/content/v1')
const outputPath = path.join(root, 'src/docs/search/generated-index.json')
const sitemapPath = path.join(root, 'public/sitemap.xml')
const checkOnly = process.argv.includes('--check')
const required = ['title', 'description', 'section', 'order', 'slug', 'api_version', 'updated_at']

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(entry => {
    const target = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(target) : target.endsWith('.mdx') ? [target] : []
  }))
  return nested.flat()
}

function slugify(value) {
  return value.toLowerCase().replace(/`|\*|_/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-')
}

function parseDocument(file, raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) throw new Error(`${file}: missing YAML frontmatter`)
  const frontmatter = parseYaml(match[1])
  for (const key of required) {
    if (frontmatter[key] === undefined || frontmatter[key] === null || frontmatter[key] === '') throw new Error(`${file}: missing required frontmatter field ${key}`)
  }
  if (!String(frontmatter.slug).startsWith('/docs/v1')) throw new Error(`${file}: slug must start with /docs/v1`)
  if (frontmatter.api_version !== 'v1') throw new Error(`${file}: api_version must be v1`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(frontmatter.updated_at))) throw new Error(`${file}: updated_at must use YYYY-MM-DD`)

  const body = raw.slice(match[0].length)
  const fences = (body.match(/^```/gm) || []).length
  if (fences % 2 !== 0) throw new Error(`${file}: unbalanced fenced code block`)
  const headings = body.split('\n').flatMap(line => {
    const heading = line.match(/^(##|###)\s+(.+)$/)
    if (!heading) return []
    const text = heading[2].replace(/<[^>]+>/g, '').replace(/[`*_]/g, '').trim()
    return [{ depth: heading[1].length, text, id: slugify(text) }]
  })
  const headingIds = new Set()
  for (const heading of headings) {
    if (headingIds.has(heading.id)) throw new Error(`${file}: duplicate heading anchor #${heading.id}`)
    headingIds.add(heading.id)
  }

  const searchableText = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>|{}[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const links = [
    ...body.matchAll(/\]\((\/docs\/v1[^)#\s]*)(#[^)\s]+)?\)/g),
    ...body.matchAll(/(?:href|to)="(\/docs\/v1[^"#]*)(#[^"]+)?"/g),
  ].map(matchItem => ({ path: matchItem[1].replace(/\/$/, '') || '/docs/v1', hash: matchItem[2]?.slice(1) || '' }))

  return {
    file: path.relative(root, file),
    frontmatter,
    record: {
      slug: String(frontmatter.slug).replace(/\/$/, '') || '/docs/v1',
      title: String(frontmatter.title),
      description: String(frontmatter.description),
      section: String(frontmatter.section),
      order: Number(frontmatter.order),
      api_version: String(frontmatter.api_version),
      updated_at: String(frontmatter.updated_at),
      related_reference: Array.isArray(frontmatter.related_reference) ? frontmatter.related_reference.map(String) : [],
      keywords: Array.isArray(frontmatter.keywords) ? frontmatter.keywords.map(String) : [],
      headings,
      searchableText,
    },
    links,
  }
}

const files = await walk(contentRoot)
const documents = await Promise.all(files.map(async file => parseDocument(file, await fs.readFile(file, 'utf8'))))
const slugs = new Map()
for (const document of documents) {
  const slug = document.record.slug
  if (slugs.has(slug)) throw new Error(`${document.file}: duplicate slug ${slug} also used by ${slugs.get(slug)}`)
  slugs.set(slug, document.file)
}
for (const document of documents) {
  for (const link of document.links) {
    if (!slugs.has(link.path)) throw new Error(`${document.file}: broken internal documentation link ${link.path}`)
    if (link.hash) {
      const target = documents.find(item => item.record.slug === link.path)
      if (!target.record.headings.some(heading => heading.id === link.hash)) throw new Error(`${document.file}: broken heading link ${link.path}#${link.hash}`)
    }
  }
}
const index = documents.map(item => item.record).sort((a, b) => a.order - b.order)
const serialized = `${JSON.stringify(index, null, 2)}\n`
const siteUrl = (process.env.DOCS_SITE_URL || 'https://buckets.id').replace(/\/$/, '')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index.map(page => `  <url><loc>${siteUrl}${page.slug}</loc><lastmod>${page.updated_at}</lastmod></url>`).join('\n')}\n</urlset>\n`
if (checkOnly) {
  const existing = await fs.readFile(outputPath, 'utf8').catch(() => '')
  if (existing !== serialized) throw new Error('Generated documentation search index is stale. Run npm run docs:index.')
  const existingSitemap = await fs.readFile(sitemapPath, 'utf8').catch(() => '')
  if (existingSitemap !== sitemap) throw new Error('Generated documentation sitemap is stale. Run npm run docs:index.')
} else {
  await fs.writeFile(outputPath, serialized)
  await fs.mkdir(path.dirname(sitemapPath), { recursive: true })
  await fs.writeFile(sitemapPath, sitemap)
}
console.log(`Validated ${documents.length} MDX pages and ${index.reduce((total, page) => total + page.headings.length, 0)} heading anchors.`)
