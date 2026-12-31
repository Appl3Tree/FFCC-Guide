import type { TrophyEntry } from '../types/guide';

export const PS4_TROPHIES: TrophyEntry[] = [
  {
    id: 'tr-01',
    name: 'Novice Caravan',
    grade: 'Bronze',
    officialDesc: 'Learned the basics of adventuring from Stiltzkin.',
    exactRequirement:
      'Step onto the world map in Year 1 and complete Stiltzkin’s introductory tutorial during your first Field Event.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-02',
    name: 'Caravan of Great Might',
    grade: 'Silver',
    officialDesc: 'Felled the world’s strongest monster.',
    exactRequirement:
      'Defeat Testament in Rainy Ruins, the Hard Mode version of Rebena Te Ra. If this is your first Hard Mode clear, you’ll also earn New Journeys.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-03',
    name: 'New Journeys',
    grade: 'Bronze',
    officialDesc: 'Felled a new monster.',
    exactRequirement:
      'Defeat the boss of any one of the 13 postgame Hard Mode (High-Difficulty) dungeons added in Remastered Edition.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-04',
    name: 'Caravan of Legend',
    grade: 'Gold',
    officialDesc: 'Saved the world from the miasma.',
    exactRequirement:
      'Attune your Chalice to the Unknown Element in Lynari Desert (Year 5+), clear [[SPOILER:The Final Mountain|Mount Vellenge]], and defeat [[SPOILER:Endgame Boss|Meteor Parasite]], [[SPOILER:True Final Boss|Raem]], and [[SPOILER:Final Phase|Memiroa]] / [[SPOILER:Final Avatar|Mio]].',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-05',
    name: 'A Princess’s Gratitude',
    grade: 'Silver',
    officialDesc: 'Saw all Missing Princess events.',
    exactRequirement:
      'Complete the entire 15-step Missing Princess sidequest chain (Knocfelna & “???” across Alfitaria, Marr’s Pass on an odd year, Jegon River, Fields of Fum, Leuda, and Alfitaria; also pays 100,000 Gil).',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-06',
    name: 'Desert’s Poem',
    grade: 'Bronze',
    officialDesc: 'Saw all Gurdy the Swindler events.',
    exactRequirement:
      'Trigger all 5 sequential Gurdy random Field Events—carry a Striped Apple from Year 7 onward to complete the 5th rescue event.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-07',
    name: 'His Memories',
    grade: 'Bronze',
    officialDesc: 'Saw all Black Knight events.',
    exactRequirement:
      'View all 6 sequential Black Knight random Field Events as you travel between dungeons across Years 1–6+.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-08',
    name: 'Artifact Collector',
    grade: 'Gold',
    officialDesc: 'Acquired all artifacts.',
    exactRequirement:
      'Collect all 79 permanent Artifacts on one character in Remastered (24 STR, 16 DEF, 23 MAG, 4 Pockets, 8 Rings, 4 Heart Pendants; 73 total on GameCube). Minimum 79 dungeon clears; no Artifact is permanently missable.',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-09',
    name: 'A New Power',
    grade: 'Bronze',
    officialDesc: 'Collected an ultimate weapon.',
    exactRequirement:
      'Forge any 1 of the 9 Remastered postgame Ultimate Weapons (2 each for Clavat, Lilty, Selkie; 3 for Yuke) at the Marr’s Pass Blacksmith for 65,000 Gil + Hard Mode scroll and materials. Note: Alchemist Rank 12’s Greatest Weapon (Ultima Weapon) does NOT unlock this trophy.',
    editionOnly: 'remastered',
  },
];

export const PS4_TROPHY_SUMMARY = {
  total: 9,
  platinum: 0,
  gold: 2,
  silver: 2,
  bronze: 5,
  psnPoints: 315,
  missableCount: 0,
  note: 'These 9 trophies are worth 315 PlayStation Network points, with no Platinum. After the ending, you can tackle all 13 Hard Mode dungeons and finish collecting Artifacts and seeing trophy events on the same save.',
};

export const GAMECUBE_RA_SUMMARY = {
  title: 'Final Fantasy Crystal Chronicles (Nintendo GameCube)',
  achievements: 135,
  points: 945,
  retroPoints: 5722,
  retroRatio: '6.06×',
  missableCount: 18,
  subsets: [
    {
      id: '9371',
      legacyGameId: '28644',
      name: 'Multiplayer Subset',
      points: 170,
      detail:
        'Start a new caravan in Multiplayer Mode and play together using Game Boy Advance Link Cables or an emulator.',
    },
    {
      id: '9401',
      legacyGameId: null,
      name: 'Rare Drops & Crafts Subset',
      points: null,
      detail:
        'Find rare drops in specific Dungeon Cycles and make gear using all of Tipa’s crafting trades (subset point total not confirmed).',
    },
  ],
  platformNotes: [
    'Remastered (PS4, Switch, and Android) has 9 PlayStation trophies with no Platinum, 13 Hard Mode dungeons after the ending, 79 Artifacts, 35 Memory Crystals (27 in the game and 8 sold separately), and the Storage Mog in Tipa.',
    'The iOS edition was removed in January and February 2025 because purchased content stopped working. This did not affect PS4, Switch, or Android.',
    'In Remastered, you can play dungeons online across platforms. Each player keeps a separate save, and only the host gets the Myrrh drop and advances their story.',
    'GameCube (2003 / 2004) has 73 Artifacts, 9 Blazin’ Caravans courses unlocked with stamps, and RetroAchievements. Up to four people can play on one Memory Card save using Game Boy Advance Link Cables.',
  ],
};
