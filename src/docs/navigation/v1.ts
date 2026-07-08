import type { DocsNavSection } from '../types'

export const docsNavigation: DocsNavSection[] = [
  { label: 'Getting started', items: [
    { title: 'Introduction', slug: '/docs/v1' },
    { title: 'Quickstart', slug: '/docs/v1/quickstart' },
    { title: 'Core concepts', slug: '/docs/v1/concepts/core-concepts' },
  ]},
  { label: 'Authentication', items: [
    { title: 'User authentication', slug: '/docs/v1/authentication/user-jwt' },
    { title: 'API clients', slug: '/docs/v1/authentication/api-clients' },
  ]},
  { label: 'Storage', items: [
    { title: 'DigitalOcean Spaces', slug: '/docs/v1/storage/digitalocean-spaces' },
  ]},
  { label: 'Identity and mappings', items: [
    { title: 'External identities', slug: '/docs/v1/mappings/external-identities' },
  ]},
  { label: 'Micro buckets', items: [
    { title: 'Creating buckets', slug: '/docs/v1/buckets/creating-buckets' },
  ]},
  { label: 'Synchronization', items: [
    { title: 'Sync one photo', slug: '/docs/v1/sync/exact-object' },
    { title: 'Sync a folder', slug: '/docs/v1/sync/prefix' },
    { title: 'Sync all', slug: '/docs/v1/sync/all' },
  ]},
  { label: 'Revisions and publishing', items: [
    { title: 'Revisions and AI editing', slug: '/docs/v1/revisions' },
    { title: 'Review and publishing', slug: '/docs/v1/review-and-publishing' },
  ]},
  { label: 'Media delivery', items: [
    { title: 'Public delivery', slug: '/docs/v1/media/public' },
    { title: 'Protected delivery', slug: '/docs/v1/media/protected' },
  ]},
  { label: 'Reference', items: [
    { title: 'Errors and status codes', slug: '/docs/v1/errors' },
    { title: 'Security', slug: '/docs/v1/security' },
    { title: 'Changelog', slug: '/docs/v1/changelog' },
  ]},
]
