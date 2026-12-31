import type { EditionMode, NavTabId, YearId } from '../types/guide';

export const GUIDE_SLUG = 'ffcc';
export const GUIDE_TITLE = 'Final Fantasy Crystal Chronicles';
export const GUIDE_SUBTITLE = 'Caravan 100% Almanac — Years 1–5+, 79 Artifacts, 23 Stamps & 13 Hard Dungeons';

export const STORAGE_KEY = 'ffccGuide.state.v2';
export const THEME_STORAGE_KEY = 'ffccGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ffcc';

export const YEAR_META: {
  id: YearId;
  order: number;
  label: string;
  shortLabel: string;
  dungeons: string;
  highlight?: string;
  editionOnly?: 'remastered';
}[] = [
  { id: 'year1', order: 1, label: 'Year 1: Tipa & Iron Mine Downs', shortLabel: 'Year 1', dungeons: 'River Belle · Mushroom · Cathuriges', highlight: 'CREATE 4 TRADES DAY 1!' },
  { id: 'year2', order: 2, label: 'Year 2: Tipa, Vale & Veo Lu', shortLabel: 'Year 2', dungeons: 'Goblin Wall · Tida · Manor · Sluice', highlight: 'VALE & VEO LU ROUTE' },
  { id: 'year3', order: 3, label: 'Year 3: Plains of Fum', shortLabel: 'Year 3', dungeons: 'Selepation Cave · Daemon’s Court', highlight: 'CYCLE 1–2 SCROLL CHECK' },
  { id: 'year4', order: 4, label: 'Year 4: Kilanda & Rebena Plains', shortLabel: 'Year 4', dungeons: 'Kilanda · Conall Curach · Rebena Te Ra', highlight: 'MISSING PRINCESS CHAIN' },
  { id: 'year5', order: 5, label: 'Year 5+: Lynari & Finale', shortLabel: 'Year 5+', dungeons: 'Lynari Desert & Final Region', highlight: '5-SPELL UNKNOWN ELEMENT' },
  { id: 'postgame', order: 6, label: 'Postgame: 13 Hard Dungeons', shortLabel: 'Hard Mode', dungeons: 'Rainy Ruins · Kilanda · Swamp · Desert', highlight: 'METEOR RING & 27 MIMICS', editionOnly: 'remastered' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    contentScope: string;
    coopAndStorage: string;
    trophyScope: string;
  }
> = {
  remastered: {
    label: 'Remastered Edition (Aug 2020)',
    shortLabel: 'Remastered',
    platforms: 'PS4 · Switch · Android (Note: iOS withdrawn Jan/Feb 2025)',
    contentScope: '14 Base + 13 Postgame Hard Dungeons · 79 Artifacts · 27+8 Memory Crystals',
    coopAndStorage: 'Online dungeon cross-play (host-only Myrrh) · Storage Mog shares Scrolls/Mats (NOT crafted gear!)',
    trophyScope: 'PS4 100% List: 9 Trophies (No Platinum — 2G / 2S / 5B, 315 pts)',
  },
  'gcn-2003': {
    label: 'GameCube Original (2003 / 2004)',
    shortLabel: 'GameCube',
    platforms: 'Nintendo GameCube (+ GBA Link Cables for Multiplayer)',
    contentScope: '14 Base Dungeons (Cycles 1–3) · 73 Artifacts · 9 Blazin’ Caravans GBA Courses',
    coopAndStorage: '1–4p local couch co-op on shared caravan save; item transfer requires 2+ GBAs',
    trophyScope: 'RetroAchievements #3885: 135 Achievements / 945 pts (18 Missable) + 2 Subsets',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Tipa Caravan Hub', shortLabel: 'Hub', description: '100% progress, Miasma Stream chart & Alchemist Rank 11/12 guards' },
  { id: 'walkthrough', label: 'Years 1–5 & 13 Hard', shortLabel: 'Dungeons', description: 'All 14 Base Dungeons, Unknown Element puzzle & 13 Hard Mode Dungeons' },
  { id: 'artifacts', label: '79 Artifacts & Fusion', shortLabel: 'Artifacts', description: '79/73 Artifacts, Cycle Sets 1–8, Rings/Pockets & Spell Fusion tables' },
  { id: 'tribes-crafting', label: '4 Tribes & 8 Trades', shortLabel: 'Tribes/Town', description: 'Clavat/Lilty/Yuke/Selkie stats, Year 1–13 Alchemist ladder & Storage Mog' },
  { id: 'moogle-stamps', label: '23 Stamps & Mimics', shortLabel: '23 Stamps', description: 'All 23 Moogle Nests (9 Stamp Sets), Mog Fur Paint/Cut & 35 Memory Crystals' },
  { id: 'codex', label: 'Bosses & Events', shortLabel: 'Codex', description: 'All Base & Hard Bosses + Missing Princess, Gurdy & Black Knight chains' },
  { id: 'achievements', label: '9 Trophies & GC RA', shortLabel: 'Trophies', description: 'PS4 9-Trophy 100% list (no Platinum) & GameCube RA #3885 (135 / 945 pts)' },
  { id: 'notes', label: 'Caravan Diary', shortLabel: 'Diary', description: 'Personal Alchemist Year / Artifact tracker, JSON backup & Cloud Sync' },
];

export const CARAVAN_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-y1', label: 'Year 1 Tipa Peninsula Cleared', requiredIds: ['wt-01-river-belle', 'wt-02-mushroom-forest', 'wt-03-cathuriges'] },
  { id: 'gate-sluice', label: 'Veo Lu Sluice Cleared (6 Pumpflowers in Yr 5+)', requiredIds: ['wt-07-veo-lu-sluice'] },
  { id: 'gate-cycle2', label: 'Cycle 1–2 Scroll Cutoff Guarded', requiredIds: ['pk-cycle2-scrolls'] },
  { id: 'gate-unknown', label: 'Lynari 5-Spell Unknown Element', requiredIds: ['wt-13-lynari-desert'] },
  { id: 'gate-alchemist', label: 'Alchemist Yr 12 Force Ring & Yr 13 Ultima', requiredIds: ['pk-alch-r11-force-ring', 'pk-alch-r12-greatest-weapon'] },
];
