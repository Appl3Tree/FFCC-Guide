import type { ArtifactHighlightEntry, SpellFusionEntry } from '../types/guide';

export const ARTIFACT_HIGHLIGHTS: ArtifactHighlightEntry[] = [
  // 8 Magicite Rings (5 Base + 3 Remastered)
  {
    id: 'art-01',
    name: 'Fire Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent Fire command without needing dungeon Fire Magicite.',
    bestSource: 'Mount Kilanda (Cycles 1–3: Ogre monster drop or boss reward sets; also Misty Mount Kilanda chest in Remastered).',
  },
  {
    id: 'art-02',
    name: 'Blizzard Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent Blizzard command (Freeze triggers 2× follow-up hit damage).',
    bestSource: 'Veo Lu Sluice (Cycles 1–3: Griffin monster drop or boss reward sets; also Foggy Swamp chest in Remastered).',
  },
  {
    id: 'art-03',
    name: 'Thunder Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent Thunder command (chance to Paralyze targets).',
    bestSource: 'Selepation Cave (Cycles 1–3: dungeon chest or boss reward sets).',
  },
  {
    id: 'art-04',
    name: 'Cure Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent Cure command for reliable healing and solo Haste (Life→Cure→Cure) fusion.',
    bestSource: 'Conall Curach (Cycles 1–3: dungeon chest or boss reward sets; also Miasma Pit chest in Remastered).',
  },
  {
    id: 'art-05',
    name: 'Life Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent Life (Raise) command; mandatory solo enabler for Holy, Slow, Haste, and Stop.',
    bestSource: 'Conall Curach (Cycle 3 top boss reward set, 301+ solo; also Foggy Swamp chest in Remastered).',
  },
  {
    id: 'art-06',
    name: 'Gravity Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent 1-slot Gravity (grounds flyers; deals 50%/25%/10% HP damage by resistance).',
    bestSource: 'Moonlit Desert (Area 1 west cave chest) or Misty Mount Kilanda (Area 1 west-spur chest) — chance-based Hard Mode dungeon Artifact chest pickup, NOT a guaranteed boss clear drop.',
    editionOnly: 'remastered',
  },
  {
    id: 'art-07',
    name: 'Holy Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent 1-slot Holy (instantly exposes ghosts, Lich, and Testament without fusing).',
    bestSource: 'Foggy Swamp (Area 2 first left-fork chest) or Miasma Pit (Area 2 east catwalk chest) — chance-based Hard Mode dungeon Artifact chest pickup, NOT a guaranteed boss clear drop.',
    editionOnly: 'remastered',
  },
  {
    id: 'art-08',
    name: 'Meteor Ring',
    category: 'Ring',
    effect: 'MAG +1 · Permanent 1-slot Meteor (the ONLY way to cast Meteor in FFCC; not a Spell Fusion).',
    bestSource: 'Rainy Ruins (boss reward Table D after high-score clears — not in dungeon chests; higher Bonus Points improve your odds, though Table D is not guaranteed).',
    editionOnly: 'remastered',
  },

  // 4 Command Slot Pockets
  {
    id: 'art-09',
    name: 'Moogle Pocket',
    category: 'Pocket',
    effect: '+1 Command Slot (expands Command Ring from 4 toward max 8 slots).',
    bestSource: 'River Belle Path (Cycle 1–3), Mushroom Forest, Goblin Wall, Mine of Cathuriges, Tida.',
  },
  {
    id: 'art-10',
    name: 'Chocobo Pocket',
    category: 'Pocket',
    effect: '+1 Command Slot (toward max 8 Command Slots).',
    bestSource: 'Tida, Moschet Manor, Selepation Cave (Cycle 1), Daemon’s Court.',
  },
  {
    id: 'art-11',
    name: 'Gobbie Pocket',
    category: 'Pocket',
    effect: '+1 Command Slot (toward max 8 Command Slots).',
    bestSource: 'Lynari Desert, Rebena Te Ra, or Conall Curach.',
  },
  {
    id: 'art-12',
    name: 'Ultimate Pocket',
    category: 'Pocket',
    effect: '+1 Command Slot (completes the 8-Slot Command Ring cap).',
    bestSource: 'Mine of Cathuriges Cycle 3 boss, top bonus-point bracket (146+ solo).',
  },

  // 4 Heart Pendants
  {
    id: 'art-13',
    name: 'Earth Pendant',
    category: 'Heart Pendant',
    effect: '+1 Max Heart (from 8 base Hearts toward 12-Heart cap).',
    bestSource: 'Mushroom Forest (early Cycle 1), River Belle Path (Cycle 2–3), Goblin Wall, Cathuriges, Moschet Manor.',
  },
  {
    id: 'art-14',
    name: 'Moon Pendant',
    category: 'Heart Pendant',
    effect: '+1 Max Heart (toward 12-Heart cap).',
    bestSource: 'Tida, Goblin Wall (Cycle 2–3), Selepation Cave, Daemon’s Court.',
  },
  {
    id: 'art-15',
    name: 'Star Pendant',
    category: 'Heart Pendant',
    effect: '+1 Max Heart (toward 12-Heart cap).',
    bestSource: 'Veo Lu Sluice, Mount Kilanda, Conall Curach (Cycle 1–2).',
  },
  {
    id: 'art-16',
    name: 'Sun Pendant',
    category: 'Heart Pendant',
    effect: '+1 Max Heart (completes the 12-Heart cap).',
    bestSource: 'Lynari Desert (Cycle 3 top boss reward set, 226+ solo; also Misty Mount Kilanda chest in Remastered).',
  },

  // 3 Remastered Top-Stat Artifacts
  {
    id: 'art-17',
    name: 'Futsu no Mitama',
    category: 'Top Stat',
    effect: 'STR +7 · Highest single Strength Artifact; raises permanent STR Artifact cap from +50 to +57.',
    bestSource: 'Foggy Swamp (Area 2 long southern reed-path chest) — chance-based Hard Mode dungeon Artifact chest pickup, NOT a boss completion scroll.',
    editionOnly: 'remastered',
  },
  {
    id: 'art-18',
    name: 'Royal Crown',
    category: 'Top Stat',
    effect: 'DEF +3 · Raises permanent Defense Artifact cap from +35 to +38.',
    bestSource: 'Misty Mount Kilanda (Area 2 northeast chest by the eastern boss entrance) — chance-based Hard Mode dungeon Artifact chest pickup, NOT a boss completion scroll.',
    editionOnly: 'remastered',
  },
  {
    id: 'art-19',
    name: 'Stardust Rod',
    category: 'Top Stat',
    effect: 'MAG +4 · Together with the 3 new Rings, raises permanent Magic Artifact cap from +82 to +89.',
    bestSource: 'Miasma Pit (Area 3 final-platform east spur chest) — chance-based Hard Mode dungeon Artifact chest pickup, NOT a boss completion scroll.',
    editionOnly: 'remastered',
  },
];

export const ARTIFACT_TOTALS_AND_CAPS = {
  gcnTotal: 73,
  remasteredTotal: 79,
  gcnBreakdown: '23 STR · 15 DEF · 22 MAG · 4 Pockets · 5 Rings · 4 Heart Pendants',
  remasteredBreakdown: '24 STR · 16 DEF · 23 MAG · 4 Pockets · 8 Rings · 4 Heart Pendants',
  remasteredAdditions: [
    'Futsu no Mitama (STR +7)',
    'Royal Crown (DEF +3)',
    'Stardust Rod (MAG +4)',
    'Gravity Ring (MAG +1, Gravity)',
    'Holy Ring (MAG +1, Holy)',
    'Meteor Ring (MAG +1, Meteor)',
  ],
  caps: [
    { stat: 'Strength (STR)', gcnMax: '+50', remasteredMax: '+57', note: 'Plus tribe base STR & equipped weapon.' },
    { stat: 'Defense (DEF)', gcnMax: '+35', remasteredMax: '+38', note: 'Plus tribe base DEF & equipped armor.' },
    { stat: 'Magic (MAG)', gcnMax: '+82', remasteredMax: '+89', note: 'Includes +1 MAG from each Ring (5 GC / 8 Remastered).' },
    { stat: 'Hearts (HP)', gcnMax: '12 Hearts (+4)', remasteredMax: '12 Hearts (+4)', note: 'All 4 tribes start with 8 Hearts.' },
    { stat: 'Command Slots', gcnMax: '8 Slots (+4)', remasteredMax: '8 Slots (+4)', note: 'All characters start with 4 Slots.' },
  ],
  forceRingCorrection:
    'Note: Force Ring (from the Ring of Invincibility scroll) is not a dungeon Artifact. You receive its one-per-save scroll from your Tipa Alchemist father at Rank 11 (Year 12 at the earliest), then craft it at a Lv. 3 Tailor with Orichalcum and a Dark Sphere from a Lv. 3 Merchant.',
  bonusSetMatrix: [
    { cycle: 'Cycle 1', lowest: 'Set 1 (0+)', second: 'Set 2 (95+)', third: 'Set 3 (119+)', top: 'Set 4 (149+)' },
    { cycle: 'Cycle 2', lowest: 'Set 3 (0+)', second: 'Set 4 (95+)', third: 'Set 5 (119+)', top: 'Set 6 (149+)' },
    { cycle: 'Cycle 3+', lowest: 'Set 5 (0+)', second: 'Set 6 (95+)', third: 'Set 7 (119+)', top: 'Set 8 (149+)' },
  ],
  bonusPointNote:
    'Meeting a Bonus Point bracket makes that Set ELIGIBLE—it does not guarantee it over lower eligible Sets. Solo River Belle Path uses 0 / 95 / 119 / 149+; top rare Cycle 3 targets scale higher (Ultimate Pocket 146+, Aegis 161+, Ribbon 233+, Ring of Protection 247+, Tome of Ultima 302+).',
};

export const SPELL_FUSION_CORRECTIONS: string[] = [
  'Command Ring order is strict in Solo play: Element → Life = Holy, whereas Life → Element = Slow!',
  'Barrier and Quake do NOT exist as Spell Fusions in FFCC / FFCC Remastered (they belong to spin-off titles).',
  'Meteor is NOT a Spell Fusion—it is cast exclusively with the Remastered Meteor Ring from Rainy Ruins.',
  'Solo cannot fuse Curaga, Clearaga, Full-Life (Arise), Holyra, Hastega, Slowga, Gravira, or Graviga—those require Multiplayer overlapping rings.',
];

export const SOLO_SPELL_FUSIONS: SpellFusionEntry[] = [
  {
    id: 'sf-01',
    spell: 'Fira / Blizzara / Thundara',
    mode: 'Solo Command Ring',
    combination: 'Fire×2 · Blizzard×2 · Thunder×2',
    effectAndTip: 'Mid-tier elemental blast. Fire burns/lowers DEF (speeds foe); Blizzard Freezes (next hit deals 2×); Thunder can Paralyze.',
  },
  {
    id: 'sf-02',
    spell: 'Firaga / Blizzaga / Thundaga',
    mode: 'Solo Command Ring',
    combination: 'Fire×3 · Blizzard×3 · Thunder×3',
    effectAndTip: 'Heavy single-player elemental blast; pairs great with a Yuke’s fast casting and +10 range.',
  },
  {
    id: 'sf-03',
    spell: 'Gravity',
    mode: 'Solo Command Ring',
    combination: 'Two different elements (Fire+Blizzard, Blizzard+Thunder, or Fire+Thunder)',
    effectAndTip: 'Grounds flying foes and deals percentage HP damage (50% / 25% / 10% by resistance). Required for Lynari Step 2.',
  },
  {
    id: 'sf-04',
    spell: 'Holy',
    mode: 'Solo Command Ring',
    combination: 'Element → Life (Element FIRST, Life SECOND!)',
    effectAndTip: 'Makes ghosts, Lich, Dragon Zombie, and other ghostly bosses solid so your attacks can hit them. Required for Lynari Step 5.',
  },
  {
    id: 'sf-05',
    spell: 'Slow',
    mode: 'Solo Command Ring',
    combination: 'Life → Element (Life FIRST, Element SECOND!)',
    effectAndTip: 'Reduces enemy movement and attack speed; reverse the order if you want Holy instead!',
  },
  {
    id: 'sf-06',
    spell: 'Haste',
    mode: 'Solo Command Ring',
    combination: 'Life → Cure → Cure',
    effectAndTip: 'Boosts movement speed by 1.5× and accelerates Focus Attack and spell charge speed.',
  },
  {
    id: 'sf-07',
    spell: 'Stop',
    mode: 'Solo Command Ring',
    combination: 'Life → Element 1 → Element 2 (two different elements)',
    effectAndTip: 'Freezes susceptible enemies completely in time for safe burst windows.',
  },
  {
    id: 'sf-08',
    spell: 'Flamestrike / Icestrike / Thunderstrike',
    mode: 'Solo Command Ring',
    combination: 'Fire / Blizzard / Thunder + unequipped weapon',
    effectAndTip: 'Replaces your Focus Attack with an elemental melee strike—essential for Lilty and Selkie physical builds.',
  },
];

export const FUSION_TIMING_LEGEND: { type: string; window: string }[] = [
  { type: 'Type A', window: 'All followers release within ~0.33s of the initiator.' },
  { type: 'Type B', window: 'Followers release ~0.33–0.66s after the initiator.' },
  { type: 'Type C', window: '2nd caster immediate (~0.0–0.33s); 3rd releases ~0.33–0.66s later.' },
  { type: 'Type D', window: 'Staged late chain: ~0.66–1.33s, 1.33–2.0s, then 2.0–2.66s.' },
  { type: 'Type E', window: '2nd releases ~0.33–0.66s; 3rd releases ~0.66–1.0s.' },
];

export const MULTIPLAYER_SPELL_FUSIONS: SpellFusionEntry[] = [
  {
    id: 'mf-01',
    spell: 'Fira / Blizzara / Thundara (+1 / +2)',
    mode: 'Multiplayer Only',
    combination: '2–4× Same Element (Type A — early release within ~0.33s)',
    effectAndTip: '3 or 4 overlapping identical elements scale up to -ra+1 and -ra+2 wide-area power.',
  },
  {
    id: 'mf-02',
    spell: 'Firaga / Blizzaga / Thundaga (+1 / +2)',
    mode: 'Multiplayer Only',
    combination: '2–4× Same Element (Type D — staged late release 0.66–2.66s)',
    effectAndTip: 'Wait for the late chain timing instead of releasing early to upgrade -ra into -ga (+1/+2).',
  },
  {
    id: 'mf-03',
    spell: 'Curaga',
    mode: 'Multiplayer Only',
    combination: 'Cure + Cure (Type A — within ~0.33s)',
    effectAndTip: 'Full-party heavy healing burst; cannot be fused solo.',
  },
  {
    id: 'mf-04',
    spell: 'Clearaga',
    mode: 'Multiplayer Only',
    combination: 'Clear + Clear (Type A — within ~0.33s)',
    effectAndTip: 'Wide-radius status cleanse for all party members; multiplayer-exclusive.',
  },
  {
    id: 'mf-05',
    spell: 'Full-Life (Arise)',
    mode: 'Multiplayer Only',
    combination: 'Life + Life (Type E — staggered 0.33–0.66s)',
    effectAndTip: 'Revives fallen allies at full Hearts; requires staggered Life release.',
  },
  {
    id: 'mf-06',
    spell: 'Holyra (+1)',
    mode: 'Multiplayer Only',
    combination: 'Element + Life×2 (or Life×3 for +1) (Type C)',
    effectAndTip: 'Stronger Holy blast that clears waves of ghostly enemies in Rainy Ruins and The Goblin Festival.',
  },
  {
    id: 'mf-07',
    spell: 'Gravity',
    mode: 'Multiplayer Only',
    combination: '2 Different Elements (Type A — within ~0.33s)',
    effectAndTip: 'Fast co-op flyer grounding without burning solo Command Ring slots.',
  },
  {
    id: 'mf-08',
    spell: 'Gravira',
    mode: 'Multiplayer Only',
    combination: 'Fire + Blizzard + Thunder (Type C — 2nd immediate, 3rd at 0.33–0.66s)',
    effectAndTip: 'Upgraded multi-target Gravity crush; watch the Type C stagger so it does not trigger Graviga instead.',
  },
  {
    id: 'mf-09',
    spell: 'Graviga',
    mode: 'Multiplayer Only',
    combination: 'Fire + Blizzard + Thunder (Type A — all within ~0.33s)',
    effectAndTip: 'Simultaneous tri-elemental release for maximum gravity crush across the arena.',
  },
  {
    id: 'mf-10',
    spell: 'Haste',
    mode: 'Multiplayer Only',
    combination: 'Life + Cure + Cure (Type B — followers at 0.33–0.66s)',
    effectAndTip: 'Party-wide 1.5× speed and charge-rate boost.',
  },
  {
    id: 'mf-11',
    spell: 'Hastega',
    mode: 'Multiplayer Only',
    combination: 'Life + Cure×3 (Type B — followers at 0.33–0.66s)',
    effectAndTip: 'Extended wide-area Haste for 4-player squads.',
  },
  {
    id: 'mf-12',
    spell: 'Slow / Slowga',
    mode: 'Multiplayer Only',
    combination: 'Life + 1 Element (Slow) or Life + 2 Different Elements (Slowga) (Type B)',
    effectAndTip: 'Slows enemies in an area; keep Type B timing (Type E produces Stop instead).',
  },
  {
    id: 'mf-13',
    spell: 'Stop',
    mode: 'Multiplayer Only',
    combination: 'Life + 2 Different Elements (Type E — 2nd at 0.33–0.66s, 3rd at 0.66–1.0s)',
    effectAndTip: 'Halts dangerous Hard Mode adds and bosses briefly for synchronized burst phases.',
  },
];
