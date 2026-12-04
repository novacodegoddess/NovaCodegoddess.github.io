import '../global.css';
import { hydrate } from 'svelte';
import Page from '../pages/Oracle.svelte';

// The build prerenders this page into dist/oracle.html (see
// src/prerender-entry.js); here the same component hydrates that markup.
hydrate(Page, { target: document.getElementById('app') });
