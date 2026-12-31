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
      'Defeat Testament, the boss of the postgame Hard Mode dungeon Rainy Ruins (High-Difficulty Rebena Te Ra). Stacks with New Journeys if cleared first.',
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
  note: 'PS4 Remastered is a Non-Platinum 100% trophy list (9 trophies / 315 PSN pts). No conventional NG+ lockout exists—postgame unlocks all 13 Hard Mode dungeons, and every Artifact and event chain can be finished on the same save.',
};

export const GAMECUBE_RA_SUMMARY = {
  gameId: 3885,
  title: 'Final Fantasy Crystal Chronicles (Nintendo GameCube)',
  achievements: 135,
  points: 945,
  retroPoints: 5722,
  retroRatio: '6.06×',
  missableCount: 18,
  authors: 'blendedsea & SlashTangent (+1 contributor)',
  subsets: [
    {
      id: '9371',
      legacyGameId: '28644',
      name: 'Multiplayer Subset',
      points: 170,
      detail:
        'Official co-op subset (170 pts) built for a fresh Multiplayer Mode caravan save using GBA Link Cable / emulator co-op.',
    },
    {
      id: '9401',
      legacyGameId: null,
      name: 'Rare Drops & Crafts Subset',
      points: null,
      detail:
        'Official completionist subset targeting rare Cycle-specific drops and exhaustive Tipa trade crafting.',
    },
  ],
  platformNotes: [
    'Remastered Edition (PS4 · Switch · Android): 9-trophy non-Platinum milestone list, 13 postgame Hard Mode dungeons, 79 Artifacts, 27+8 Memory Crystals, and Tipa Storage Mog.',
    'iOS Withdrawal Notice (Jan/Feb 2025): Square Enix permanently delisted and shut down the iOS edition of FFCC Remastered after an unfixable purchased-content bug; PS4, Switch, and Android remain unaffected.',
    'Online Cross-Play Caveat: Remastered supports online dungeon cross-play, but every player keeps an independent local save and ONLY the dungeon host receives the Myrrh drop and story progression (no shared cross-device saves).',
    'GameCube Original (2003 / 2004): 1–4p local couch co-op on a shared Memory Card caravan via GBA Link Cables, 73 Artifacts, 9 Blazin’ Caravans GBA stamp tracks, and RetroAchievements Set #3885.',
  ],
};
