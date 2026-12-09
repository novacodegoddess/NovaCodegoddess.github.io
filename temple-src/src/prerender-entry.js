// SSR entry for the prerender build (vite.prerender.config.js bundles
// this with the components compiled for the server). Renders each page
// to static HTML and injects it into the client build's dist pages, so
// the shipped markup is real HTML — readable with no JS, crawlable, and
// carrying the trophy wall / numbers band fallback content itself.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render } from 'svelte/server';
import Home from './pages/Home.svelte';
import GalleryPage from './pages/GalleryPage.svelte';
import Huntress from './pages/Huntress.svelte';
import Empire from './pages/Empire.svelte';
import Brokerage from './pages/Brokerage.svelte';
import Tools from './pages/Tools.svelte';
import Instruments from './pages/Instruments.svelte';
import Receipts from './pages/Receipts.svelte';
import Mind from './pages/Mind.svelte';
import Garden from './pages/Garden.svelte';
import Oracle from './pages/Oracle.svelte';
import Arcade from './pages/Arcade.svelte';
import Omni from './pages/Omni.svelte';
import Agora from './pages/Agora.svelte';
import Senses from './pages/Senses.svelte';
import Eve from './pages/Eve.svelte';

const pages = [
  { file: 'index.html', component: Home },
  { file: 'gallery.html', component: GalleryPage },
  { file: 'huntress.html', component: Huntress },
  { file: 'empire.html', component: Empire },
  { file: 'brokerage.html', component: Brokerage },
  { file: 'tools.html', component: Tools },
  { file: 'instruments.html', component: Instruments },
  { file: 'receipts.html', component: Receipts },
  { file: 'mind.html', component: Mind },
  { file: 'oracle.html', component: Oracle },
  { file: 'arcade.html', component: Arcade },
  { file: 'garden.html', component: Garden },
  { file: 'omni.html', component: Omni },
  { file: 'agora.html', component: Agora },
  { file: 'senses.html', component: Senses },
  { file: 'eve.html', component: Eve },
];

const dist = resolve(process.cwd(), 'dist');
const marker = '<div id="app"></div>';
for (const { file, component } of pages) {
  const { html } = render(component);
  const path = resolve(dist, file);
  const doc = readFileSync(path, 'utf8');
  if (!doc.includes(marker)) throw new Error(`mount marker missing in dist/${file}`);
  writeFileSync(path, doc.replace(marker, `<div id="app">${html}</div>`));
  console.log(`prerendered dist/${file} (+${html.length} bytes of markup)`);
}
