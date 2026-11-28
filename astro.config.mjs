// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Preview pages for components (/dev/...). Added only in `pnpm dev`,
 * so they are never built into dist/ and never reach Netlify.
 * @type {import('astro').AstroIntegration}
 */
const devPreviewPages = {
  name: 'dev-preview-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      injectRoute({ pattern: '/dev/components', entrypoint: './src/dev/components.astro' });
      injectRoute({ pattern: '/dev/demo-layout/[variant]', entrypoint: './src/dev/demo-layout.astro' });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // Static files only: no SSR, no backend (CLAUDE.md, D-002).
  output: 'static',
  integrations: [devPreviewPages],
  vite: {
    plugins: [tailwindcss()],
  },
});
