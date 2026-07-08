# buckets.id Frontend

Responsive Vite + React + TypeScript marketing site, dashboard, and first-party documentation website.

The S3 Connections design is the canonical dashboard shell: fixed industrial sidebar on desktop, drawer navigation on mobile, diagnostic top bar, dot-grid canvas, square one-pixel panels, JetBrains Mono typography, sparse green status accents, and the shared technical footer.

## Documentation website

The versioned documentation lives in `src/docs/content/v1` as MDX and is available at:

```text
/docs       -> /docs/v1
/docs/v1/*  -> V1 guides
```

The docs implementation includes:

- generated navigation and previous/next links;
- desktop, tablet, and mobile documentation shells;
- local static search over titles, descriptions, headings, keywords, and body text;
- copyable cURL, TypeScript, and Python examples;
- reusable callouts, steps, status badges, and API operation links;
- a documentation-specific 404;
- canonical page metadata and a generated documentation sitemap; and
- contextual links from the marketing site and dashboard.

Every MDX page uses validated frontmatter. The index generator also checks unique slugs, internal links, heading anchors, and code fences.

## Authentication

The SPA keeps its short-lived JWT access token only in memory. On page load it silently rotates an `HttpOnly` refresh cookie through the API. No JWT is stored in `localStorage` or `sessionStorage`.

## Environment

```bash
cp .env.example .env
```

Important values:

```text
VITE_API_BASE_URL=/api/v1
VITE_API_REFERENCE_URL=/reference
```

Use the full API reference URL in production when the API is deployed on a different origin.

## Run

```bash
npm install
npm run dev
```

The development proxy expects the API at `http://localhost:8000`.

## Validate and build

```bash
npm run docs:validate
npm run build
```

`npm run build` regenerates the static docs search index and `public/sitemap.xml` before TypeScript and Vite compilation. Set `DOCS_SITE_URL` during generation when deploying the docs to a hostname other than `https://buckets.id`. The GitHub Actions workflow runs both validation and the production build.
