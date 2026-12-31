import type { BestiaryEntry, CaravanEventChain } from '../types/guide';

export const BESTIARY_ENTRIES: BestiaryEntry[] = [
  // 14 Base Dungeon Bosses
  {
    id: 'boss-01',
    name: 'Giant Crab',
    category: 'Base Dungeon Boss',
    dungeon: 'River Belle Path (Year 1)',
    weaknessAndSpell: 'Fire (Fira) · Immune to Thunder · Bring Cure',
    keyAttacks: 'Claw swipes, leaping slam, Slow bubbles, Thunder/Thundara (Thundaga in Cycle 3), Reaver Mu add.',
    tactics:
      'Clear the Reaver Mu first, dodge Slow bubbles laterally, and flank during Thunder casts with Fira or Focus Attacks—never rely on Thunder against Giant Crab.',
  },
  {
    id: 'boss-02',
    name: 'Malboro',
    category: 'Base Dungeon Boss',
    dungeon: 'Mushroom Forest (Year 1)',
    weaknessAndSpell: 'Fire · Bring Fira / Flamestrike + Clear & Cure',
    keyAttacks: 'Bad Breath (Poison/Slow/Curse cone), Tentacles, Non-damaging Inhalation Pull, Hell Plant adds (Stone Plants + Blizzaga in Cycle 3).',
    tactics:
      'Burn Hell Plant adds immediately (use physical hits on Cycle 3 Stone Plants), strafe sideways out of Bad Breath, cleanse ailments with Clear, and attack freely during its harmless inhalation pull.',
  },
  {
    id: 'boss-03',
    name: 'Orc King',
    category: 'Base Dungeon Boss',
    dungeon: 'Mine of Cathuriges (Year 1)',
    weaknessAndSpell: 'Physical Focus Attacks + Blizzara (for Orc adds) + Cure',
    keyAttacks: 'Overhead blow, dizzying hammer spin, Fira spells, recurring Orc reinforcements, low-HP self-destruct glow.',
    tactics:
      'Thin out Orc reinforcements, wait out his spin until he gets dizzy or starts casting Fira, and back far away if he begins glowing to self-destruct.',
  },
  {
    id: 'boss-04',
    name: 'Goblin King',
    category: 'Base Dungeon Boss',
    dungeon: 'Goblin Wall (Year 2)',
    weaknessAndSpell: 'Quick Focus Attacks / Holy (Element→Life) + Cure & Clear',
    keyAttacks: 'Opening 2-key bone gate (4 Goblins), Teleport orb, Staff Swipe, Thunder/Thundara, Poison Cloud (Bio), Fira (Cycles 2–3).',
    tactics:
      'Defeat the opening Goblins to place 2 keys on the arena bone gate, then track his purple teleport orb to charge a Focus Attack where he reappears.',
  },
  {
    id: 'boss-05',
    name: 'Armstrong',
    category: 'Base Dungeon Boss',
    dungeon: 'Tida (Year 2)',
    weaknessAndSpell: 'Fire · Bring Fira / Firaga / Flamestrike + Cure',
    keyAttacks: 'Needle volleys, Ice Cannon, fast charges, and 2 Skeleton Mage adds.',
    tactics:
      'Keep Mog’s fur Long for Tida’s cold ruins; eliminate the 2 Skeleton Mages first, dodge off Armstrong’s front line, and punish cannon pauses with Fira/Firaga.',
  },
  {
    id: 'boss-06',
    name: 'Gigas Lord & Maggie',
    category: 'Base Dungeon Boss',
    dungeon: 'Moschet Manor (Year 2)',
    weaknessAndSpell: 'Fire (Fira) / Holy (Element→Life) / Focus Attacks · Resists Blizzard & Thunder',
    keyAttacks: 'Gigas Lord’s hammer strikes, jumping stomp, Ice Breath, Full Heal (with Maggie); Maggie’s Slowga (and Stop in later cycles).',
    tactics:
      'Triggers after clearing all 10 Tonberry Chefs; chase Maggie off with damage whenever she joins so she stops casting Slowga/Stop and healing Gigas Lord, then punish Gigas Lord’s Ice Breath.',
  },
  {
    id: 'boss-07',
    name: 'Golem',
    category: 'Base Dungeon Boss',
    dungeon: 'Veo Lu Sluice (Year 2)',
    weaknessAndSpell: 'Holy (Element→Life) / Ranged Focus Attacks · Resists Fire/Blizzard/Thunder · Fire for Water Flans',
    keyAttacks: 'Rocket Punches, close-range Slow Gas, Freezing Blue Laser, spinning Pink Laser (<50% HP), Cycle 3 whirlwind, Water Flan adds.',
    tactics:
      'Clear Water Flans first with Fire, stay at mid-range to avoid close Slow Gas, sidestep Rocket Punches, and retreat outside the spinning Pink Laser radius.',
  },
  {
    id: 'boss-08',
    name: 'Cave Worm',
    category: 'Base Dungeon Boss',
    dungeon: 'Selepation Cave (Year 3)',
    weaknessAndSpell: 'Focus Attacks / Fira / Holy · Immune to Blizzard · Blizzara for Electric Jellyfish adds only',
    keyAttacks: 'Stationary sand-breath sweep, harmless Vacuum Pull, Slow Bubble, close swipe, low-HP Jumping Shockwave, Electric Jellyfish adds.',
    tactics:
      'Kill Electric Jellyfish first with Blizzard (melee stuns you), embrace the harmless vacuum pull to unload Focus Attacks before backing off, and retreat to the far wall to heal safely.',
  },
  {
    id: 'boss-09',
    name: 'Lizardman King',
    category: 'Base Dungeon Boss',
    dungeon: 'Daemon’s Court (Year 3)',
    weaknessAndSpell: 'Holy (Element→Life) / Focus Attacks · Resists Fire/Blizzard/Thunder',
    keyAttacks: 'Mid-range thrust, close spin attack, ranged multi-shot volley, 2 Coeurls + 1 switch-tripping Lizardman Warrior.',
    tactics:
      'Defeat the 2 Coeurls first; consider leaving the Lizardman Warrior alive to trigger arena sawblade switches that also damage the King, and attack laterally with Holy or Focus Attacks.',
  },
  {
    id: 'boss-10',
    name: 'Iron Giant',
    category: 'Base Dungeon Boss',
    dungeon: 'Mount Kilanda (Year 4)',
    weaknessAndSpell: 'Holy (Element→Life) / Ranged Focus Attacks + Cure',
    keyAttacks: 'Horizontal slash, overhead cleave, ranged energy wave, spare-sword replacements (reduced by catching Area 2 Goblins), bare-handed tackle & Thunder shockwave (Graviga Cycle 2+), 2 Goblin Mages.',
    tactics:
      'Trim Mog’s fur Short; clear the 2 Goblin Mages, stay just outside horizontal slash reach, optionally vent steam from arena water jars/fire pits, and punish bare-handed tackles once his swords break.',
  },
  {
    id: 'boss-11',
    name: 'Dragon Zombie',
    category: 'Base Dungeon Boss',
    dungeon: 'Conall Curach (Year 4)',
    weaknessAndSpell: 'Mandatory Holy (Element→Life) + Cure & Clear',
    keyAttacks: 'Off-plank breath and sweeping line attacks, ghostly form (immune to normal attacks until hit with Holy), Stone Sahagin adds.',
    tactics:
      'Keep Stone Sahagins cleared with melee so the narrow planks stay safe, hit the ghostly dragon with Holy (Element first, then Life), and heal from the far end of a plank.',
  },
  {
    id: 'boss-12',
    name: 'Lich',
    category: 'Base Dungeon Boss',
    dungeon: 'Rebena Te Ra (Year 4)',
    weaknessAndSpell: 'Elemental Magic (for 2 shield orbs) + Mandatory Holy (Element→Life) + optional 1st-hit Gravity',
    keyAttacks: 'Dual-orb invulnerability shield, ghostly form, wide Electrical Storm halo, falling rock, Cycle 2+ knockdown waves, Skeleton adds.',
    tactics:
      'Kill the Skeleton, cast elemental spells on BOTH arena orbs to drop Lich’s shield (Holy cannot bypass the orb shield), then cast Holy to make Lich solid and retreat whenever its blue halo signals an electrical storm.',
  },
  {
    id: 'boss-13',
    name: 'Antlion',
    category: 'Base Dungeon Boss',
    dungeon: 'Lynari Desert (Year 5+)',
    weaknessAndSpell: 'Blizzara / Blizzaga / Focus Attacks + optional 1st-hit Gravity · Short Fur on Mog',
    keyAttacks: 'Heavy frontal pincers, petrifying sand breath, close pincer shockwave, low-HP twin blue lasers, Scorpion adds.',
    tactics:
      'Trim Mog’s fur Short; never stand in front of Antlion’s pincers or twin lasers—clear Poison Scorpions, attack from the sides/rear with Blizzaga or Focus Attacks, and back out of its pincer shockwave.',
  },
  {
    id: 'boss-14',
    name: 'Meteor Parasite',
    spoilerAlias: 'Endgame Boss',
    category: 'Base Dungeon Boss',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]] (Year 5+)',
    weaknessAndSpell: 'Fira/Firaga, Blizzara/Blizzaga, Thundaga, Ranged Focus Attacks + Cure, Clear & Phoenix Downs',
    keyAttacks: '3 Forms — Form 1: Ice/Fire Tentacles & close poison gas. Form 2: Pink Circle ground blasts & shell laser. Form 3: Tight Tentacles, Pink Circles & dense bullet spreads.',
    tactics:
      'Form 1: clear one Tentacle and strike the head from that safe flank. Form 2: stand between the two dirt mounds, sprint out of exploding pink circles, and hug the meteor rim during the shell laser. Form 3: clear one Tentacle, stick to 2-hit combos, and dodge pink circles and bullet sprays.',
  },

  // 2 Final Bosses
  {
    id: 'boss-15',
    name: 'Raem',
    spoilerAlias: 'True Final Boss',
    category: 'Final Boss',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (Year 5+)',
    weaknessAndSpell: 'Cure Ring + Food + 2–3 Phoenix Downs + Focus Attacks / -ga Spells (No Mog!)',
    keyAttacks: 'Blue (left) & Red (right) flank Minions, slow tracking elemental bubbles, wide Fire ground laser.',
    tactics:
      'Mog does not enter [[SPOILER:Final Arena|Nest of Memories]]; bring food and Phoenix Downs. Clear both initial Minions, then fight from one flank so only the nearer respawned Minion engages. Cut sharp angles past the slow bubbles and stay close to the boss to slip inside its ground laser.',
  },
  {
    id: 'boss-16',
    name: 'Memiroa',
    spoilerAlias: 'Final Phase',
    category: 'Final Boss',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (Year 5+)',
    weaknessAndSpell: 'Cast Cure on Memory Bubbles → ??? Magicite (Invincibility / instant -ga / Curaga) + Phoenix Downs',
    keyAttacks: 'Memory-devouring lower mouth, descending upper body with lethal laser beams and arena projectiles.',
    tactics:
      'Cast Cure on floating Memory Bubbles before the boss eats them to stock single-use ??? Magicite. Save it for the lowered upper body, stay close to avoid wide beams, and land the finishing blow when the boss falls.',
  },

  // 13 Remastered Hard Mode Bosses (Verified against amarise FAQ #80241 & Guide Strats)
  {
    id: 'boss-17',
    name: 'Giant Crab (Hard Mode)',
    category: 'Hard Mode Boss',
    dungeon: 'Falling Leaves Path (Postgame)',
    weaknessAndSpell: 'Fire (Fira/Firaga) · Immune to Thunder · Equip Thunder +2 (level) & Stop +2 (boss)',
    keyAttacks: 'Arena-wide Thundaga (<50% HP), Slow bubbles, Stop threats, Claw shield & slam.',
    tactics:
      'Wear Thunder +2 (and Stop +2 if available) so Thundaga cannot paralyze you; roast Giant Crab with Firaga and melee Focus Attacks rather than Thunder.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-18',
    name: 'Great Malboro',
    category: 'Hard Mode Boss',
    dungeon: 'Toadstool Forest (Postgame)',
    weaknessAndSpell: 'Fire (Fira/Firaga) · Equip Fire +2 (level) & Slow +2 (boss) + Clear',
    keyAttacks: '2 Ochu minions (Slow/Poison), harmless vacuum inhalation followed by ground spikes, noxious Bad Breath.',
    tactics:
      'Bring Fire +2 for the Lizardman/Fire Bomb trail and Slow +2 for Great Malboro; burn the 2 Ochu minions first, punish during the harmless vacuum pull, and strafe sideways before ground spikes erupt.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-19',
    name: 'Orc Lord',
    category: 'Hard Mode Boss',
    dungeon: 'Miasma Pit (Postgame)',
    weaknessAndSpell: 'Haste (Life→Cure→Cure) + Firaga/Blizzaga/Thundaga · Equip Poison +2 & Petrify +2',
    keyAttacks: 'Fast vertical axe swing, wide spin, Meteor casts at mid-range, Cockatrice & Orc waves, golden-sphere Self-Destruct at ~15–20% HP.',
    tactics:
      'Mandatory Petrify +2 (Heretical gear from Afternoon Fort) and Poison +2; fight at mid-range under Haste with -ga spells to bait Meteor casts, and sprint to the arena corners when Orc Lord glows gold to self-destruct.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-20',
    name: 'Goblin Lord',
    category: 'Hard Mode Boss',
    dungeon: 'The Goblin Festival (Postgame)',
    weaknessAndSpell: 'Holy (for opening 6 Shades) + Melee/Spells · Equip Curse +2 & Petrify +2 (boss; Poison +2 in level)',
    keyAttacks: 'Opening 6-Shade bone-gate barrier (2 keys), Petrifying melee staff strikes, Curse/Slow Shades, rapid purple-orb Teleport chains.',
    tactics:
      'With Curse +2 and Petrify +2 equipped, Goblin Lord’s staff melee deals no damage—hug him closely, ignore the two backline Shades after opening the gate, track his teleport orb, and repeat clears for the 7 random completion-pool Memory Crystals.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-21',
    name: 'Rottenheim',
    category: 'Hard Mode Boss',
    dungeon: 'Oblivion Village (Postgame)',
    weaknessAndSpell: 'Fire (Fira/Firaga) + Cure + Long Fur on Mog · Equip Ice +2 & Poison +2',
    keyAttacks: 'Instant close-range icy vortex, right-shoulder needle barrage, 2 respawning Carrion Worm adds (Paralyze/Poison).',
    tactics:
      'Equip Ice +2 and Poison +2 so Rottenheim’s icy vortex and Worm poison cannot lock you down; burn the 2 Carrion Worms first, sidestep the shoulder needle barrage, and chain Fira/Firaga.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-22',
    name: 'Jack Moschet & Maggie',
    category: 'Hard Mode Boss',
    dungeon: 'Dinner Party (Postgame)',
    weaknessAndSpell: 'Melee Focus Attacks / Combos (resists most magic; Holy usable) · Equip Curse +2 & Ice +2',
    keyAttacks: 'Unkillable Ghost Tonberries (Phase 1), Unkillable Maggie casting Curse & Holyga (Phase 2), Jack’s purple-ring Ground Pound & Ice Breath.',
    tactics:
      'Ghost Tonberries and Maggie CANNOT be killed—wear Curse +2 and Ice +2, sprint outside Jack’s purple Ground Pound ring, and unload melee Focus Attacks on Jack during his slow Ice Breath.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-23',
    name: 'Ice Golem',
    category: 'Hard Mode Boss',
    dungeon: 'Frozen Sluice (Postgame)',
    weaknessAndSpell: 'Fire (Fira/Firaga) · Equip Ice +2 (level) & Slow +2 (boss) · Long Fur on Mog',
    keyAttacks: '2 Red Gigas adds, wide Freezing Blue Laser, close Slow fumes & arm spin, straight-line Fist Missiles.',
    tactics:
      'Use Fire 3× to melt dungeon ice barriers (drops Stone Marker/Electrum); equip Ice +2 (and Slow +2 for Ice Golem), burn down both Red Gigas adds first with Fira/Firaga, stay outside the freezing laser, and stop moving briefly to let Fist Missiles pass.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-24',
    name: 'Abyss Worm',
    category: 'Hard Mode Boss',
    dungeon: 'Pale Cave (Postgame)',
    weaknessAndSpell: 'Focus Attacks / Fira (Blizzard-resistant!) · Blizzara for 3 Electric Jellyfish adds · Equip Thunder +2 & Ice +2',
    keyAttacks: 'Stationary crimson breath, harmless Vacuum Pull, Slow Bubble, close Ground Pound, 3 Electric Jellyfish adds.',
    tactics:
      'Eliminate the 3 Electric Jellyfish immediately with Blizzara/Blizzaga, then hug the right wall to dodge crimson breath and Slow Bubbles; embrace the harmless vacuum pull to land melee/spell bursts before backing off to heal.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-25',
    name: 'Lizard Queen',
    category: 'Hard Mode Boss',
    dungeon: 'Afternoon Fort (Postgame)',
    weaknessAndSpell: 'Thundara (for Lamia adds) + Conservative 1–2 Hit Focus Combos · Equip +2 Elemental (Fire +2 for boss)',
    keyAttacks: 'Lethal gauntlet impale thrust, sweeping spin, 5-arrow spread, shield guard, 2 Coeurls + respawning Firaga-casting Purple Lamias.',
    tactics:
      'Wear Fire +2; clear the 2 non-respawning Coeurls and stun respawning Lamias with Thundara, sidestep her lethal gauntlet thrust windup, and farm Cursed Robe/Guard boss-reward scrolls for +2 Petrify gear.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-26',
    name: 'Red Giant',
    category: 'Hard Mode Boss',
    dungeon: 'Misty Mount Kilanda (Postgame)',
    weaknessAndSpell: 'Haste + Blizzara (freezes Behemoth add & damages boss) · Equip Thunder +2 · Short Fur on Mog',
    keyAttacks: 'Long-range blade whirlwinds, close vertical/horizontal sword slashes, Behemoth minion, bare-handed electrifying ground pound, 4-orb Thunder ring & slow tackle.',
    tactics:
      'Intercept all 3 sword-carrying Goblins in Area 2 so Red Giant cannot replace his broken sword; wear Thunder +2, stay close to avoid blade whirlwinds, freeze the Behemoth with Blizzara, and punish his slow bare-handed tackles.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-27',
    name: 'Green Dragon',
    category: 'Hard Mode Boss',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Haste + Fira/Firaga (Weak to Fire; solid—no Holy needed) · Equip Fire +2 (level) → Poison +2 & Petrify +2 (boss)',
    keyAttacks: 'Wide Poison breath, Petrifying Stone laser, wing whirlwind (far), close bites/sweeps (near; safe past plank midpoint). No Sahagin adds.',
    tactics:
      'Swap from Fire +2 (level) to Poison +2 and Petrify +2 before the boss; Green Dragon is solid and weak to Fire—stay past the plank midpoint when it closes in, cast Haste, and follow up with Fira between attacks.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-28',
    name: 'Antlion (Hard Mode)',
    category: 'Hard Mode Boss',
    dungeon: 'Moonlit Desert (Postgame)',
    weaknessAndSpell: 'Haste + Fira/Firaga · Equip Ice +2 · Short Fur on Mog',
    keyAttacks: '3 pre-boss Cactuar waves (Tiny → regular → Gigantuar), fast Flower Cactuar add (Blizzara & needle shower), high-speed pincer/breath/shockwave attacks.',
    tactics:
      'Equip Ice +2 against Gigantuar Blizzaga and Flower Cactuar Blizzara; eliminate the Flower Cactuar assistant immediately with Haste + Fira, stay off Antlion’s front arc, and bring food so you do not break Haste to heal.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-29',
    name: 'Testament',
    category: 'Hard Mode Boss',
    dungeon: 'Rainy Ruins (Postgame)',
    weaknessAndSpell: 'Mandatory Holy Ring (or Element→Life) + Blizzara/Thundara (Death Knight) · Level: Stop +2, Slow +2 & Gravity; Boss: swap to matching +2 elemental resist',
    keyAttacks: 'Dual-orb invulnerability force field, ghostly form, Firaga / Blizzaga / Thundaga (casts all three -aga spells, favoring two per run), Death Knight protector.',
    tactics:
      'Freeze or paralyze the Death Knight first. Cast magic on both glowing orbs to drop Testament’s shield, then use Holy and equip +2 resistance to its favored elements. Choose one reward per clear from the offered table: Table A holds Sol Racht; Table C offers Memory Crystals: Lulie, Black Knight, Leonamiel, and Princess Fiona (some English tables list Hurdy instead of Lulie — not confirmed across all guides); and high-score Table D offers Meteor Ring, Lulie, Leonamiel, or Princess Fiona (no numeric Bonus Point cutoff is published).',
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
      'Not missable. All 6 events play in order as you travel and can still be finished in later years or after the ending.',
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
