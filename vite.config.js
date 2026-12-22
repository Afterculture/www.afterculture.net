import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  root: 'app',
  base: '/lexigraphy/',
  plugins: [svelte(), tailwindcss()],
  build: {
    outDir: '../lexigraphy',
    emptyOutDir: true,
  },
});
