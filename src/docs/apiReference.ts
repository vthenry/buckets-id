import { API_REFERENCE_URL } from '../lib/links'

const tagRules: Array<[RegExp, string]> = [
  [/^\/health$|^\/api\/v1\/(dashboard|usage)$/, 'System'],
  [/^\/api\/v1\/auth/, 'Authentication'],
  [/^\/api\/v1\/tenant/, 'Organisation'],
  [/^\/api\/v1\/team/, 'Team'],
  [/^\/api\/v1\/api-clients/, 'API Clients'],
  [/^\/api\/v1\/storage-connection/, 'Storage Connection'],
  [/^\/api\/v1\/source-systems/, 'Source Systems'],
  [/^\/api\/v1\/mappings/, 'Mappings'],
  [/^\/api\/v1\/buckets/, 'Buckets'],
  [/^\/api\/v1\/categories/, 'Categories'],
  [/^\/api\/v1\/output-presets/, 'Output Formats'],
  [/^\/api\/v1\/photos/, 'Photos'],
  [/^\/api\/v1\/revisions\/.*\/publish$|^\/api\/v1\/photos\/.*\/unpublish$/, 'Publishing'],
  [/^\/api\/v1\/revisions/, 'Revisions'],
  [/^\/api\/v1\/edit-jobs/, 'AI Editing'],
  [/^\/api\/v1\/reviews/, 'Reviews'],
  [/^\/api\/v1\/sync-jobs/, 'Synchronization'],
  [/^\/api\/v1\/access-tokens/, 'Access Tokens'],
  [/^\/api\/v1\/watermark/, 'Watermarks'],
  [/^\/api\/v1\/media-domain/, 'Media Domains'],
  [/^\/api\/v1\/client/, 'Integration API'],
  [/^\/api\/v1\/media/, 'Media Delivery'],
]

export function apiTagForPath(path: string) {
  return tagRules.find(([pattern]) => pattern.test(path))?.[1] || 'System'
}

export function apiReferenceHref(method: string, path: string, tag = apiTagForPath(path)) {
  const tagSlug = tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `${API_REFERENCE_URL}#tag/${tagSlug}/${method.toLowerCase()}${path}`
}

export function parseOperationReference(value: string) {
  const match = value.trim().match(/^(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\s+(\/\S+)$/i)
  if (!match) return null
  return { method: match[1].toUpperCase(), path: match[2] }
}
