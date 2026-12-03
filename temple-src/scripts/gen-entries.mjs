// Generates the four Vite MPA entry HTML files from the live site's pages.
// The <head> is carried over byte-for-byte (title, meta, OG, JSON-LD,
// favicon, font links) except the styles.css <link>, which Vite replaces
// with the bundled global CSS. The <body> becomes a mount point plus the
// page's module entry; scripts/prerender.mjs fills the mount point with
// server-rendered markup at build time.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const live = resolve(root, '..', 'nova-pages-site');

const pages = [
  { file: 'index.html', entry: 'index' },
  { file: 'gallery.html', entry: 'gallery' },
  { file: 'huntress.html', entry: 'huntress' },
  { file: 'empire.html', entry: 'empire' },
];

for (const { file, entry } of pages) {
  const src = readFileSync(resolve(live, file), 'utf8');
  const headEnd = src.indexOf('</head>');
  if (headEnd === -1) throw new Error(`no </head> in ${file}`);
  let head = src.slice(0, headEnd + '</head>'.length);
  head = head.replace(/\s*<link rel="stylesheet" href="styles\.css" \/>/, '');
  if (head.includes('styles.css')) throw new Error(`styles.css link not stripped in ${file}`);
  const out = `${head}
  <body>
    <div id="app"></div>
    <script type="module" src="/src/entries/${entry}.js"></script>
  </body>
</html>
`;
  writeFileSync(resolve(root, file), out);
  console.log(`wrote ${file} (${out.length} bytes)`);
}
