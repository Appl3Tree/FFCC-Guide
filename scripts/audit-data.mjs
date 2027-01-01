import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = [
  'src/data/walkthroughData.ts',
  'src/data/artifactsData.ts',
  'src/data/tribesCraftingData.ts',
  'src/data/moogleStampsData.ts',
  'src/data/achievementsData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/trackables.ts',
];

let failed = false;
const fail = (msg) => {
  console.error(`[audit:data] FAIL: ${msg}`);
  failed = true;
};

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

for (const rel of files) {
  const txt = read(rel);
  if (/TODO|TBD|FIXME|lorem ipsum/i.test(txt)) fail(`Placeholder token found in ${rel}`);
}

const wt = read('src/data/walkthroughData.ts');
const st = read('src/data/moogleStampsData.ts');
const tr = read('src/data/achievementsData.ts');
const ar = read('src/data/artifactsData.ts');
const tc = read('src/data/tribesCraftingData.ts');
const en = read('src/data/encyclopediaData.ts');

const stopCount = (wt.match(/id:\s*'wt-\d{2}-/g) || []).length;
const hardCount = new Set(wt.match(/id:\s*'hd-\d{2}'/g) || []).size;
const stampCount = (st.match(/id:\s*'ms-\d{2}'/g) || []).length;
const trophyCount = (tr.match(/id:\s*'tr-\d{2}'/g) || []).length;
const artCount = (ar.match(/id:\s*'art-\d{2}'/g) || []).length;
const tradeCount = (tc.match(/id:\s*'trade-/g) || []).length;
const alchCount = (tc.match(/rank:\s*\d+/g) || []).length;
const matCount = (tc.match(/id:\s*'mat-/g) || []).length;
const hmScrollCount = (tc.match(/id:\s*'hm-scroll-/g) || []).length;
const bestiaryCount = (en.match(/id:\s*'boss-\d{2}'/g) || []).length;
const baseMonCount = (en.match(/id:\s*'mon-\d{2}'/g) || []).length;
const hardMonCount = (en.match(/id:\s*'hmon-\d{2}'/g) || []).length;

if (stopCount !== 15) fail(`Expected exactly 15 walkthrough stops, found ${stopCount}`);
if (hardCount !== 13) fail(`Expected exactly 13 Hard Mode dungeons, found ${hardCount}`);
if (stampCount !== 23) fail(`Expected exactly 23 Moogle Stamps, found ${stampCount}`);
if (trophyCount !== 9) fail(`Expected exactly 9 Remastered Trophies, found ${trophyCount}`);
if (artCount !== 19) fail(`Expected exactly 19 Artifact Highlights, found ${artCount}`);
if (tradeCount !== 8) fail(`Expected exactly 8 Family Trades, found ${tradeCount}`);
if (alchCount !== 13) fail(`Expected exactly 13 Alchemist ladder entries (Ranks 0-12), found ${alchCount}`);
if (matCount !== 20) fail(`Expected exactly 20 Key Crafting Material entries, found ${matCount}`);
if (hmScrollCount !== 31) fail(`Expected exactly 31 Hard Mode Scroll Map entries, found ${hmScrollCount}`);
if (bestiaryCount !== 29) fail(`Expected exactly 29 Boss Bestiary entries (14 base + 2 final + 13 hard), found ${bestiaryCount}`);
if (baseMonCount !== 74) fail(`Expected exactly 74 Base Dungeon Monster entries, found ${baseMonCount}`);
if (hardMonCount !== 25) fail(`Expected exactly 25 Hard Mode Monster entries, found ${hardMonCount}`);

// Verify unique IDs within each data module (walkthrough pickups intentionally reuse canonical ms-*/hd-* IDs!)
const idSet = new Set();
const dupes = [];
for (const rel of files.slice(0, 6)) {
  const txt = read(rel);
  const localSet = new Set();
  const matches = txt.matchAll(/id:\s*'([^']+)'/g);
  for (const m of matches) {
    const id = m[1];
    if (rel !== 'src/data/walkthroughData.ts' && localSet.has(id)) dupes.push(`${id} (${rel})`);
    localSet.add(id);
    idSet.add(id);
  }
}
if (dupes.length > 0) fail(`Duplicate IDs found: ${dupes.join(', ')}`);

if (failed) process.exit(1);
console.log(
  `[audit:data] PASS — ${stopCount} stops, ${hardCount} Hard Mode dungeons, ${stampCount} Moogle Stamps, ${trophyCount} trophies, ${artCount} key artifacts, ${tradeCount} family trades, ${matCount} crafting materials, ${hmScrollCount} Hard Mode scrolls, ${bestiaryCount} bosses + ${baseMonCount} base monsters + ${hardMonCount} Hard Mode monsters (${bestiaryCount + baseMonCount + hardMonCount} bestiary entries), ${idSet.size} unique IDs.`,
);
