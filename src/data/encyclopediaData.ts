import type { BestiaryEntry, CaravanEventChain } from '../types/guide';

export const BESTIARY_ENTRIES: BestiaryEntry[] = [
  // 14 Base Dungeon Bosses
  {
    id: 'boss-01',
    name: 'Giant Crab',
    category: 'Base Dungeon Boss',
    dungeon: 'River Belle Path (Year 1)',
    weaknessAndSpell: 'Thunder / Fire · Bring Thundara or Fira + Cure',
    keyAttacks: 'Pincer Slam, Forward Shell Charge, Bubble Beam, Mu adds.',
    tactics:
      'Clear surrounding Mu first, bait Bubble Beam to attack from the flank, and block or sidestep the horizontal Shell Charge.',
  },
  {
    id: 'boss-02',
    name: 'Malboro',
    category: 'Base Dungeon Boss',
    dungeon: 'Mushroom Forest (Year 1)',
    weaknessAndSpell: 'Fire · Bring Fira / Flamestrike + Clear',
    keyAttacks: 'Bad Breath (Poison/Slow/Confusion cone), Tentacle Whip, Lunge Bite.',
    tactics:
      'Circle behind Malboro whenever it inhales for Bad Breath, cleanse ailments immediately with Clear, and exploit its Fire weakness.',
  },
  {
    id: 'boss-03',
    name: 'Orc King',
    category: 'Base Dungeon Boss',
    dungeon: 'Mine of Cathuriges (Year 1)',
    weaknessAndSpell: 'Blizzard (Freeze) / Thunder · Bring Blizzara or Thundara',
    keyAttacks: 'Royal Cleave, Flail Spin, Leaping Smash, Orc reinforcements.',
    tactics:
      'Thin out Orc adds for spare Magicite, dodge his heavy overhead smash, and punish recovery frames with Blizzara + Focus Attacks.',
  },
  {
    id: 'boss-04',
    name: 'Goblin King',
    category: 'Base Dungeon Boss',
    dungeon: 'Goblin Wall (Year 2)',
    weaknessAndSpell: 'Physical Focus / Gravity · Bring Haste & Cure',
    keyAttacks: 'Instant Teleport, Fire/Blizzard/Thunder spells, Slow, Goblin Mage summons.',
    tactics:
      'Use quick Focus Attacks or short casts before he teleports away; drop Goblin Mage adds quickly and keep the Chalice centered.',
  },
  {
    id: 'boss-05',
    name: 'Armstrong',
    category: 'Base Dungeon Boss',
    dungeon: 'Tida (Year 2)',
    weaknessAndSpell: 'Fire · Bring Fira / Firaga / Flamestrike',
    keyAttacks: 'Vine Lash, Seed Barrage, Sweeping Root Slam, Flame Breath.',
    tactics:
      'Keep Mog’s fur Long for Tida’s cold ruins; burn Armstrong aggressively with Fire spells while circling behind its trunk during Flame Breath.',
  },
  {
    id: 'boss-06',
    name: 'Gigas Lord & Maggie',
    category: 'Base Dungeon Boss',
    dungeon: 'Moschet Manor (Year 2)',
    weaknessAndSpell: 'Holy (for Ghost adds) / Gravity / Blizzara',
    keyAttacks: 'Gigas Spinning Hammer & Heavy Stomp; Maggie’s Curaga, Fira, Blizzara & Tonberry adds.',
    tactics:
      'Focus Maggie down first to stop boss healing and elemental cross-fire, then bait Gigas Lord’s slow slams and punish cleanly.',
  },
  {
    id: 'boss-07',
    name: 'Golem',
    category: 'Base Dungeon Boss',
    dungeon: 'Veo Lu Sluice (Year 2)',
    weaknessAndSpell: 'Thunder / Gravity · Bring Thundara & Cure',
    keyAttacks: 'Rocket Fist, Sweeping Laser Beam, Tremor Stomp, Frontal Guard.',
    tactics:
      'Sidestep Rocket Fist, circle behind its back (or Yuke-vanish) during Sweeping Laser, and use Thunder to disrupt its guard.',
  },
  {
    id: 'boss-08',
    name: 'Cave Worm',
    category: 'Base Dungeon Boss',
    dungeon: 'Selepation Cave (Year 3)',
    weaknessAndSpell: 'Blizzard (Freeze 2×) / Slow (Life→Element)',
    keyAttacks: 'Burrow Ambush, Sand Vortex Suction, Stone/Poison Spit, Tail Whip.',
    tactics:
      'Sprint outward during Sand Vortex suction, strafe perpendicular to moving burrow dust, and Freeze immediately upon resurfacing for 2× burst.',
  },
  {
    id: 'boss-09',
    name: 'Lizardman King',
    category: 'Base Dungeon Boss',
    dungeon: 'Daemon’s Court (Year 3)',
    weaknessAndSpell: 'Blizzard / Gravity · Bring Blizzara & Haste',
    keyAttacks: 'Wide Sword Cleave, Leaping Overhead Slam, Flame Breath, Lizardman adds.',
    tactics:
      'Clear Lizardman guards first, bait the horizontal combo arc, and counter with Blizzara Freeze into heavy Focus Attacks.',
  },
  {
    id: 'boss-10',
    name: 'Iron Giant',
    category: 'Base Dungeon Boss',
    dungeon: 'Mount Kilanda (Year 4)',
    weaknessAndSpell: 'Blizzard / Thunder / Slow (Life→Element)',
    keyAttacks: 'Colossal Sword Sweep, Overhead Cleave, Flame Pillar, Shield Bash, Bomb adds.',
    tactics:
      'Trim Mog’s fur Short for the volcano; apply Slow to widen punish windows behind his legs and clear Bombs before self-destruct.',
  },
  {
    id: 'boss-11',
    name: 'Dragon Zombie',
    category: 'Base Dungeon Boss',
    dungeon: 'Conall Curach (Year 4)',
    weaknessAndSpell: 'Mandatory Holy (Element→Life) + Fire / Fira',
    keyAttacks: 'Bio/Poison Breath, Cursed Bite, Tail Sweep, Undead Incorporeal Phase.',
    tactics:
      'Cast Holy (Element first, then Life) whenever it turns spectral, flank to dodge Bio Breath, and keep Clear slotted for Poison.',
  },
  {
    id: 'boss-12',
    name: 'Lich',
    category: 'Base Dungeon Boss',
    dungeon: 'Rebena Te Ra (Year 4)',
    weaknessAndSpell: 'Mandatory Holy (Element→Life) + Firaga + Cure',
    keyAttacks: 'Spectral Invulnerability, Teleporting -ga Spells, Graviga/Curse, Skeleton spawns.',
    tactics:
      'Lich ignores normal hits while ghostly—break its immunity with Holy (Element→Life), burst while solid, and dodge post-teleport Graviga.',
  },
  {
    id: 'boss-13',
    name: 'Antlion',
    category: 'Base Dungeon Boss',
    dungeon: 'Lynari Desert (Year 5+)',
    weaknessAndSpell: 'Blizzard (Freeze 2×) + Haste (Life→Cure→Cure)',
    keyAttacks: 'Quicksand Funnel Pull, Pincer Crush, Burrow Eruption, Scorpion adds.',
    tactics:
      'Trim Mog’s fur Short for desert heat; run out of the sand funnel, clear Poison Scorpions, and Freeze Antlion between burrows.',
  },
  {
    id: 'boss-14',
    name: 'Meteor Parasite',
    spoilerAlias: 'Endgame Boss',
    category: 'Base Dungeon Boss',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]] (Year 5+)',
    weaknessAndSpell: 'Firaga / Blizzaga / Focus Attacks + Haste & Cure Ring',
    keyAttacks: 'Gravity Shell, Rapid Shell Spin, Sweeping Core Laser, Tentacle Slam.',
    tactics:
      'Avoid the sweeping laser and spinning shell, destroy or sidestep tentacles, and unload Focus Attacks and -ga spells whenever its outer shell opens to expose the core.',
  },

  // 2 Final Bosses
  {
    id: 'boss-15',
    name: 'Raem',
    spoilerAlias: 'True Final Boss',
    category: 'Final Boss',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (Year 5+)',
    weaknessAndSpell: 'Haste (Life→Cure→Cure) · Cure Ring · Holy / -ga Spells',
    keyAttacks:
      'Light Pillars, Memory Drain Beams, Teleport Slash, and [[SPOILER:Final Avatar|Mio]]-assisted energy volleys.',
    tactics:
      'Mog cannot enter [[SPOILER:Final Arena|Nest of Memories]]—rely on permanent Rings or dropped Memory Magicite. Keep moving across beam telegraphs and punish right after each teleport recovery.',
  },
  {
    id: 'boss-16',
    name: 'Memiroa',
    spoilerAlias: 'Final Phase',
    category: 'Final Boss',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (Year 5+)',
    weaknessAndSpell: 'Cure Ring · Haste · High-DEF / Status-Resist Gear · Focus Bursts',
    keyAttacks: 'Dark-Light Arena Storms, Status Waves, Sweeping Core Beams, Teleport Strikes.',
    tactics:
      'Heal immediately after every arena-wide storm, stack Phoenix Downs and Ribbon/Force Ring if available, and channel full Focus Attack or -ga bursts during open-core phases.',
  },

  // 13 Remastered Hard Mode Bosses
  {
    id: 'boss-17',
    name: 'Giant Crab (Hard Mode)',
    category: 'Hard Mode Boss',
    dungeon: 'Falling Leaves Path (Postgame)',
    weaknessAndSpell: 'Thundara / Thundaga · Haste · Cure Ring',
    keyAttacks: 'High-speed Shell Charge chains, Wide Bubble Volley, Heavy Pincer Crush.',
    tactics:
      'Respect the much faster Charge startup; guard or backflip laterally and counter-attack from the rear claws.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-18',
    name: 'Great Malboro',
    category: 'Hard Mode Boss',
    dungeon: 'Toadstool Forest (Postgame)',
    weaknessAndSpell: 'Firaga / Fire Ring + Clear + Status-Resist Accessories',
    keyAttacks: 'Upgraded Bad Breath (multi-ailment), Red-Mushroom Buffed Strikes, Heavy Tentacle Sweep.',
    tactics:
      'Equip ailment resistance, stay off its frontal cone at all times, and burn it down with Firaga and Flame-infused Focus Attacks.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-19',
    name: 'Orc Lord',
    category: 'Hard Mode Boss',
    dungeon: 'Miasma Pit (Postgame)',
    weaknessAndSpell: 'Blizzaga / Holy Ring (optional) + Anti-Stone Gear',
    keyAttacks: 'Massive Royal Cleave, Shockwave Leap, Reinforced High-Difficulty Orc waves.',
    tactics:
      'Clear Cockatrices en route with anti-Stone gear; in the arena, prioritize add control and Freeze Orc Lord during slam recovery.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-20',
    name: 'Goblin Lord',
    category: 'Hard Mode Boss',
    dungeon: 'The Goblin Festival (Postgame)',
    weaknessAndSpell: 'Holy Ring (for Ghost waves) + Haste + Fast Focus Attacks',
    keyAttacks: 'Rapid Teleport Chain, -ga Elemental Barrages, Spectral Ghost & Mage spawns.',
    tactics:
      'Bring Holy Ring to erase Ghost waves instantly, chase Goblin Lord under Haste, and maximize Bonus Points for the 7 Goblin Festival Mimic Crystals.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-21',
    name: 'Rottenheim',
    category: 'Hard Mode Boss',
    dungeon: 'Oblivion Village (Postgame)',
    weaknessAndSpell: 'Firaga / Fire Ring + Cure Ring + Long Fur on Mog',
    keyAttacks: 'Extended Vine Barrage, Rapid Seed Storm, Wide Flame Breath, Poison spores.',
    tactics:
      'Maintain constant lateral movement around its trunk and chain Fire bursts between Vine Lashes.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-22',
    name: 'Jack Moschet & Maggie',
    category: 'Hard Mode Boss',
    dungeon: 'Dinner Party (Postgame)',
    weaknessAndSpell: 'Gravity Ring / Blizzaga + Holy Ring (crowd stun)',
    keyAttacks: 'Unkillable Maggie support spells, Respawning Ghost Tonberries, Jack’s Hammer Shockwaves.',
    tactics:
      'Maggie and the Ghost Tonberries CANNOT be permanently defeated here—kite them cleanly and focus 100% of your burst damage onto Jack Moschet.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-23',
    name: 'Ice Golem',
    category: 'Hard Mode Boss',
    dungeon: 'Frozen Sluice (Postgame)',
    weaknessAndSpell: 'Firaga / Fire Ring + Thundaga + Long Fur on Mog',
    keyAttacks: 'Frost Rocket Fist, Cryo Sweeping Beam, Freeze Stomp, Heavy Frontal Guard.',
    tactics:
      'Use Fire to melt dungeon ice walls and burn through Ice Golem’s high DEF; vanish or flank tightly during its Cryo Beam.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-24',
    name: 'Abyss Worm',
    category: 'Hard Mode Boss',
    dungeon: 'Pale Cave (Postgame)',
    weaknessAndSpell: 'Blizzaga (Freeze 2×) + Anti-Thunder / Anti-Stone Gear',
    keyAttacks: 'High-pull Vortex Suction, Rapid Burrow Chains, Thunder/Stone Breath.',
    tactics:
      'Keep Haste active to escape Abyss Worm’s stronger Vortex pull and punish every resurfacing with Blizzaga Freeze.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-25',
    name: 'Lizard Queen',
    category: 'Hard Mode Boss',
    dungeon: 'Afternoon Fort (Postgame)',
    weaknessAndSpell: 'Blizzaga / Gravity Ring + Cure Ring',
    keyAttacks: 'High-speed Cleave Combos, Flame Breath Sweep, Heavy Leap Slam, Elite Lizard adds.',
    tactics:
      'Farm Afternoon Fort early for Cursed Robe/Guard (enables Heretical anti-Stone gear); keep adds thinned and punish post-leap openings.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-26',
    name: 'Red Giant',
    category: 'Hard Mode Boss',
    dungeon: 'Misty Mount Kilanda (Postgame)',
    weaknessAndSpell: 'Blizzaga + Slow + Short Fur on Mog',
    keyAttacks: 'Colossal Flame Cleave, Reinforced Sword Strikes (if goblins reach boss), Shield Charge.',
    tactics:
      'Intercept all three sword-carrying goblins in the dungeon before entering the arena so Red Giant is not reinforced; slow him and stay behind his knees.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-27',
    name: 'Green Dragon',
    category: 'Hard Mode Boss',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Holy Ring + Firaga + Anti-Poison / Anti-Fire Gear',
    keyAttacks: 'Venom & Flame Breath sweeps, Spectral Undead shifts, Heavy Tail Slam.',
    tactics:
      'Drop its ghostly immunity with Holy, stay clear of its front breath arcs, and farm Foggy Swamp for Futsu no Mitama (+7 STR), Holy Ring, and Selkie Ultimate scrolls.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-28',
    name: 'Antlion (Hard Mode)',
    category: 'Hard Mode Boss',
    dungeon: 'Moonlit Desert (Postgame)',
    weaknessAndSpell: 'Blizzaga (Freeze 2×) + Haste + Short Fur on Mog',
    keyAttacks: 'Massive Quicksand Pull, Rapid Burrow Ambush, High-damage Pincer Crush, Cactuar/Scorpion adds.',
    tactics:
      'Clear Cactuar waves to uncover the boss, maintain Haste against the stronger quicksand pull, and farm here for Gravity Ring and Lilty Ultimate scrolls.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-29',
    name: 'Testament',
    category: 'Hard Mode Boss',
    dungeon: 'Rainy Ruins (Postgame)',
    weaknessAndSpell: 'Mandatory Holy Ring (or Element→Life) + Cure Ring + Haste + Heretical / Ribbon Gear',
    keyAttacks: 'Rapid Spectral Phase Shifts, Graviga, Stop/Curse Storms, Multi-Elemental Beams, Reanimated Guardians.',
    tactics:
      'FFCC Remastered’s ultimate superboss (unlocks Caravan of Great Might). Keep Holy Ring ready to break spectral immunity instantly, wear anti-Stone/Curse gear, and maximize Bonus Points for Meteor Ring and 7 Rainy Ruins Memory Crystals.',
    editionOnly: 'remastered',
  },
];

export const CARAVAN_EVENT_CHAINS: CaravanEventChain[] = [
  {
    id: 'ev-missing-princess',
    title: 'The Missing Princess (15-Step Chain · 100,000 Gil)',
    trophyLinked: 'A Princess’s Gratitude (Silver)',
    scheduleAndTrigger:
      'Multi-year town & field chain involving Knocfelna and “???” across Alfitaria, Marr’s Pass (must visit on an ODD calendar year!), Jegon River, Fields of Fum, Leuda, and Alfitaria.',
    stepsSummary:
      'Trigger the opening abduction rumors in Alfitaria, track Knocfelna’s caravan to Marr’s Pass on an odd year, follow leads across Jegon River, Fields of Fum, and Leuda, then return to Alfitaria for the royal resolution and a 100,000 Gil reward.',
    missableNote:
      'Not permanently missable—if you miss the Marr’s Pass odd-year step, wait for the next odd calendar year (Years 3, 5, 7, 9, etc.) and continue.',
  },
  {
    id: 'ev-gurdy',
    title: 'Gurdy the Swindler (5-Event Chain · Unknown Element Clues)',
    trophyLinked: 'Desert’s Poem (Bronze)',
    scheduleAndTrigger:
      '5 sequential random Field Events starting around Marr’s Pass; Gurdy’s verses hint at Lynari Desert’s 5-spell Unknown Element puzzle.',
    stepsSummary:
      'Watch Gurdy’s first 4 road encounters as your caravan travels across regions. From Year 7 onward, carry a Striped Apple in your inventory to trigger and complete the 5th rescue event.',
    missableNote:
      'Requires carrying a Striped Apple in Year 7+ for Event #5; cannot be permanently locked out.',
  },
  {
    id: 'ev-black-knight',
    title: 'The Black Knight (6-Event Chain)',
    trophyLinked: 'His Memories (Bronze)',
    scheduleAndTrigger:
      '6 sequential random Field Events unlocked across rough Year 1–6 / Myrrh drop milestones (~1, 4, 7, 10, 13, 16 Myrrh collected).',
    stepsSummary:
      'Encounter the wandering Black Knight on world-map roads six times in order, gradually piecing together fragmented recollections tied to [[SPOILER:Black Knight’s Past|Leon Esla]].',
    missableNote:
      'Clarification: NOT an early Year-1 missable equipment opportunity! The 6 events play strictly in order as you travel and remain completable in late years / postgame.',
  },
  {
    id: 'ev-de-nam',
    title: 'De Nam’s Letters & Conall Curach Epilogue',
    scheduleAndTrigger:
      'Multi-year family/traveler correspondence chain; De Nam only keeps sending letters if your caravan sends replies back.',
    stepsSummary:
      'Reply consistently to De Nam’s letters over the years; your chosen reply tone alters his final message and shapes his concluding Conall Curach encounter ([[SPOILER:narrative epilogue item|Worn Bandanna]]).',
    missableNote:
      'Reply tone creates a permanent narrative branch, but De Nam’s chain is NOT tied to any PS4 trophy or Artifact lockout.',
  },
];
