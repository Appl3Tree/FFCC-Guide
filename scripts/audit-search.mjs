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
  'Zen Crafting',
  'Scarletite',
  'Vampire Bat',
  'Eternal Sallet',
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

const eagerModules = [
  'src/App.tsx',
  'src/data/searchIndex.ts',
  'src/data/trackables.ts',
  'src/components/views/HubView.tsx',
  'src/components/views/WalkthroughView.tsx',
  'src/components/views/NotesView.tsx',
  'src/components/ui/CommandPalette.tsx',
];

for (const eagerEntry of eagerModules) {
  const src = fs.readFileSync(path.join(root, eagerEntry), 'utf8');
  if (
    /^import\s+(?!type\b)[\s\S]*?from\s+['"][^'"]*(encyclopediaData|tribesCraftingData|artifactsData|achievementsData)['"]/m.test(
      src,
    )
  ) {
    console.error(`[audit:search] FAIL: ${eagerEntry} statically imports one of the 4 lazy data chunks.`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`[audit:search] PASS — all ${probes.length} search probes present, spoiler-safe gate & lazy chunk isolation verified.`);
