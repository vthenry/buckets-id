import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
export default defineConfig({
    plugins: [
        mdx({
            providerImportSource: '@mdx-js/react',
            remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: 'frontmatter' }]],
        }),
        react({ include: /\.(js|jsx|md|mdx|ts|tsx)$/ }),
    ],
    server: {
        port: 5173,
        proxy: {
            '/api': 'http://localhost:8000',
            '/openapi.json': 'http://localhost:8000',
            '/reference': 'http://localhost:8000',
        },
    },
});
