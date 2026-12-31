import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const searchIdx = fs.readFileSync(path.join(root, 'src/data/searchIndex.ts'), 'utf8');
const allCorpus = [
  'src/data/walkthroughData.ts',
  'src/data/artifactsData.ts',
  'src/data/tribesCraftingData.ts',
  'src/data/moogleStampsData.ts',
  'src/data/achievementsData.ts',
  'src/data/encyclopediaData.ts',
]
  .map((rel) => fs.readFileSync(path.join(root, rel), 'utf8'))
  .join('\n');

const probes = [
  'River Belle Path',
  'Lynari Desert',
  'Unknown Element',
  'Meteor Ring',
  'Ring of Invincibility',
  'Alchemist',
  'Black Knight',
  'Striped Apple',
  'Rainy Ruins',
  'Artifact Collector',
  'Spell Fusion',
  'Storage Mog',
];

let failed = false;
for (const probe of probes) {
  if (!allCorpus.toLowerCase().includes(probe.toLowerCase())) {
    console.error(`[audit:search] FAIL: Required probe "${probe}" absent from indexed corpus.`);
    failed = true;
  }
}

if (!searchIdx.includes('loadExtendedSearchDocs') || !searchIdx.includes('searchDocs')) {
  console.error('[audit:search] FAIL: searchIndex.ts must export loadExtendedSearchDocs & searchDocs.');
  failed = true;
}

if (!searchIdx.includes('spoilerSafe')) {
  console.error('[audit:search] FAIL: searchIndex.ts must enforce spoilerSafe filtering.');
  failed = true;
}

// Verify core search index does NOT eagerly import encyclopediaData (keeps lazy chunk isolated)
if (/from\s+['"]\.\/encyclopediaData['"]/.test(searchIdx)) {
  console.error('[audit:search] FAIL: searchIndex.ts must dynamically import encyclopediaData to keep chunk lazy.');
  failed = true;
}

if (failed) process.exit(1);
console.log(`[audit:search] PASS — all ${probes.length} search probes present, spoiler-safe gate & lazy chunk isolation verified.`);
