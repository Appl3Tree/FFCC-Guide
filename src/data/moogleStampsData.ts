import type { MemoryCrystalGroup, MoogleStampEntry } from '../types/guide';

export const MOOGLE_STAMPS: MoogleStampEntry[] = [
  // Stamp Set 1 (3 stamps) — Andy (Clavat Male)
  {
    id: 'ms-01',
    number: 1,
    setNumber: 1,
    remasteredCrystal: 'Andy (Clavat ♂)',
    areaType: 'Dungeon',
    locationName: 'Moschet Manor',
    exactSpot: 'Middle door of the west wing (dining room), tucked underneath the table.',
  },
  {
    id: 'ms-02',
    number: 2,
    setNumber: 1,
    remasteredCrystal: 'Andy (Clavat ♂)',
    areaType: 'Dungeon',
    locationName: 'Mine of Cathuriges',
    exactSpot: 'Final area, southwest minecart rail path past the second platform.',
  },
  {
    id: 'ms-03',
    number: 3,
    setNumber: 1,
    remasteredCrystal: 'Andy (Clavat ♂)',
    areaType: 'Dungeon',
    locationName: 'Tida',
    exactSpot: 'Area 1, ruined house in the southeast clearing by the Earth Hot Spot and two chests.',
  },

  // Stamp Set 2 (3 stamps) — Doharty / Doh Hati (Selkie Male)
  {
    id: 'ms-04',
    number: 4,
    setNumber: 2,
    remasteredCrystal: 'Doharty / Doh Hati (Selkie ♂)',
    areaType: 'Dungeon',
    locationName: 'Goblin Wall',
    exactSpot: 'Area 1, hit both skull switches on the upper-left ledge to unseal the lower tunnel; rear-left inside.',
  },
  {
    id: 'ms-05',
    number: 5,
    setNumber: 2,
    remasteredCrystal: 'Doharty / Doh Hati (Selkie ♂)',
    areaType: 'Dungeon',
    locationName: 'Lynari Desert',
    exactSpot: 'Area 1, northwest near the Earth Hot Spot; duck south into the cave behind a treasure chest.',
  },
  {
    id: 'ms-06',
    number: 6,
    setNumber: 2,
    remasteredCrystal: 'Doharty / Doh Hati (Selkie ♂)',
    areaType: 'Dungeon',
    locationName: 'Conall Curach',
    exactSpot: 'Area 2, follow the northeast path then take the first turn south to the dead end behind a lone tree.',
  },

  // Stamp Set 3 (3 stamps) — Genk Wauck (Lilty Male)
  {
    id: 'ms-07',
    number: 7,
    setNumber: 3,
    remasteredCrystal: 'Genk Wauck (Lilty ♂)',
    areaType: 'Town',
    locationName: 'Port Tipa',
    exactSpot: 'Cave entrance halfway down the slope leading toward the boat dock.',
  },
  {
    id: 'ms-08',
    number: 8,
    setNumber: 3,
    remasteredCrystal: 'Genk Wauck (Lilty ♂)',
    areaType: 'Dungeon',
    locationName: 'Mushroom Forest',
    exactSpot: 'Northeast near the boss approach, past a jump-mushroom platform beside a lone chest.',
  },
  {
    id: 'ms-09',
    number: 9,
    setNumber: 3,
    remasteredCrystal: 'Genk Wauck (Lilty ♂)',
    areaType: 'Dungeon',
    locationName: 'Daemon’s Court',
    exactSpot: 'Path wrapping left around the boss arena, underneath the wooden scaffolding/walkways.',
  },

  // Stamp Set 4 (3 stamps) — Ent Dalace / Ento Dalas (Lilty Male)
  {
    id: 'ms-10',
    number: 10,
    setNumber: 4,
    remasteredCrystal: 'Ent Dalace / Ento Dalas (Lilty ♂)',
    areaType: 'Dungeon',
    locationName: 'Selepation Cave',
    exactSpot: 'Area 1 elevated center (re-entered via Area 2’s south exit), down the wooden stairs.',
  },
  {
    id: 'ms-11',
    number: 11,
    setNumber: 4,
    remasteredCrystal: 'Ent Dalace / Ento Dalas (Lilty ♂)',
    areaType: 'Dungeon',
    locationName: 'Veo Lu Sluice',
    exactSpot: 'North path from the boss door wrapping around the reservoir, checked along the right cliff.',
  },
  {
    id: 'ms-12',
    number: 12,
    setNumber: 4,
    remasteredCrystal: 'Ent Dalace / Ento Dalas (Lilty ♂)',
    areaType: 'Dungeon',
    locationName: 'Mount Kilanda',
    exactSpot: 'Area 1 northeast section, beside a treasure chest east of the first water-jar area.',
  },

  // Stamp Set 5 (1 stamp) — Lyne Dott / Lynne Dott (Lilty Male)
  {
    id: 'ms-13',
    number: 13,
    setNumber: 5,
    remasteredCrystal: 'Lyne Dott / Lynne Dott (Lilty ♂)',
    areaType: 'Town',
    locationName: 'Marr’s Pass',
    exactSpot: 'West from the entrance past the Blacksmith, down underneath the wooden stairs (instant 1-stamp Set!).',
  },

  // Stamp Set 6 (2 stamps) — Bessamzan (Yuke Male)
  {
    id: 'ms-14',
    number: 14,
    setNumber: 6,
    remasteredCrystal: 'Bessamzan (Yuke ♂)',
    areaType: 'Town',
    locationName: 'Shella',
    exactSpot: 'Past the bridge and merchants, inside a hollow tree behind stacked crates.',
  },
  {
    id: 'ms-15',
    number: 15,
    setNumber: 6,
    remasteredCrystal: 'Bessamzan (Yuke ♂)',
    areaType: 'Town',
    locationName: 'Alfitaria',
    exactSpot: 'Head east then south down the stairs to the lower ledge; enter the sewer drain opening in the wall.',
  },

  // Stamp Set 7 (3 stamps) — Yufina (Yuke Female)
  {
    id: 'ms-16',
    number: 16,
    setNumber: 7,
    remasteredCrystal: 'Yufina (Yuke ♀)',
    areaType: 'Dungeon',
    locationName: 'Rebena Te Ra',
    exactSpot: 'Area 2, right of the north locked door after using the moving-wall Chalice puzzle beyond the 4 Fire panels to claim its key.',
  },
  {
    id: 'ms-17',
    number: 17,
    setNumber: 7,
    remasteredCrystal: 'Yufina (Yuke ♀)',
    areaType: 'Town',
    locationName: '[[SPOILER:Hidden Sanctuary|Mag Mell]]',
    exactSpot: 'West at the first junction, then north behind the large cocoon dome structure.',
  },
  {
    id: 'ms-18',
    number: 18,
    setNumber: 7,
    remasteredCrystal: 'Yufina (Yuke ♀)',
    areaType: 'Dungeon',
    locationName: '[[SPOILER:The Final Mountain|Mount Vellenge]]',
    exactSpot: 'Area 2 (via Area 1’s west exit), fork east underneath the stone land bridge.',
  },

  // Stamp Set 8 (2 stamps) — Sheula (Clavat Female)
  {
    id: 'ms-19',
    number: 19,
    setNumber: 8,
    remasteredCrystal: 'Sheula (Clavat ♀)',
    areaType: 'Town',
    locationName: 'Tipa',
    exactSpot: 'Secret doorway tucked directly behind the village’s central Crystal.',
  },
  {
    id: 'ms-20',
    number: 20,
    setNumber: 8,
    remasteredCrystal: 'Sheula (Clavat ♀)',
    areaType: 'Town',
    locationName: 'Fields of Fum',
    exactSpot: 'South from the entrance along the eastern perimeter wall.',
  },

  // Stamp Set 9 (3 stamps) — Dice / Dah Yis (Selkie Male)
  {
    id: 'ms-21',
    number: 21,
    setNumber: 9,
    remasteredCrystal: 'Dice / Dah Yis (Selkie ♂)',
    areaType: 'Town',
    locationName: 'Jegon River (West Bank)',
    exactSpot: 'West shore, follow the trail past the blue sign/mailbox into a hidden den.',
  },
  {
    id: 'ms-22',
    number: 22,
    setNumber: 9,
    remasteredCrystal: 'Dice / Dah Yis (Selkie ♂)',
    areaType: 'Dungeon',
    locationName: 'River Belle Path',
    exactSpot: 'Past the first key gate, southeast along the river shore then north/east up a bluff behind a rock and chest.',
  },
  {
    id: 'ms-23',
    number: 23,
    setNumber: 9,
    remasteredCrystal: 'Dice / Dah Yis (Selkie ♂)',
    areaType: 'Town',
    locationName: 'Leuda',
    exactSpot: 'Northwest corner of the village, directly behind the purple tent.',
  },
];

export const MOG_GROOMING_RULES: { title: string; detail: string }[] = [
  {
    title: '3 Paint Colors + Unpainted White',
    detail:
      'In solo play, paint Mog Red to cast Fire, Blue to cast Blizzard, or Green to cast Thunder—or leave him White to cast one of the three at random. Paint wears off after you clear a dungeon, so reapply it at a Moogle Nest before your next run.',
  },
  {
    title: 'Short Fur (Trimmed) → Hot Dungeons',
    detail:
      'Use the Scissors in any Moogle Nest to trim Mog’s fur short before hot climates—Mount Kilanda, Lynari Desert (and Mine of Cathuriges)—so Mog tires far slower while carrying the Crystal Chalice.',
  },
  {
    title: 'Long Fur (Untrimmed) → Cold Dungeons',
    detail:
      'Let Mog’s fur grow long before cold climates—Tida, Veo Lu Sluice, Selepation Cave, Conall Curach, Rebena Te Ra, and [[SPOILER:The Final Mountain|Mount Vellenge]]—to maximize Chalice stamina.',
  },
  {
    title: 'GameCube GBA Radar vs. Remastered Rewards',
    detail:
      'On GameCube, completing the 9 matching Stamp Sets unlocked 9 GBA Blazin’ Caravans racing courses and paint altered the GBA radar display. In Remastered, Blazin’ Caravans is replaced by 9 Memory Crystals (Mimic skins), map/chest/enemy overlays appear directly on-screen, and Mog paint retains its exact Magicite casting affinity.',
  },
];

export const MEMORY_CRYSTAL_GROUPS: MemoryCrystalGroup[] = [
  {
    id: 'mc-stamps',
    sourceCategory: 'Moogle Stamp Sets (9 In-Game)',
    count: '9 / 27 in-game',
    crystals:
      'Andy (Clavat ♂) · Doharty / Doh Hati (Selkie ♂) · Genk Wauck (Lilty ♂) · Ent Dalace (Lilty ♂) · Lyne Dott (Lilty ♂) · Bessamzan (Yuke ♂) · Yufina (Yuke ♀) · Sheula (Clavat ♀) · Dice / Dah Yis (Selkie ♂)',
    notes: 'Earned automatically in Remastered as each of the 9 matching Moogle Stamp sets (23 nests total) is completed.',
  },
  {
    id: 'mc-rainy-ruins',
    sourceCategory: 'Rainy Ruins Completion Tables A–D (7 Crystals Total)',
    count: '7 / 27 in-game',
    crystals:
      'Sol Racht (Lilty ♂, Table A only) · Hurdy (Clavat ♂) · Bal Dat (Selkie ♂) · Black Knight (Lilty ♂) · Lulie (Clavat ♀) · Leonamiel (Yuke ♀) · Princess Fiona (Clavat ♀)',
    notes: 'One random table is offered per clear; choose one reward. High-score Table D offers Meteor Ring, Lulie, Leonamiel, and Princess Fiona (no numeric Bonus Point threshold is published; higher scores improve your odds but do not guarantee it). Table C lists Memory Crystals: Lulie, Black Knight, Leonamiel, and Princess Fiona (some English tables list Hurdy instead of Lulie — not confirmed across all guides). The seven crystals span Tables A–D, including Table A for Sol Racht.',
  },
  {
    id: 'mc-goblin-festival',
    sourceCategory: 'The Goblin Festival Random Completion Pool (7 In-Game)',
    count: '7 / 27 in-game',
    crystals:
      'Gurdy (Clavat ♂, High Score) · Jake (Clavat ♂) · Tristan (Lilty ♂) · Leuts Royce (Lilty ♀, High Score) · Amidatty (Yuke ♂) · Hana Kohl (Selkie ♀) · Fiona (Selkie ♀, High Score)',
    notes: 'Random completion-reward pool (1 chosen per clear across Pools A/B—NEVER all 7 in one clear!). Pack Curse +2 / Poison +2 in the dungeon, Curse +2 / Petrify +2 for Goblin Lord, and Holy for Shades/Ghosts.',
  },
  {
    id: 'mc-hard-chests',
    sourceCategory: 'Hard Mode Dungeon Artifact Chests (4 In-Game)',
    count: '4 / 27 in-game',
    crystals:
      'Knocfelna (Misty Mount Kilanda — Area 2 NW path chest) · Alan Gyle (Moonlit Desert — Area 2 SW cactus spur chest) · Donny Myrce (Foggy Swamp — Area 1 SW swamp corner chest) · Rolf Wood (Miasma Pit — Area 1 west catwalk room chest)',
    notes: 'All 4 are Lilty ♂ Mimics found as chance-based dungeon Artifact chest pickups (not guaranteed every clear; compete for your single selection at the end-of-dungeon screen).',
  },
  {
    id: 'mc-paid-dlc',
    sourceCategory: 'Paid DLC Cameo Crystals (8 DLC · 35 Total)',
    count: '8 DLC (27 + 8 = 35 total)',
    crystals:
      'Yuri (Clavat ♂) & Chelinka (Clavat ♀) [Ring of Fates] · King Leo (Clavat ♂) & Chime (Selkie ♀) [My Life as a King] · Sherlotta (Yuke ♀) [Echoes of Time] · Mira (Clavat ♀) & Bel Dat (Selkie ♀) [My Life as a Darklord] · Layle (Clavat ♂) [The Crystal Bearers]',
    notes: 'Mimics apply in dungeons/combat only (cosmetic + battle voice, no stat changes), require matching Tribe & Gender, and are shared save-wide across all 8 Tipa characters.',
  },
];
