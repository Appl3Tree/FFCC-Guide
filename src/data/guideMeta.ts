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
  { id: 'year1', order: 1, label: 'Year 1: Tipa & Iron Mine Downs', shortLabel: 'Year 1', dungeons: 'River Belle · Mushroom · Cathuriges', highlight: 'SET UP 4 FAMILY TRADES' },
  { id: 'year2', order: 2, label: 'Year 2: Tipa, Vale & Veo Lu', shortLabel: 'Year 2', dungeons: 'Goblin Wall · Tida · Manor · Sluice', highlight: 'CLAIM YOUR FIRST ALCHEMIST SCROLL' },
  { id: 'year3', order: 3, label: 'Year 3: Plains of Fum', shortLabel: 'Year 3', dungeons: 'Selepation Cave · Daemon’s Court', highlight: 'PICK UP EYEWEAR TECHNIQUES' },
  { id: 'year4', order: 4, label: 'Year 4: Kilanda & Rebena Plains', shortLabel: 'Year 4', dungeons: 'Kilanda · Conall Curach · Rebena Te Ra', highlight: 'MISSING PRINCESS CHAIN' },
  { id: 'year5', order: 5, label: 'Year 5+: Lynari & Finale', shortLabel: 'Year 5+', dungeons: 'Lynari Desert & Final Region', highlight: '5-SPELL UNKNOWN ELEMENT' },
  { id: 'postgame', order: 6, label: 'After the Ending: 13 Hard Mode Dungeons', shortLabel: 'After the Ending', dungeons: 'Rainy Ruins · Kilanda · Swamp · Desert', highlight: 'METEOR RING & 18 MEMORY CRYSTALS', editionOnly: 'remastered' },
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
    contentScope: '14 story dungeons, 13 Hard Mode dungeons, 79 Artifacts, and 35 Memory Crystals (27 in-game, 8 paid)',
    coopAndStorage: 'Play dungeons online across platforms; only the host gets Myrrh. Storage Mog shares scrolls and materials, not crafted gear.',
    trophyScope: '9 PS4 trophies: 2 Gold, 2 Silver, 5 Bronze, no Platinum (315 points)',
  },
  'gcn-2003': {
    label: 'GameCube Original (2003 / 2004)',
    shortLabel: 'GameCube',
    platforms: 'Nintendo GameCube (+ GBA Link Cables for Multiplayer)',
    contentScope: '14 Base Dungeons (Cycles 1–3) · 73 Artifacts · 9 Blazin’ Caravans GBA Courses',
    coopAndStorage: 'Up to four can play together on one save. Moving items between characters takes at least two Game Boy Advance systems and Link Cables.',
    trophyScope: 'RetroAchievements: 135 achievements worth 945 points (18 missable), plus 2 extra sets',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Tipa Caravan Hub', shortLabel: 'Hub', description: 'Your guide progress, map, and key missables' },
  { id: 'walkthrough', label: 'Walkthrough', shortLabel: 'Dungeons', description: 'Dungeon routes, inline enemy & boss tips, and things you can miss' },
  { id: 'artifacts', label: 'Artifacts & Spells', shortLabel: 'Artifacts', description: 'Artifacts, Bonus Points, and Spell Fusion combinations' },
  { id: 'tribes-crafting', label: '4 Tribes & 8 Trades', shortLabel: 'Tribes/Town', description: 'Tribe stats, Tipa’s shops, Alchemist ladder, and key crafting drops' },
  { id: 'moogle-stamps', label: 'Moogle Stamps', shortLabel: '23 Stamps', description: 'All 23 Moogle Nests, stamp rewards, and Mog’s paint and haircuts' },
  { id: 'codex', label: 'Bestiary & Events', shortLabel: 'Bestiary', description: 'Complete Base & Hard Mode dungeon Bestiary, caravan events & Miasma Streams' },
  { id: 'achievements', label: 'Trophies & Achievements', shortLabel: 'Achievements', description: '9 PS4 trophies (no Platinum) and 135 GameCube RetroAchievements (945 points)' },
  { id: 'notes', label: 'Caravan Diary', shortLabel: 'Diary', description: 'Caravan notes, progress tracker, backup files, and account sync' },
];

export const CARAVAN_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-y1', label: 'Year 1 Dungeons Cleared', requiredIds: ['wt-01-river-belle', 'wt-02-mushroom-forest', 'wt-03-cathuriges'] },
  { id: 'gate-sluice', label: 'Veo Lu Sluice Cleared', requiredIds: ['wt-07-veo-lu-sluice'] },
  { id: 'gate-cycle2', label: 'Both Missable Dungeon Scrolls Found', requiredIds: ['pk-cycle2-scrolls'] },
  { id: 'gate-unknown', label: 'Lynari 5-Spell Unknown Element', requiredIds: ['wt-13-lynari-desert'] },
  { id: 'gate-alchemist', label: 'Alchemist Yr 12 Force Ring & Yr 13 Ultima', requiredIds: ['pk-alch-r11-force-ring', 'pk-alch-r12-greatest-weapon'] },
];
