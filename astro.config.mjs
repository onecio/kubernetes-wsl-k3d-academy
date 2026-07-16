// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import pagefind from 'astro-pagefind';

// GitHub Pages base path detection:
// - For user/organization site (e.g. USER.github.io) use base: '/'
// - For project site (e.g. USER.github.io/REPO) use base: '/REPO/'
const base = process.env.GH_PAGES_BASE || '/';
const site = process.env.GH_PAGES_SITE || 'https://kubernetes-wsl-k3d-academy.github.io';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
  },
  integrations: [
    react(),
    mdx({
      syntaxHighlight: 'shiki',
      shikiConfig: {
        theme: 'github-dark',
        wrap: true,
      },
    }),
    pagefind(),
  ],
  vite: {
    plugins: [tailwindcss()],
    define: {
      __APP_BASE__: JSON.stringify(base),
    },
  },
});
