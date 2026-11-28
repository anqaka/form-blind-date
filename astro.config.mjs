// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Static files only: no SSR, no backend (CLAUDE.md, D-002).
  output: 'static',
});
