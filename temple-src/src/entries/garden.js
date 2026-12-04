import '../global.css';
import { hydrate } from 'svelte';
import Page from '../pages/Garden.svelte';

// The build prerenders this page into dist/garden.html (see
// src/prerender-entry.js); here the same component hydrates that markup.
hydrate(Page, { target: document.getElementById('app') });
