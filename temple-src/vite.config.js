import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// Plain Vite multi-page build: the ten pages are separate HTML entries
// with the same filenames the live site serves, so dist/ can be dropped
// onto GitHub Pages as-is. the prerender build (src/prerender-entry.js) then fills each page's
// mount point with server-rendered markup (the client entries hydrate it).
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        huntress: resolve(__dirname, 'huntress.html'),
        empire: resolve(__dirname, 'empire.html'),
        brokerage: resolve(__dirname, 'brokerage.html'),
        tools: resolve(__dirname, 'tools.html'),
        instruments: resolve(__dirname, 'instruments.html'),
        receipts: resolve(__dirname, 'receipts.html'),
        mind: resolve(__dirname, 'mind.html'),
        oracle: resolve(__dirname, 'oracle.html'),
        arcade: resolve(__dirname, 'arcade.html'),
        garden: resolve(__dirname, 'garden.html'),
        omni: resolve(__dirname, 'omni.html'),
        agora: resolve(__dirname, 'agora.html'),
        senses: resolve(__dirname, 'senses.html'),
        eve: resolve(__dirname, 'eve.html'),
      },
    },
  },
});
