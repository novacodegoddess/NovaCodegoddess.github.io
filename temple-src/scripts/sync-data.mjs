// Keeps the two hunts.json copies in step: src/data/hunts.json is the
// build-time import (prerender + first paint); public/hunts.json is the
// file actually served (agent-facing, and what StatsBand/HuntLog fetch
// on mount). The source of truth is src/data/hunts.json.
import { copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
copyFileSync(resolve(root, 'src/data/hunts.json'), resolve(root, 'public/hunts.json'));
console.log('synced src/data/hunts.json -> public/hunts.json');
