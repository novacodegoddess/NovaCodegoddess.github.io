import '../global.css';
import { hydrate } from 'svelte';
import Page from '../pages/Empire.svelte';

// The build prerenders this page into dist/<page>.html (see
// the prerender build (src/prerender-entry.js)); here the same component hydrates that markup.
hydrate(Page, { target: document.getElementById('app') });
