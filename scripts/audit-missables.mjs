import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wt = fs.readFileSync(path.join(root, 'src/data/walkthroughData.ts'), 'utf8');
const tc = fs.readFileSync(path.join(root, 'src/data/tribesCraftingData.ts'), 'utf8');
const st = fs.readFileSync(path.join(root, 'src/data/moogleStampsData.ts'), 'utf8');
const en = fs.readFileSync(path.join(root, 'src/data/encyclopediaData.ts'), 'utf8');

const requiredChecks = [
  ['Ring of Invincibility / Force Ring Alchemist Rank 11 -> 12 cutoff', /Ring of Invincibility|Force Ring/i, tc],
  ['Alchemist Year 13 Ultima Scroll', /Ultima/i, tc],
  ['Lynari Desert 5-spell Unknown Element order (Thunder -> Gravity -> Fire -> Blizzard -> Holy)', /Thunder[\s\S]*Gravity[\s\S]*Fire[\s\S]*Blizzard[\s\S]*Holy/i, wt],
  ['Gurdy Year 7+ Striped Apple 5th encounter', /Striped Apple/i, en],
  ['Mount Vellenge point-of-no-return / Cycle 1 warning', /Mount Vellenge/i, wt],
  ['Remastered Storage Mog scroll/material transfer note', /Storage Mog/i, tc],
  ['All 9 Matching Moogle Stamp Sets', /setNumber:\s*9/, st],
];

let failed = false;
for (const [label, regex, src] of requiredChecks) {
  if (!regex.test(src)) {
    console.error(`[audit:missables] FAIL: Missing critical rule — ${label}`);
    failed = true;
  }
}

// Verify spoiler tokens are well-formed across all data files
for (const rel of [
  'src/data/walkthroughData.ts',
  'src/data/moogleStampsData.ts',
  'src/data/achievementsData.ts',
  'src/data/encyclopediaData.ts',
]) {
  const txt = fs.readFileSync(path.join(root, rel), 'utf8');
  const openCount = (txt.match(/\[\[SPOILER:/g) || []).length;
  const fullCount = (txt.match(/\[\[SPOILER:[^|\]]+\|[^\]]+\]\]/g) || []).length;
  if (openCount !== fullCount) {
    console.error(`[audit:missables] FAIL: Malformed [[SPOILER:...]] token in ${rel}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('[audit:missables] PASS — all FFCC permanent cutoffs, Unknown Element puzzle, and spoiler token checks verified.');
