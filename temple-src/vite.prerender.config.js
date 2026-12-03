import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Separate config for the prerender bundle: compiles the page components
// for the server (svelte/server) into dist-ssr/, whose entry injects the
// rendered markup into the client build's dist pages.
export default defineConfig({
  plugins: [svelte()],
  build: {
    ssr: 'src/prerender-entry.js',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
});
