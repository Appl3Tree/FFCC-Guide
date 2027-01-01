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
    notableDrops:
      'Ancient Sword (Cycle 3 high-score boss reward → Ragnarok), Legendary Weapon scroll (Cycles 2–3).',
    tactics:
      'Clear the Reaver Mu first, dodge Slow bubbles laterally, and flank during Thunder casts with Fira or Focus Attacks—never rely on Thunder against Giant Crab.',
  },
  {
    id: 'boss-02',
    name: 'Malboro',
    category: 'Base Dungeon Boss',
    dungeon: 'Mushroom Forest (Year 1)',
    weaknessAndSpell: 'Fire · Holy (Element→Life) is effective · Bring Fira / Flamestrike + Clear & Cure',
    keyAttacks:
      'Bad Breath (Poison/Slow/Curse cone), Tentacles, Non-damaging Inhalation Pull, Hell Plant adds (Stone Plants in Cycle 3), and Blizzaga in Cycles 2–3 (guides split between Cycle 2 and Cycle 3).',
    notableDrops:
      'Malboro Seed (Cycle 3 high-score boss reward → Elemental’s Soul), Diamond Armor scroll (Cycle 3), Ancient Potion (Cycles 2–3).',
    tactics:
      'Burn Hell Plant adds immediately (use physical hits on Cycle 3 Stone Plants), strafe sideways out of Bad Breath and Cycle 2–3 Blizzaga rings, cleanse ailments with Clear, and attack freely with Fire or Holy during its harmless inhalation pull.',
  },
  {
    id: 'boss-03',
    name: 'Orc King',
    category: 'Base Dungeon Boss',
    dungeon: 'Mine of Cathuriges (Year 1)',
    weaknessAndSpell: 'Fire (Fira/Firaga) & Holy (Element→Life) · Physical Focus Attacks + Cure (Orc adds are weak to Fire)',
    keyAttacks:
      'Overhead blow, dizzying hammer spin, Fira spells, permanent Haste on Orc King and adds in Cycles 2–3, recurring Orc reinforcements, low-HP self-destruct glow.',
    notableDrops:
      'Orc Belt (Cycle 3 high-score boss reward → Dragon’s Heart, Thief’s Emblem, and Blacksmith family mail), Legendary Weapon scroll (Cycles 2–3).',
    tactics:
      'Burn down Orc reinforcements with Fire or melee—do not waste Blizzara on Fire-weak Orcs. Respect his permanent Haste in Cycles 2–3, wait out his spin until he gets dizzy or starts casting Fira, punish with Fire, Holy, or Focus Attacks, and back far away if he begins glowing to self-destruct.',
  },
  {
    id: 'boss-04',
    name: 'Goblin King',
    category: 'Base Dungeon Boss',
    dungeon: 'Goblin Wall (Year 2)',
    weaknessAndSpell: 'Quick Focus Attacks / Holy (Element→Life) + Cure & Clear',
    keyAttacks: 'Opening 2-key bone gate (4 Goblins), Teleport orb, Staff Swipe, Thunder/Thundara, Poison Cloud (Bio), Fira (Cycles 2–3).',
    notableDrops:
      'Cursed Crook (Cycle 3 high-score boss reward → Ragnarok, Bishop’s Soul), Ancient Potion (Cycles 2–3).',
    tactics:
      'Defeat the opening Goblins to place 2 keys on the arena bone gate, then track his purple teleport orb to charge a Focus Attack where he reappears.',
  },
  {
    id: 'boss-05',
    name: 'Armstrong',
    category: 'Base Dungeon Boss',
    dungeon: 'Tida (Year 2)',
    weaknessAndSpell: 'Fire & Holy (Element→Life) · Immune to Thunder · Bring Fira / Firaga / Flamestrike + Cure',
    keyAttacks: 'Needle volleys, Ice Cannon, fast charges, Curse cannon barrage (Cycle 3), and 2 Skeleton Mage adds.',
    notableDrops:
      'Dweomer Spore (Cycle 3 high-score boss reward → Elemental’s Soul), Brigandology (Thief’s Emblem) & Legendary Weapon scrolls (Cycle 3).',
    remasteredNote: 'Dweomer Spore is also required to forge Wiseman’s Soul (from Moonlit Desert’s Zen Crafting scroll).',
    tactics:
      'Keep Mog’s fur Long for Tida’s cold ruins; eliminate the 2 Skeleton Mages first, stay off Armstrong’s front line (especially against Cycle 3 Curse cannon volleys), and punish cannon pauses with Fire or Holy—never bring Thunder.',
  },
  {
    id: 'boss-06',
    name: 'Gigas Lord & Maggie',
    category: 'Base Dungeon Boss',
    dungeon: 'Moschet Manor (Year 2)',
    weaknessAndSpell: 'Fire (Fira) / Holy (Element→Life) / Focus Attacks · Immune to Thunder · Resists Blizzard',
    keyAttacks: 'Gigas Lord’s hammer strikes, jumping stomp, Ice Breath, Full Heal (with Maggie); Maggie’s Slowga (and Stop in later cycles).',
    notableDrops:
      'Lord’s Robe (Cycle 3 high-score boss reward → Gaia Plate), Legendary Shield (Chocobo Shield) & Legendary Weapon scrolls (Cycle 3).',
    tactics:
      'Triggers after clearing all 10 Tonberry Chefs; chase Maggie off with damage whenever she joins so she stops casting Slowga/Stop and healing Gigas Lord, then punish Gigas Lord’s Ice Breath with Fire, Holy, or Focus Attacks.',
  },
  {
    id: 'boss-07',
    name: 'Golem',
    category: 'Base Dungeon Boss',
    dungeon: 'Veo Lu Sluice (Year 2)',
    weaknessAndSpell: 'Holy (Element→Life) / Ranged Focus Attacks · Resists Fire/Blizzard/Thunder · Fire for Water Flans',
    keyAttacks: 'Rocket Punches, close-range Slow Gas, Freezing Blue Laser, spinning Pink Laser (<50% HP), Cycle 3 whirlwind, Water Flan adds.',
    notableDrops:
      'Green Sphere (Cycle 3 high-score boss reward → Thief’s Emblem), Diamond Armor scroll (Cycle 3).',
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
    notableDrops:
      'Wind Crystal (Cycle 3 high-score boss reward → Dreamcatcher, Thief’s Emblem), Earth Armor (Gaia Plate) & Diamond Armor scrolls (Cycles 2–3).',
    remasteredNote: 'Wind Crystal is also required to forge Selkie postgame gear (Faerie Tail, Evergreen & Glorious Belt).',
    tactics:
      'Kill Electric Jellyfish first with Blizzard (melee stuns you), embrace the harmless vacuum pull to unload Focus Attacks before backing off, and retreat to the far wall to heal safely.',
  },
  {
    id: 'boss-09',
    name: 'Lizardman King',
    category: 'Base Dungeon Boss',
    dungeon: 'Daemon’s Court (Year 3)',
    weaknessAndSpell: 'Holy (Element→Life) / Focus Attacks · Immune to Fire · Resists Blizzard & Thunder',
    keyAttacks: 'Mid-range thrust, close spin attack, ranged multi-shot volley, 2 Coeurls + 1 switch-tripping Lizard Warrior.',
    notableDrops:
      'King’s Scale (Cycle 3 high-score boss reward → Gaia Plate), Diamond Shield scroll (Cycle 3).',
    tactics:
      'Defeat the 2 Coeurls first; consider leaving the Lizard Warrior alive to trigger arena sawblade switches that also damage the King, and attack laterally with Holy or Focus Attacks.',
  },
  {
    id: 'boss-10',
    name: 'Iron Giant',
    category: 'Base Dungeon Boss',
    dungeon: 'Mount Kilanda (Year 4)',
    weaknessAndSpell: 'Holy (Element→Life) / Ranged Focus Attacks + Cure · Immune to Thunder & Gravity',
    keyAttacks: 'Horizontal slash, overhead cleave, ranged energy wave, spare-sword replacements (reduced by catching Area 2 Goblins), bare-handed tackle & Thunder shockwave (Graviga Cycle 2+), 2 Goblin Mages.',
    notableDrops:
      'Red Eye (Cycle 3 high-score boss reward → Longinus), Celestial Weapon (Longinus) & Legendary Weapon scrolls (Cycle 3).',
    tactics:
      'Trim Mog’s fur Short; clear the 2 Goblin Mages, stay just outside horizontal slash reach, optionally vent steam from arena water jars/fire pits, and punish bare-handed tackles once his swords break.',
  },
  {
    id: 'boss-11',
    name: 'Dragon Zombie',
    category: 'Base Dungeon Boss',
    dungeon: 'Conall Curach (Year 4)',
    weaknessAndSpell: 'Mandatory Holy (Element→Life), then weak to Fire (Fira/Firaga) once solid · Immune to Gravity · Bring Cure & Clear',
    keyAttacks:
      'Poison Breath, Petrifying Eye Beam, sweeping off-plank line attacks, ghostly form (immune to normal attacks until hit with Holy), Stone Sahagin adds.',
    notableDrops:
      'Dragon’s Fang (Cycle 3 high-score boss reward → Longinus, Dragoon’s Spear, Dragon’s Heart), Lunar Weapon (Dreamcatcher) scroll (Cycle 3).',
    remasteredNote: 'Dragon’s Fang is also required to forge Lilty postgame gear (Laevatein, Daybreak & Glorious Gauntlets).',
    tactics:
      'Keep Stone Sahagins cleared with melee so the narrow planks stay safe, cast Holy (Element first, then Life) to make Dragon Zombie solid, burn it down with Fire or melee between Poison Breath and Petrifying Eye Beam sweeps, and heal from the far end of a plank.',
  },
  {
    id: 'boss-12',
    name: 'Lich',
    category: 'Base Dungeon Boss',
    dungeon: 'Rebena Te Ra (Year 4)',
    weaknessAndSpell:
      'Elemental Magic (for the 2 shield orbs ONLY—Lich itself is Immune to Fire, Blizzard & Thunder) + Mandatory Holy (Element→Life) + strong 1st-hit Gravity',
    keyAttacks: 'Dual-orb invulnerability shield, ghostly form, wide Electrical Storm halo, falling rock, Cycle 2+ knockdown waves, Skeleton adds.',
    notableDrops:
      'Ethereal Orb (Cycle 3 high-score boss reward → Elemental’s Soul), Dark Weapon (Ragnarok) scroll (Cycle 3).',
    remasteredNote: 'Ethereal Orb is also required to forge Yuke postgame gear (Queen Rouge, Frost Magia, Evil Keraunos & Glorious Helm).',
    tactics:
      'Kill the Skeleton, cast elemental spells on BOTH arena orbs to drop Lich’s shield (Holy cannot bypass the orb shield, and Lich itself is immune to Fire, Blizzard, and Thunder), then cast Holy to make Lich solid, land 1st-hit Gravity to strip a huge chunk of health, finish with melee or Holy, and retreat whenever its blue halo signals an electrical storm.',
  },
  {
    id: 'boss-13',
    name: 'Antlion',
    category: 'Base Dungeon Boss',
    dungeon: 'Lynari Desert (Year 5+)',
    weaknessAndSpell: 'Holy (Element→Life), 1st-hit Gravity & Focus Attacks · Immune to Thunder · Blizzaga helps clear Scorpion adds · Short Fur on Mog',
    keyAttacks: 'Heavy frontal pincers, petrifying sand breath, close pincer shockwave, low-HP twin blue lasers, Scorpion adds.',
    notableDrops:
      'Desert Fang (Cycle 3 high-score boss reward → Dreamcatcher), Hero’s Weapon (Dragoon’s Spear) scroll (Cycles 2–3).',
    tactics:
      'Trim Mog’s fur Short; never stand in front of Antlion’s pincers or twin lasers—clear Scorpions with Blizzaga, open with 1st-hit Gravity, attack from the sides or rear with Holy or Focus Attacks, and back out of its pincer shockwave.',
  },
  {
    id: 'boss-14',
    name: 'Meteor Parasite',
    spoilerAlias: 'Endgame Boss',
    category: 'Base Dungeon Boss',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]] (Year 5+)',
    weaknessAndSpell: 'Fira/Firaga, Blizzara/Blizzaga, Thundaga, Ranged Focus Attacks + Cure, Clear & Phoenix Downs · Immune to Gravity & Holy',
    keyAttacks: '3 Forms — Form 1: Ice/Fire Tentacles & close poison gas. Form 2: Pink Circle ground blasts & shell laser. Form 3: Tight Tentacles, Pink Circles & dense bullet spreads.',
    notableDrops: 'None (victory leads directly into [[SPOILER:Final Arena|Nest of Memories]]).',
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
    weaknessAndSpell: 'Cure Ring + Food + 2–3 Phoenix Downs + Focus Attacks / -ga Spells (No Mog!) · Immune to Gravity & Holy',
    keyAttacks: 'Blue (left) & Red (right) flank Minions, slow tracking elemental bubbles, wide Fire ground laser.',
    notableDrops: 'None (leads directly into [[SPOILER:Final Phase|Memiroa]]).',
    tactics:
      'Mog does not enter [[SPOILER:Final Arena|Nest of Memories]]; bring food and Phoenix Downs. Clear the Red Minion (or both initial Minions) and fight strictly from one flank so only one respawned Minion engages at a time—leaving the opposite flank alive prevents instant double respawns. Cut sharp angles past the slow bubbles and stay close to the boss to slip inside its ground laser.',
  },
  {
    id: 'boss-16',
    name: 'Memiroa',
    spoilerAlias: 'Final Phase',
    category: 'Final Boss',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (Year 5+)',
    weaknessAndSpell: 'Cast Cure on Memory Bubbles → ??? Magicite (Invincibility / instant -ga / Curaga) + Phoenix Downs',
    keyAttacks: 'Memory-devouring lower mouth, descending upper body with lethal laser beams and arena projectiles.',
    notableDrops: 'None (story finale).',
    remasteredNote: 'Clearing the finale unlocks all 13 Postgame Hard Mode dungeons on your clear save.',
    tactics:
      'Cast Cure on floating Memory Bubbles before the boss eats them to stock single-use ??? Magicite. Save it for the lowered upper body, stay close to avoid wide beams, and land the finishing blow when the boss falls.',
  },

  // 13 Remastered Hard Mode Bosses
  {
    id: 'boss-17',
    name: 'Giant Crab (Hard Mode)',
    category: 'Hard Mode Boss',
    dungeon: 'Falling Leaves Path (Postgame)',
    weaknessAndSpell: 'Fire (Fira/Firaga) · Immune to Thunder · Equip Thunder +2 (level) & Stop +2 (boss)',
    keyAttacks: 'Arena-wide Thundaga (<50% HP), Slow bubbles, Stop threats, Claw shield & slam.',
    notableDrops:
      'Completion pool (pick 1): Beginnings Weapon (Chronicle weapons), Beginnings Armor (Chronicle Mail, Thunder +2), Beginnings Guard (+2 Thunder), or White Fur.',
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
    notableDrops:
      'Completion pool (pick 1): Empty Weapon (Vanitas weapons), Empty Armor (Vanitas Mail, Fire +2), Empty Guard (+2 Fire), or Blaze Mushroom.',
    tactics:
      'Bring Fire +2 for the Red Lizardman/Fire Bomb trail and Slow +2 for Great Malboro; burn the 2 Ochu minions first, punish during the harmless vacuum pull, and strafe sideways before ground spikes erupt.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-19',
    name: 'Orc Lord',
    category: 'Hard Mode Boss',
    dungeon: 'Miasma Pit (Postgame)',
    weaknessAndSpell: 'Haste (Life→Cure→Cure) + Firaga/Blizzaga/Thundaga · Equip Poison +2 & Petrify +2',
    keyAttacks: 'Fast vertical axe swing, wide spin, Meteor casts at mid-range, Cockatrice & Orc waves, golden-sphere Self-Destruct at ~15–20% HP.',
    notableDrops:
      'Completion pool (pick 1): Clavat scrolls Twilight Weapon (Lunathorn), Dawn Weapon (Blaze Nova), Lustrous Bird (Glorious Bird), or Golden Feather.',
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
    notableDrops:
      'Random completion Memory Crystals across two score-weighted pools (pick 1 per clear): Gurdy, Leuts Royce, Amidatty, Fiona (Selkie), Jake, Tristan, and Hana Kohl.',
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
    notableDrops:
      'Completion pool (pick 1): Noble Weapon (Acies weapons), Noble Armor (Acies Mail, Ice +2), Noble Guard (+2 Ice), or Diamond.',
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
    notableDrops:
      'Completion pool (pick 1): Copycat Moogle (Pom-Pom Cloak, Curse +2), Kupo Guard (Moogle gear, Curse +2), Moonstone, or White Veil.',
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
    notableDrops:
      'Completion pool (pick 1): Silver Armor (Valkyrie Mail, Stop +2), Silver Guard (Valkyrie gear, Stop +2), Time Shard, or Stone Marker.',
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
    notableDrops:
      'Completion pool (pick 1): Palladium Armor (Dragon Mail, Poison +2), Palladium Guard (Dragon gear, Poison +2), Dragon Scale, or Dragon Eye.',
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
    notableDrops:
      'Completion pool (pick 1): Cursed Robe (Heretical Robe, Petrify +2), Cursed Guard (Heretical gear, Petrify +2), Star Shard, or Black Slab.',
    tactics:
      'Wear Fire +2; clear the 2 non-respawning Coeurls and stun respawning Lamias with Thundara, sidestep her lethal gauntlet thrust windup, and farm Cursed Robe/Guard boss-reward scrolls for +2 Petrify gear.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-26',
    name: 'Red Giant',
    category: 'Hard Mode Boss',
    dungeon: 'Misty Mount Kilanda (Postgame)',
    weaknessAndSpell: 'Haste + Blizzara (freezes Gold Behemoth add & damages boss) · Equip Thunder +2 · Short Fur on Mog',
    keyAttacks: 'Long-range blade whirlwinds, close vertical/horizontal sword slashes, Gold Behemoth minion (casts Meteor), bare-handed electrifying ground pound, 4-orb Thunder ring & slow tackle.',
    notableDrops:
      'Completion pool (pick 1): Yuke scrolls Smoldering Weapon (Queen Rouge), Gelid Weapon (Frost Magia), Storm Weapon (Evil Keraunos), or Lustrous Sallet (Glorious Helm).',
    tactics:
      'Intercept all 3 sword-carrying Goblins in Area 2 so Red Giant cannot replace his broken sword; wear Thunder +2, stay close to avoid blade whirlwinds, freeze the Gold Behemoth with Blizzara, and punish his slow bare-handed tackles.',
    editionOnly: 'remastered',
  },
  {
    id: 'boss-27',
    name: 'Green Dragon',
    category: 'Hard Mode Boss',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Haste + Fira/Firaga (Weak to Fire; solid—no Holy needed) · Equip Fire +2 (level) → Poison +2 & Petrify +2 (boss)',
    keyAttacks: 'Wide Poison breath, Petrifying Stone laser, wing whirlwind (far), close bites/sweeps (near; safe past plank midpoint). No Sahagin adds.',
    notableDrops:
      'Completion pool (pick 1): Selkie scrolls Garden Weapon (Faerie Tail), Paradise Weapon (Evergreen), Lustrous Belt (Glorious Belt), or Rainbow Stone.',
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
    notableDrops:
      'Completion pool (pick 1): Lilty scrolls Sealed Weapon (Laevatein), Aurora Weapon (Daybreak), Lustrous Gloves (Glorious Gauntlets), or Dusk Sand.',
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
    notableDrops:
      'Score-tiered completion tables (pick 1): Table A (Hurdy, Sol Racht, Leonamiel, Bal Dat); Table B (Hurdy, Black Knight, Leonamiel, Bal Dat); Table C (Memory Crystals: Lulie, Black Knight, Leonamiel, and Princess Fiona — guides split on whether slot 1 is Lulie or Hurdy); high-score Table D (Meteor Ring, Lulie, Leonamiel, Princess Fiona).',
    tactics:
      'Freeze or paralyze the Death Knight first. Cast magic on both glowing orbs to drop Testament’s shield, then use Holy and equip +2 resistance to its favored elements. Choose one reward per clear from the offered table: Table A holds Sol Racht and Hurdy; Table C offers Memory Crystals: Lulie, Black Knight, Leonamiel, and Princess Fiona (whether slot 1 is Lulie or Hurdy is not confirmed); and high-score Table D offers Meteor Ring, Lulie, Leonamiel, or Princess Fiona (no fixed Bonus Point cutoff is published).',
    editionOnly: 'remastered',
  },

  // 74 Base Dungeon Monsters
  {
    id: 'mon-01',
    name: 'Abaddon',
    category: 'Base Dungeon Monster',
    dungeon: 'Tida (Cycles 2–3), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Flying · Requires Gravity · Neutral to elements',
    keyAttacks: 'Airborne Double Claw Slash, supercharged Energy Blast, Curse spell (pink targeting rings).',
    notableDrops: 'Jagged Scythe (All Cycles → Mighty Weapon), Mythril (Cycles 2–3), Diamond Ore (Tida Cycle 3).',
    tactics:
      'Step out of its pink Curse and spell rings, cast Gravity to slam it onto the ground, then unload melee combos or Focus Attacks before it lifts off again.',
  },
  {
    id: 'mon-02',
    name: 'Ahriman',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (All Cycles)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Immune to Slow & Stop · Resists Blizzard & Thunder',
    keyAttacks: 'Flying Tackle, Thunder (Paralyze), eye beam (Slow).',
    notableDrops: 'Iron (Cycles 1–2), Mythril (Cycle 3).',
    tactics:
      'Cast Gravity first—once grounded, Ahriman sits helplessly; finish it quickly with Fire or melee combos before it recovers.',
  },
  {
    id: 'mon-03',
    name: 'Ice Ahriman',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (Cycles 2–3)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Immune to Blizzard, Slow & Stop',
    keyAttacks: 'Flying Tackle, Blizzard (Freeze), eye beam (Slow).',
    notableDrops: 'Faerie’s Tear (Cycle 2), Angel’s Tear (Cycle 3 → Angel’s Earring), Chilly Gel (Cycles 2–3).',
    tactics:
      'Drop it to the floor with Gravity and burn it down with Fire or Fira; never waste Blizzard on it.',
  },
  {
    id: 'mon-04',
    name: 'Lava Ahriman',
    category: 'Base Dungeon Monster',
    dungeon: 'Mount Kilanda (All Cycles)',
    weaknessAndSpell: 'Flying · Requires Gravity · Neutral (Holy & melee effective) · Immune to Fire, Slow & Stop · Resists Blizzard & Thunder',
    keyAttacks: 'Flying Tackle, Fire (Burn), eye beam (Slow).',
    notableDrops: 'Faerie’s Tear (Cycles 1–2), Angel’s Tear (Cycle 3), Magma Rock (All Cycles).',
    tactics:
      'Ground it with Gravity, sidestep its Slow beam and Fire circle, and finish quickly with melee combos or Holy.',
  },
  {
    id: 'mon-05',
    name: 'Bat',
    category: 'Base Dungeon Monster',
    dungeon: 'Goblin Wall (All Cycles), Mine of Cathuriges (Cycles 2–3)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Resists Blizzard & Thunder',
    keyAttacks: 'Fast swooping Headbutt in swarms.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Cast Gravity to bring the whole swarm to the floor, then clear them immediately with Fire or a wide weapon sweep.',
  },
  {
    id: 'mon-06',
    name: 'Sonic Bat',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (Cycles 2–3)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Resists Blizzard & Thunder',
    keyAttacks: 'Swooping Headbutt, Supersonic Pulse (fast short-range projectile).',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Miasma Pit.',
    tactics:
      'Ground it immediately with Gravity so its quick pulse cannot interrupt your spells, then finish with Fire or melee.',
  },
  {
    id: 'mon-07',
    name: 'Vampire Bat',
    category: 'Base Dungeon Monster',
    dungeon: 'Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Flying + Ghost · Requires Holy AND Gravity · Weak to Fire · Resists Blizzard & Thunder',
    keyAttacks: 'Fast swooping Headbutt.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Vampire Bat is the only regular monster that is both Flying and Ghostly—cast Holy to make it solid and Gravity to pull it to the floor, then finish with Fire or melee.',
  },
  {
    id: 'mon-08',
    name: 'Behemoth',
    category: 'Base Dungeon Monster',
    dungeon: 'Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Neutral (no elemental weakness; resists Gravity)',
    keyAttacks: 'Giant Kick, Fire Tail Whip (Burn), Ice Tail Whip (Freeze), Taser Horn (Paralyze/Stun).',
    notableDrops: 'Orichalcum (All Cycles — premier farming target), Diamond Ore (Cycles 2–3).',
    remasteredNote: 'Returns as rampart Crescent Key holders in Afternoon Fort (stunnable with Thundara).',
    tactics:
      'Clear smaller enemies first, stay out of its wide elemental tail sweeps, and punish between attacks while healing early.',
  },
  {
    id: 'mon-09',
    name: 'Blazer Beetle',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (All Cycles), Mount Kilanda (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire, Blizzard & Thunder · No resistances',
    keyAttacks: 'High-speed charge, Double Claw Slash, Horn Drill (heavy knockback).',
    notableDrops: 'Hard Shell (All Cycles → Diamond Plate).',
    remasteredNote: 'Returns in Pale Cave; Hard Shell also forges Clavat ultimate swords and Glorious Bird.',
    tactics:
      'Sidestep its straight-line rush to flank from behind, then punish with quick melee combos or fast elemental spells.',
  },
  {
    id: 'mon-10',
    name: 'Bomb',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (All Cycles), Tida (All Cycles), Daemon’s Court (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard & Thunder · Immune to Fire',
    keyAttacks: 'Tackle, Fire, slow-charging Meteor Strike (pink rings), fiery Death Explosion (Burn).',
    notableDrops: 'Magma Rock (Cycles 2–3), Shiny Shard (Cycle 1 → Gold Mail), Bronze, Iron, Bronze/Iron Shards.',
    tactics:
      'Punish its long Meteor charge with Blizzard, Thunder, or melee, then back away immediately before its defeated body explodes.',
  },
  {
    id: 'mon-11',
    name: 'Ice Bomb',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (Cycles 2–3), Veo Lu Sluice (All Cycles), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire & Thunder · Immune to Blizzard',
    keyAttacks: 'Tackle, Blizzard/Blizzara (Freeze), Meteor Strike, icy Death Explosion (Freeze).',
    notableDrops: 'Chilly Gel (All Cycles), Iron (Cycle 2), Iron Shard (Cycles 1–2).',
    remasteredNote: 'Returns in Oblivion Village (key carrier), Frozen Sluice, and Moonlit Desert.',
    tactics:
      'Hit it with Fire or Thunder while it charges spells, then back clear before its icy death blast freezes you.',
  },
  {
    id: 'mon-12',
    name: 'Thunder Bomb',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (Cycles 2–3), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire & Blizzard · Immune to Thunder, Slow & Stop',
    keyAttacks: 'Tackle, Thunder/Thundara (Paralyze), Meteor Strike, electric Death Explosion (Paralyze).',
    notableDrops: 'Thunderball (All Cycles), Iron (Cycle 2), Iron Shard (Cycle 2).',
    remasteredNote: 'Returns in Pale Cave and Misty Mount Kilanda (drops Phoenix Down).',
    tactics:
      'Step outside its Thunder and Meteor rings, burn or freeze it down, and clear the blast zone as soon as it falls.',
  },
  {
    id: 'mon-13',
    name: 'Cactuar',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Thunder, Slow & Stop',
    keyAttacks: 'Fast chase, Jump Kick, Needle Storm, Thunder.',
    notableDrops: 'Needle (All Cycles → Misangas, Charms, Talismans).',
    remasteredNote: 'Returns in Moonlit Desert (Area 3 boss-pit Wave 2).',
    tactics:
      'Keep moving to avoid its fast kicks and hit it from range with Fire or Fira, or punish with a quick combo during Needle Storm.',
  },
  {
    id: 'mon-14',
    name: 'Carrion Worm',
    category: 'Base Dungeon Monster',
    dungeon: 'Tida (All Cycles), Mushroom Forest (Cycle 3)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Thunder (Mushroom Forest variant also immune to Slow & Stop; resists Gravity)',
    keyAttacks: 'Tackle, Poison Gas Slam (Poison), Thunder (Paralyze).',
    notableDrops: 'Worm Antenna (Tida All Cycles → Time Mail/Helm, Accurate Watch), Iron (Mushroom Forest).',
    remasteredNote: 'Returns as gate key carriers and Rottenheim adds in Oblivion Village.',
    tactics:
      'Bait its Thunder cast from mid-range, sidestep the targeting ring, and punish with Fire or ranged Focus Attacks.',
  },
  {
    id: 'mon-15',
    name: 'Tiny Worm',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Thunder, Slow & Stop',
    keyAttacks: 'Fast rushing Tackle.',
    notableDrops: 'Ruby (Cycle 3), Jade (Cycle 3), Diamond Ore (Cycle 3).',
    tactics:
      'Hold your ground and sweep it with quick melee combos or Fire; never waste Thunder, Slow, or Stop on it.',
  },
  {
    id: 'mon-16',
    name: 'Cerberus',
    category: 'Base Dungeon Monster',
    dungeon: 'Goblin Wall (Cycles 2–3), Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Claw Swipe, Energy Ball projectile, Fire Blast (Burn).',
    notableDrops: 'Cerberus’s Fang (All Cycles → Valiant Weapon, Lion’s Heart), Iron (Cycle 2), Mythril (Cycles 2–3).',
    remasteredNote: 'Returns in The Goblin Festival as summit boss-gate key carrier (drops Phoenix Down).',
    tactics:
      'Stay at mid-range to bait its energy ball, sidestep the shot, and counter with Blizzara, Blizzaga, or Focus Attacks.',
  },
  {
    id: 'mon-17',
    name: 'Chimera',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (All Cycles), [[SPOILER:The Final Mountain|Mount Vellenge]]',
    weaknessAndSpell: 'Normal · Neutral (Holy & Focus Attacks best; moderately resists Fire, Blizzard, Thunder & Gravity)',
    keyAttacks: 'Horn Drill, Snout Spin Bash, Fire Breath (Burn), Ice Breath (Freeze), wide Electric Shockwave (long Paralyze/Stun).',
    notableDrops: 'Chimera’s Horn (All Cycles → Dragoon’s Spear, Twisted Scope, Talisman of Wisdom).',
    remasteredNote: 'Returns in Moonlit Desert.',
    tactics:
      'Isolate it whenever possible; retreat cleanly before its wide Electric Shockwave, chip with Holy or Focus Attacks, and heal early.',
  },
  {
    id: 'mon-18',
    name: 'Cockatrice',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (Cycles 2–3), Selepation Cave (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Resists Blizzard',
    keyAttacks: 'Energy Ball Spit, Petrifying Peck (Petrify), Poison Gas (Poison), Slow.',
    notableDrops: 'Cockatrice Scale (All Cycles → Gold Armlets/Necklace), Mythril, Diamond Ore (Cycle 3), Crystal Ball (Cycle 2).',
    remasteredNote: 'Returns in Miasma Pit (including Orc Lord waves)—wear Petrify +2 gear.',
    tactics:
      'Never stand directly in front of its beak; circle-strafe and burn it down fast with Fire or melee combos.',
  },
  {
    id: 'mon-19',
    name: 'Coeurl',
    category: 'Base Dungeon Monster',
    dungeon: 'Moschet Manor (All Cycles), Daemon’s Court (All Cycles), Mount Kilanda (All Cycles)',
    weaknessAndSpell: 'Normal · Neutral (Holy & physical best) · Immune to Slow, Stop & Gravity · Resists Fire, Blizzard & Thunder',
    keyAttacks: 'High movement speed, Claw/Whisker Slam, Fire, Blizzard, Thunder/Thundara, Slow.',
    notableDrops: 'Coeurl’s Whisker (All Cycles → Rune Shield, Wizard’s Soul, Charm of Wisdom), Ancient Potion (Mount Kilanda Cycle 3 → Legendary Weapon), Holy Water, Silver, Ruby.',
    remasteredNote: 'Returns in Afternoon Fort (including 2 non-respawning Lizard Queen boss adds).',
    tactics:
      'Sidestep its spell rings and rush in during cast windups with melee combos, Focus Attacks, or Holy.',
  },
  {
    id: 'mon-20',
    name: 'Death Knight',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]]',
    weaknessAndSpell: 'Normal · Neutral (Holy, physical, Blizzard & Thunder viable; resists Fire)',
    keyAttacks: 'Heavy Sword Bash, Single/Dual Arm Punch, Ground Slam Shock Wave (Stun), Ice Shot (Freeze).',
    notableDrops: 'Magicite and temporary loot (no retained dungeon drops in [[SPOILER:The Final Mountain|Mount Vellenge]]).',
    remasteredNote: 'Returns as Testament’s protector in Rainy Ruins (freezable/paralyzable with Blizzara or Thundara).',
    tactics:
      'Hits harder than most bosses—bait its slow sword swing, step cleanly out of reach, and punish its recovery with combos or spells.',
  },
  {
    id: 'mon-21',
    name: 'Electric Jellyfish',
    category: 'Base Dungeon Monster',
    dungeon: 'Goblin Wall (All Cycles), Selepation Cave (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Immune to Thunder · Melee triggers stunning counter-shock',
    keyAttacks: 'Headbutt, Thunder (Paralyze), contact counter-shock whenever struck with melee.',
    notableDrops: 'Thunderball (All Cycles), Crystal Ball (Cycles 1–2), Ruby & Jade (Cycles 2–3).',
    remasteredNote: 'Returns in Pale Cave (including 3 Abyss Worm boss adds).',
    tactics:
      'Never melee it—wait for its Thunder ring, sidestep, and kill it safely from range with Blizzard or Blizzara (not Fire).',
  },
  {
    id: 'mon-22',
    name: 'Flan',
    category: 'Base Dungeon Monster',
    dungeon: 'Goblin Wall (All Cycles), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Slow & Stop · Resists Thunder (Goblin Wall variant)',
    keyAttacks: 'Headbutt, Slow gas cloud.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Burn with Fire or Fira or finish with quick melee combos; skip Slow and Stop.',
  },
  {
    id: 'mon-23',
    name: 'Water Flan',
    category: 'Base Dungeon Monster',
    dungeon: 'Veo Lu Sluice (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Blizzard, Slow & Stop · Resists Thunder',
    keyAttacks: 'Headbutt, blue slowing goo (Slow).',
    notableDrops: 'Chilly Gel (All Cycles).',
    remasteredNote: 'Returns in Frozen Sluice.',
    tactics:
      'Clear it from mid-range with Fire or Holy so its Slow goo never tags you.',
  },
  {
    id: 'mon-24',
    name: 'Dark Flan',
    category: 'Base Dungeon Monster',
    dungeon: 'Conall Curach (All Cycles)',
    weaknessAndSpell: 'Undead (Ghostly) · Requires Holy · Weak to Fire · Immune to Slow & Stop · Resists Blizzard & Thunder',
    keyAttacks: 'Fast movement, Headbutt, near-instant Slow.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in The Goblin Festival.',
    tactics:
      'Cast Holy first to make it solid, then immediately burn it down with Fire or melee combos.',
  },
  {
    id: 'mon-25',
    name: 'Gargoyle',
    category: 'Base Dungeon Monster',
    dungeon: 'Moschet Manor (All Cycles), Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Flying + Stone · Requires Gravity + Physical attacks · Immune to Fire, Blizzard, Thunder, Slow, Stop & Holy',
    keyAttacks: 'Air Tackle, Fire Blast (Burn), Ice Blast (Freeze), Electric Blast (Paralyze).',
    notableDrops: 'Alloy (All Cycles), Iron (Cycle 1), Tiny Crystal (Cycles 1–2), Mythril & Diamond Ore (Cycle 3).',
    remasteredNote: 'Returns in Rainy Ruins.',
    tactics:
      'Cast Gravity to knock it down and cut away half its small health bar, then finish with physical combos or Focus Attacks—never cast elemental spells or Holy.',
  },
  {
    id: 'mon-26',
    name: 'Ghost',
    category: 'Base Dungeon Monster',
    dungeon: 'Goblin Wall (Cycles 2–3), Conall Curach (All Cycles), Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Ghost · Requires Holy · Weak to Thunder · Immune to Blizzard, Slow & Stop',
    keyAttacks: 'Flap Bash, radial Ice Wave (Freeze).',
    notableDrops: 'Blue Silk (Cycles 1–2), White Silk (Cycle 3 → White Misanga, Headband of Healing), Diamond Ore (Cycles 2–3).',
    remasteredNote: 'Returns in The Goblin Festival.',
    tactics:
      'Solidify it with Holy, step clear of its radial Freeze wave, and finish with Thunder or melee combos.',
  },
  {
    id: 'mon-27',
    name: 'Wraith',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (Cycles 2–3), Daemon’s Court (All Cycles), Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Ghost · Requires Holy · Weak to Fire, Blizzard & Thunder once solid · Immune to Slow & Stop',
    keyAttacks: 'Blue Staff Poke, Slow.',
    notableDrops: 'Holy Water (All Cycles), Heavenly Dust (All Cycles → Saintly Mail/Shield), Diamond Ore (Cycles 2–3).',
    remasteredNote: 'Returns in The Goblin Festival.',
    tactics:
      'Cast Holy to make it visible, then blast it down with any elemental spell or melee combo.',
  },
  {
    id: 'mon-28',
    name: 'Gigan Toad',
    category: 'Base Dungeon Monster',
    dungeon: 'Veo Lu Sluice (All Cycles), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Blizzard (Veo Lu Sluice variant also immune to Slow & Stop)',
    keyAttacks: 'Tongue Jab, Blizzard / Blizzara (Freeze).',
    notableDrops: 'Toad Oil (All Cycles → Eternal Mail/Helm, Unfaltering Watch), Ancient Potion (Conall Curach Cycle 3), Alloy (Cycles 1–2), Shella’s Mark / Evidence (Veo Lu Sluice quest item).',
    tactics:
      'Bait its Blizzard cast, step out of the ring, and roast it with Fire, Fira, or melee combos.',
  },
  {
    id: 'mon-29',
    name: 'Gigas',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Blizzard · Resists Gravity',
    keyAttacks: 'Giant Punch (heavy Stun), Ice Breath (Freeze).',
    notableDrops: 'Gigas Claw (All Cycles → Speed Charm).',
    tactics:
      'Stay out of its frontal Ice Breath cone and heavy punch, flank behind it, and wear it down with Fire, Fira, or Focus Attacks.',
  },
  {
    id: 'mon-30',
    name: 'Goblin',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (All Cycles; Spear Cycles 2–3, Mace Cycle 3), Goblin Wall (All Cycles; Mace/Spear Cycles 2–3; Practice Goblin in Tipa tutorial)',
    weaknessAndSpell: 'Normal · Weak to Fire & Thunder · No resistances',
    keyAttacks: 'Blade Slash, Mace Pound, or Spear Sweep, plus Rock Throw.',
    notableDrops: 'Phoenix Down (All Cycles).',
    tactics:
      'Straightforward early melee enemy (shares stats with Tipa’s Practice Goblin tutorial target)—combo single Goblins or clear groups cleanly with Fira or Thundara.',
  },
  {
    id: 'mon-31',
    name: 'Goblin Chieftain',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (All Cycles), Goblin Wall (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Heavy Blade Slash, Rock Throw.',
    notableDrops: 'Shiny Shard (Cycles 1–2 → Gold Mail), Bronze (Cycles 1–2), Iron (All Cycles), Alloy (Cycles 2–3), Mythril (Cycle 3).',
    tactics:
      'Wait for its telegraphed backswing, sidestep, and punish its recovery with melee combos or Fire.',
  },
  {
    id: 'mon-32',
    name: 'Goblin Mage',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (Cycles 2–3), Goblin Wall (All Cycles), Mount Kilanda (Iron Giant boss adds)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Fire, Blizzard/Blizzara, Thunder, Slow.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in The Goblin Festival.',
    tactics:
      'Step outside its targeting ring and rush in with melee or Fire while it is locked in casting.',
  },
  {
    id: 'mon-33',
    name: 'Gremlin',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (All Cycles), Tida (All Cycles), Moschet Manor (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Hit-and-run Hair Ball Smack.',
    notableDrops: 'Blue Silk (Cycles 2–3), Tiny Crystal (Cycle 3), Ruby (Cycles 2–3), Jade (Cycle 3), Bronze & Iron Shards, Bronze.',
    tactics:
      'Let it dart in, sidestep its swing, and hit it during its brief pause with melee or Blizzard.',
  },
  {
    id: 'mon-34',
    name: 'Griffin',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (Cycles 2–3), Veo Lu Sluice (All Cycles)',
    weaknessAndSpell: 'Normal (grounded—Gravity does NOT ground it despite its wings) · Weak to Fire · Immune to Stop · Resists Thunder & Gravity',
    keyAttacks: 'Leaping pounce attack, Forward Wing Strike, Ground Stomp Shock Wave.',
    notableDrops: 'Griffin’s Wing (All Cycles → Winged Belt, Eagle Goggles), Mythril (Cycles 2–3).',
    remasteredNote: 'Returns in Falling Leaves Path (drops Griffin’s Wing; freeze alongside Goblin trios with Blizzara).',
    tactics:
      'Do not waste Gravity—Griffin counts as a grounded enemy. Stay at mid-range, dodge its stomp shockwave, and burn it down with Fira or Firaga.',
  },
  {
    id: 'mon-35',
    name: 'Hedgehog Pie',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (Cycles 1–2), Mushroom Forest (All Cycles)',
    weaknessAndSpell: 'Normal (grounded) · Weak to Blizzard & Thunder · Resists Fire',
    keyAttacks: 'Charging Tackle, Ground Slamming Shock Wave, Fire.',
    notableDrops: 'Gold (All Cycles), Silver (Cycles 1–2), Crystal Ball (All Cycles).',
    remasteredNote: 'Returns in Falling Leaves Path.',
    tactics:
      'A standard grounded enemy that needs no special spell to hit—sidestep its Fire circle or charge, then punish with Blizzard, Thunder, or melee combos.',
  },
  {
    id: 'mon-36',
    name: 'Stone Hedgehog',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (Cycles 2–3), Mushroom Forest (Cycle 3)',
    weaknessAndSpell: 'Stone · Physical attacks + 1st-hit Gravity · Immune to Fire, Blizzard, Thunder, Slow, Stop & Holy',
    keyAttacks: 'Charging Tackle, Ground Slamming Shock Wave.',
    notableDrops: 'Shiny Shard (Cycle 2 → Gold Mail), Diamond Ore (Cycle 3), Ruby & Jade (Cycle 3), Bronze (Cycle 2).',
    tactics:
      'Cast Gravity once to halve its low health bar, then finish with physical combos or Focus Attacks—skip elemental spells and Holy.',
  },
  {
    id: 'mon-37',
    name: 'Dark Hedgehog',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (Cycle 3), Mushroom Forest (Cycle 3)',
    weaknessAndSpell: 'Undead (Ghostly) · Requires Holy · Resists Fire, Blizzard & Thunder',
    keyAttacks: 'Charging Tackle, Ground Slamming Shock Wave, Curse.',
    notableDrops: 'Ruby (Cycle 3), Jade (Cycle 3).',
    tactics:
      'Cast Holy to make it solid, then finish immediately with melee combos or Focus Attacks.',
  },
  {
    id: 'mon-38',
    name: 'Hell Plant',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (All Cycles), Tida (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Energy Ball Spit, Poison Gas (Poison).',
    notableDrops: 'Shiny Shard (Cycle 1 → Gold Mail), Phoenix Down (All Cycles), Fruit/Wheat/Strange/Flower Seeds, Bronze (Cycles 1–2).',
    remasteredNote: 'Returns in Toadstool Forest.',
    tactics:
      'Sidestep when it pulls back to spit and burn it quickly with Fire or melee before it clouds the area with Poison.',
  },
  {
    id: 'mon-39',
    name: 'Stone Plant',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (Cycles 2–3), Tida (Cycles 2–3)',
    weaknessAndSpell: 'Stone · Physical attacks + 1st-hit Gravity · Immune to Fire, Blizzard, Thunder, Slow, Stop & Holy',
    keyAttacks: 'Energy Ball Spit, Poison Gas (Poison).',
    notableDrops: 'Tiny Crystal (Cycle 3), Diamond Ore (Cycle 3), Alloy (Cycles 2–3), Mythril (Cycles 2–3).',
    tactics:
      'Ignore elemental magic—dodge its spit and chip down its small health bar with Focus Attacks or 1st-hit Gravity plus melee.',
  },
  {
    id: 'mon-40',
    name: 'Magic Plant',
    category: 'Base Dungeon Monster',
    dungeon: 'Tida (Cycles 2–3), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Neutral (Holy & melee best) · Immune to Slow & Stop · Resists Fire, Blizzard, Thunder & Gravity',
    keyAttacks: 'Energy Ball Spit, fast Fire, Blizzard, Thunder & Slow casts.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Toadstool Forest (paralyzable with Thundara).',
    tactics:
      'Close distance quickly and mash melee combos while sidestepping spell rings; focus them down first when they appear in pairs.',
  },
  {
    id: 'mon-41',
    name: 'Ochu',
    category: 'Base Dungeon Monster',
    dungeon: 'Mushroom Forest (Cycles 2–3), Moschet Manor (Cycle 3)',
    weaknessAndSpell: 'Normal · Weak to Fire · Resists Blizzard, Thunder & Gravity',
    keyAttacks: 'Double Vine Slam, Rapid Spin (knockback), Poison spell.',
    notableDrops: 'Tiny Crystal (Cycles 2–3), Mythril (Cycles 2–3), Iron (Cycle 2).',
    remasteredNote: 'Returns in Toadstool Forest (including 2 mobile adds in Great Malboro, adding Slow and Toxic threats).',
    tactics:
      'Bait its slow-charging Poison spell from mid-range, then rush in with melee or Fire/Fira while it is locked in animation.',
  },
  {
    id: 'mon-42',
    name: 'Killer Bee',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (All Cycles), Daemon’s Court (All Cycles)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Resists Blizzard & Thunder',
    keyAttacks: 'Fast diving Air Tackle (Stun).',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Cast Gravity right away so its rapid dives cannot stun-lock you, then swat it with Fire or melee.',
  },
  {
    id: 'mon-43',
    name: 'Lamia',
    category: 'Base Dungeon Monster',
    dungeon: 'Mount Kilanda (All Cycles), Lynari Desert (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Immune to Slow & Stop · Resists Fire',
    keyAttacks: 'Claw Swipe, Slow, Stop.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Misty Mount Kilanda.',
    tactics:
      'Bait her Slow or Stop cast, step outside the ring, and punish with Blizzard, Blizzara, or melee combos.',
  },
  {
    id: 'mon-44',
    name: 'Lizardman',
    category: 'Base Dungeon Monster',
    dungeon: 'Veo Lu Sluice (All Cycles), Selepation Cave (All Cycles; Spear Cycles 2–3, Mace Cycle 3)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire (Sword/Dagger, Mace & Spear variants)',
    keyAttacks: 'Dagger Slash, Mace Bash, or Spear Sweep.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Sidestep its telegraphed swing and counter with Blizzard, Blizzara, or melee combos.',
  },
  {
    id: 'mon-45',
    name: 'Lizard Mage',
    category: 'Base Dungeon Monster',
    dungeon: 'Veo Lu Sluice (All Cycles), Selepation Cave (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Fire/Fira, Blizzard, Thunder (Paralyze), Slow.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Step outside its spell ring and freeze or melee it during its cast recovery.',
  },
  {
    id: 'mon-46',
    name: 'Lizard Captain',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (All Cycles)',
    weaknessAndSpell: 'Normal · Neutral (Focus Attacks & Holy effective) · Resists Fire',
    keyAttacks: 'Dagger Slash, Curse.',
    notableDrops: 'Mythril (All Cycles), Alloy (All Cycles).',
    tactics:
      'Dodge its Curse ring and melee lunges, then counter with combos, Focus Attacks, or Holy.',
  },
  {
    id: 'mon-47',
    name: 'Lizard Skirmisher',
    category: 'Base Dungeon Monster',
    dungeon: 'Daemon’s Court (All Cycles; Standard & Gold key-bearer variants)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Fast ranged Spear Throw (does not interrupt your spell casts).',
    notableDrops: 'Boss Room Keys (Gold Skirmisher variants in Daemon’s Court).',
    tactics:
      'Track down the two Gold Skirmishers in Daemon’s Court for the boss keys and freeze them from mid-range with Blizzara or Blizzaga.',
  },
  {
    id: 'mon-48',
    name: 'Lizard Soldier',
    category: 'Base Dungeon Monster',
    dungeon: 'Daemon’s Court (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Quick Dagger Slash and Mace Bash.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Bait its fast strike, step sideways, and punish with Blizzard or a quick melee combo.',
  },
  {
    id: 'mon-49',
    name: 'Lizard Warrior',
    category: 'Base Dungeon Monster',
    dungeon: 'Daemon’s Court (All Cycles; also joins Lizardman King boss fight)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Heavy Mace Bash (high damage + Stun).',
    notableDrops: 'Mythril (All Cycles), Iron (Cycle 1), Alloy (Cycle 3).',
    tactics:
      'Wait out its long windup, step aside, and freeze or combo it during its slow recovery.',
  },
  {
    id: 'mon-50',
    name: 'Lizard Wizard',
    category: 'Base Dungeon Monster',
    dungeon: 'Daemon’s Court (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Fire/Fira, Blizzard, Thunder (Paralyze), Slow.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Sidestep its lightning and fire rings and punish with Blizzara or Focus Attacks while it casts.',
  },
  {
    id: 'mon-51',
    name: 'Mimic',
    category: 'Base Dungeon Monster',
    dungeon: 'Rare dungeon chest-trap encounter (base dungeons)',
    weaknessAndSpell: 'Normal · Physical attacks ONLY · Immune to Fire, Blizzard, Thunder, Slow, Stop, Gravity & Holy',
    keyAttacks: 'Lunging Tackle, Fire, Blizzard, Thunder.',
    notableDrops: 'Guarded chest loot.',
    remasteredNote: 'Heavily guards randomized chests throughout Rainy Ruins.',
    tactics:
      'Completely immune to magic—approach suspicious chests with a charged Focus Attack and finish with pure melee.',
  },
  {
    id: 'mon-52',
    name: 'Mu',
    category: 'Base Dungeon Monster',
    dungeon: 'River Belle Path (All Cycles; Reaver Mu add in Giant Crab)',
    weaknessAndSpell: 'Normal · Weak to Fire & Blizzard · No immunities',
    keyAttacks: 'Claw Swipe, Tail Whip (interrupts spells and Focus charges).',
    notableDrops: 'None.',
    remasteredNote: 'Returns in Falling Leaves Path (carries Gate 1’s crescent key).',
    tactics:
      'Clear Mus early in group fights so their fast Tail Whip cannot cancel your spellcasts or Focus Attacks.',
  },
  {
    id: 'mon-53',
    name: 'Lava Mu',
    category: 'Base Dungeon Monster',
    dungeon: 'Mount Kilanda (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Immune to Fire',
    keyAttacks: 'Claw Swipe, Tail Whip (interrupts casts), Fire.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Misty Mount Kilanda, popping up behind you on narrow side ledges.',
    tactics:
      'Freeze it with Blizzard or Blizzara or burst it down with melee before it disrupts your casting.',
  },
  {
    id: 'mon-54',
    name: 'Snow Mu',
    category: 'Base Dungeon Monster',
    dungeon: 'Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Immune to Blizzard',
    keyAttacks: 'Claw Swipe, Tail Whip (interrupts casts).',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Frozen Sluice.',
    tactics:
      'Punish its brief pause before striking with Fire, Fira, or quick weapon combos.',
  },
  {
    id: 'mon-55',
    name: 'Nightmare',
    category: 'Base Dungeon Monster',
    dungeon: 'Rebena Te Ra (All Cycles)',
    weaknessAndSpell: 'Ghost · Requires Holy · Immune to Slow & Stop · Neutral to elements once solid',
    keyAttacks: 'Light Kick, Dual Leg Trample, Fire Shot (Burn), Ice Shot (Freeze), Thunder Shot (Paralyze).',
    notableDrops: 'Devil’s Claw (Cycle 3 → Devil’s Earring), Mythril (Cycles 2–3).',
    remasteredNote: 'Returns in The Goblin Festival.',
    tactics:
      'Solidify it with Holy, sidestep its elemental shots when you hear its rumble, and punish with Focus Attacks or Holy.',
  },
  {
    id: 'mon-56',
    name: 'Ogre',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (All Cycles), Mount Kilanda (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Thunder · Immune to Stop · Resists Gravity',
    keyAttacks: 'Giant Punch, Hammer Swing, Hammer Ground Slam Shock Wave.',
    notableDrops:
      'Ogre Fang (Mine of Cathuriges Cycles 2–3, Mount Kilanda All Cycles → Victorious Weapon), Iron (Cycle 2), Alloy (Cycles 2–3), Mythril (Cycle 3).',
    remasteredNote:
      'Returns in Miasma Pit—drops Scarletite and Adamantite (most guides credit Ogres for Scarletite, while one credits Orcs); cast -ga spells safely from elevated catwalks.',
    tactics:
      'Bait its heavy hammer slam, back out of the shockwave, and punish its long recovery with Thunder or melee combos.',
  },
  {
    id: 'mon-57',
    name: 'Orc',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (All Cycles; Axe, Mace & Spear variants)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Overhead Axe Chop, Mace Slam, or Spear Smash, Shield Bash, running Tackle.',
    notableDrops: 'Vegetable Seed, Iron (Cycle 2), Mythril (Cycle 3).',
    tactics:
      'Wait for its slow overhead windup, sidestep, and punish with melee combos or Fire.',
  },
  {
    id: 'mon-58',
    name: 'Orc Mage',
    category: 'Base Dungeon Monster',
    dungeon: 'Mine of Cathuriges (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Fire, Blizzard, Thunder, Slow, Curse.',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Miasma Pit (adds Poison casts).',
    tactics:
      'Dodge its spell circle and rush it down with melee or Fire while it is locked in casting.',
  },
  {
    id: 'mon-59',
    name: 'Sahagin',
    category: 'Base Dungeon Monster',
    dungeon: 'Selepation Cave (All Cycles), Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Fire · Resists Blizzard',
    keyAttacks: 'Claw Swipe, Ice Spike Jab (Freeze), Blue Breath Attack, Blizzard.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Stay off its front line to avoid Freeze jabs and burn it quickly with Fire, Fira, or melee.',
  },
  {
    id: 'mon-60',
    name: 'Sahagin Lord',
    category: 'Base Dungeon Monster',
    dungeon: 'Conall Curach (All Cycles)',
    weaknessAndSpell: 'Normal · Neutral (no elemental weakness or immunity)',
    keyAttacks: 'Claw Swipe, Ice Spike Jab (Freeze), Blue Breath Attack, Blizzara.',
    notableDrops: 'Pressed Flower (All Cycles → Jade/Flower Bracer), Remedy (All Cycles → Headband of Healing/Zeal).',
    tactics:
      'Prime crafting-material farm in Conall Curach—sidestep its Blizzara circle and punish with Focus Attacks or -ga spells.',
  },
  {
    id: 'mon-61',
    name: 'Sand Sahagin',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (All Cycles)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Claw Swipe, Ice Spike Jab (Freeze), Blue Breath Attack, Blizzard.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Dodge its Blizzard ring and counter with Blizzara, Blizzaga, or melee combos.',
  },
  {
    id: 'mon-62',
    name: 'Stone Sahagin',
    category: 'Base Dungeon Monster',
    dungeon: 'Conall Curach (All Cycles; also Dragon Zombie boss adds)',
    weaknessAndSpell: 'Stone · Physical attacks + 1st-hit Gravity · Immune to Fire, Blizzard, Thunder, Slow, Stop & Holy',
    keyAttacks: 'Claw Swipe, Ice Spike Jab (Freeze), Blue Breath Attack, Blizzard.',
    notableDrops: 'Bronze (Cycle 1), Iron (Cycles 1–2), Alloy (Cycles 2–3), Mythril (Cycle 3).',
    tactics:
      'Hit once with Gravity if handy, then finish with physical combos or Focus Attacks—never waste elemental magic on it.',
  },
  {
    id: 'mon-63',
    name: 'Scorpion',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (All Cycles; also Antlion boss adds)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Resists Fire',
    keyAttacks: 'Fast lunge, Poison Sting (Poison).',
    notableDrops: 'Magicite and Gil.',
    remasteredNote: 'Returns in Moonlit Desert.',
    tactics:
      'Let its lunge whiff, then punish its long recovery with Blizzard, Blizzara, or Focus Attacks.',
  },
  {
    id: 'mon-64',
    name: 'Electric Scorpion',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (Cycles 2–3; Antlion basin Wave 2)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Immune to Thunder & Stop · Resists Fire',
    keyAttacks: 'Fast lunge, stronger Poison Sting (Poison).',
    notableDrops: 'Thunderball (Cycles 2–3).',
    tactics:
      'Bait its lunge, step aside, and freeze it with Blizzara, Blizzaga, or Focus Attacks.',
  },
  {
    id: 'mon-65',
    name: 'Rock Scorpion',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (Cycles 2–3; Antlion basin Wave 3)',
    weaknessAndSpell: 'Stone · Physical attacks + 1st-hit Gravity · Immune to Fire, Blizzard, Thunder, Slow, Stop & Holy',
    keyAttacks: 'Heavy Poison Sting (Poison).',
    notableDrops: 'Alloy (Cycles 2–3).',
    tactics:
      'Cast Gravity once to halve its small health bar, then finish with quick melee combos between stings.',
  },
  {
    id: 'mon-66',
    name: 'Shade',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]] (Club/Sword, Mace & Spear variants)',
    weaknessAndSpell: 'Ghost · Requires Holy · Immune to Gravity · Neutral to elements once solid',
    keyAttacks: 'Very heavy Club/Mace/Spear Bash, Slow, Curse.',
    notableDrops: 'Cure & Clear Magicite in [[SPOILER:The Final Mountain|Mount Vellenge]].',
    remasteredNote: 'Returns in The Goblin Festival (adds Poison and drops the 2 bone-gate keys in Goblin Lord’s arena).',
    tactics:
      'Never trade hits up close—cast Holy to solidify it, then burst it down from range with -ga spells or Focus Attacks.',
  },
  {
    id: 'mon-67',
    name: 'Skeleton',
    category: 'Base Dungeon Monster',
    dungeon: 'Tida (Cycles 2–3), Rebena Te Ra (All Cycles; Sword, Mace & Spear variants)',
    weaknessAndSpell: 'Normal · Weak to Fire · No immunities',
    keyAttacks: 'Fast Weapon Bash and Heavy Weapon Bash.',
    notableDrops: 'Gear (All Cycles → Accurate/Unfaltering Watch).',
    tactics:
      'Bait its quick swing, sidestep, and counter with Fire, Fira, or melee combos.',
  },
  {
    id: 'mon-68',
    name: 'Skeleton Mage',
    category: 'Base Dungeon Monster',
    dungeon: 'Tida (All Cycles), Rebena Te Ra (All Cycles — Random, Fire, Ice & Lightning specialists), Lynari Desert (Cycles 2–3)',
    weaknessAndSpell:
      'Normal · Standard/Random: Weak to Fire · Rebena Te Ra Fire/Ice/Lightning specialists: Weak ONLY to their OWN element; Immune to the other two elements + Slow, Stop, Gravity & Holy',
    keyAttacks: 'Fire, Blizzard, Thunder, Slow, Curse (elemental specialists spam their own element).',
    notableDrops: 'Gear (All Cycles — Standard & Random variants).',
    remasteredNote: 'Returns in Rainy Ruins.',
    tactics:
      'Dodge spell rings and rush with melee; against Rebena Te Ra’s three elemental specialists, mirror their own element back at them or rely on pure melee.',
  },
  {
    id: 'mon-69',
    name: 'Sphere',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]]',
    weaknessAndSpell: 'Flying · Requires Gravity · Immune to Slow & Stop · Resists Fire, Blizzard & Thunder',
    keyAttacks: 'Heavy Air Tackle, Poison, Slow.',
    notableDrops: 'Magicite and temporary dungeon loot.',
    tactics:
      'Cast Gravity to knock it out of the air, then finish quickly with melee or Focus Attacks before it rises again.',
  },
  {
    id: 'mon-70',
    name: 'Tentacle',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]] (Dark, Fire, Ice & Lightning variants; Fire/Ice also join [[SPOILER:Endgame Boss|Meteor Parasite]])',
    weaknessAndSpell:
      'Normal · Dark: Neutral · Fire: Weak to Blizzard, Immune to Fire · Ice: Weak to Fire, Immune to Blizzard · Lightning: Immune to Thunder (use Fire or Blizzard)',
    keyAttacks: 'Stationary close slap; Dark casts wide Slow/Stop, Fire casts Fira, Ice casts Blizzara, Lightning casts lethal Thunder/Thundara.',
    notableDrops: 'Magicite and temporary dungeon loot.',
    tactics:
      'Tentacles cannot move—bait their slow-charging spells, sidestep the targeting ring, and blast them with their opposing element or Focus Attacks.',
  },
  {
    id: 'mon-71',
    name: 'Tonberry',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:The Final Mountain|Mount Vellenge]]',
    weaknessAndSpell: 'Normal · Neutral (magic & Focus Attacks best against its high defense) · Immune to Slow, Stop & Gravity',
    keyAttacks: 'Slow relentless stalk, lethal Knife Stab / Supercharged Knife Stab, Slow.',
    notableDrops: 'Magicite and temporary dungeon loot.',
    tactics:
      'Never let it close in; kite backward and chip it down with -ga spells, Holy, or ranged Focus Attacks.',
  },
  {
    id: 'mon-72',
    name: 'Tonberry Chef',
    category: 'Base Dungeon Monster',
    dungeon: 'Moschet Manor (All Cycles — defeat all 10 room chefs to summon Gigas Lord)',
    weaknessAndSpell: 'Normal · Neutral · Immune to Slow & Stop',
    keyAttacks: 'Slow stalk, Knife Chop / Supercharged Knife Chop (Stun), Slow.',
    notableDrops: 'Yellow Feather (Cycle 3 → Chocobo Shield), Holy Water.',
    tactics:
      'Easily kited—stay at range and clear all 10 manor rooms with spells or ranged Focus Attacks to summon Gigas Lord.',
  },
  {
    id: 'mon-73',
    name: 'Zu',
    category: 'Base Dungeon Monster',
    dungeon: 'Lynari Desert (All Cycles)',
    weaknessAndSpell: 'Flying · Requires Gravity · Weak to Fire · Immune to Slow & Stop · Resists Blizzard & Thunder',
    keyAttacks: 'Air Swoop, Fire Shot (Burn), Ice Shot (Freeze), Electric Shot (Paralyze), High Energy Blast.',
    notableDrops: 'Zu’s Beak (All Cycles → Talisman of Speed), Orichalcum (Cycle 3).',
    tactics:
      'Cast Gravity to force it down to the sand, then unload Fira, Firaga, or melee combos before it takes flight again.',
  },
  {
    id: 'mon-74',
    name: 'Minion',
    spoilerAlias: 'Final Arena Minion',
    category: 'Base Dungeon Monster',
    dungeon: '[[SPOILER:Final Arena|Nest of Memories]] (and [[SPOILER:True Final Boss|Raem]] boss fight)',
    weaknessAndSpell: 'Normal · Neutral (Blue, Blue Magic, Red & Monstrous Minion variants; no elemental weaknesses or immunities)',
    keyAttacks: 'Fast tail and melee combos (Blue/Red), high-power spells (Blue Magic), crushing heavy swings (Monstrous Minion).',
    notableDrops: 'None.',
    tactics:
      'Answer [[SPOILER:Final Avatar|Mio]]’s diary questions accurately to keep extra fights to a minimum; during [[SPOILER:True Final Boss|Raem]], commit to one flank so only one respawned Minion engages at a time.',
  },

  // 25 Remastered Hard Mode Variant Monsters
  {
    id: 'hmon-01',
    name: 'White Mu',
    category: 'Hard Mode Monster',
    dungeon: 'Falling Leaves Path (Postgame)',
    weaknessAndSpell: 'Normal · Vulnerable to Fire & Blizzard (Blizzard freeze stops it fleeing) · Also called Milky Mu',
    keyAttacks: 'Flees rapidly across the side hills on sight rather than trading blows.',
    notableDrops: 'White Fur (needed for Beginnings Armor & Guard Thunder +2 gear).',
    tactics:
      'Chase it onto the side hills immediately and lock it in place with Blizzard or quick combos before it bolts out of reach.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-02',
    name: 'Yellow Goblin',
    category: 'Hard Mode Monster',
    dungeon: 'Falling Leaves Path, Pale Cave, Misty Mount Kilanda (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire & Thunder; freezable with Blizzard/Blizzara · Equip Thunder +2',
    keyAttacks: 'Trios of melee fighter, cast-interrupting rock thrower, and mage casting Thundara/Thundaga (Paralyze).',
    notableDrops: 'Blizzard, Raise & Cure Magicite; Gate key carrier in Falling Leaves Path.',
    tactics:
      'Freeze the whole trio with Blizzara or Blizzaga and eliminate the Thundaga-casting mage first so lightning cannot paralyze you.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-03',
    name: 'Red Lizardman',
    category: 'Hard Mode Monster',
    dungeon: 'Toadstool Forest, Afternoon Fort, Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Blizzard; paralyzable with Thunder/Thundara · Equip Fire +2',
    keyAttacks: 'Squads of 2 melee fighters, staggering javelin thrower, and mage casting Fira/Firaga (Burn halves defense).',
    notableDrops: 'Cure, Clear, Thunder & Raise Magicite.',
    tactics:
      'Lock down the entire squad with Thundara, wear Fire +2 so Firaga cannot melt your defense, and remove the mage and javelin thrower first.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-04',
    name: 'Purple Ochu',
    category: 'Hard Mode Monster',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire; paralyzable with Thundara · Equip Fire +2 & Poison +2',
    keyAttacks: 'Heavy long-reach vine swings, Poison, and Stop.',
    notableDrops:
      'Rainbow Stone (for Selkie ultimate weapons) plus 5 base scrolls: Angel Kit, Daemon Kit, Soul of the Dragon, Tome of Sorcery, and Zeal Kit.',
    tactics:
      'Stun it with Thundara or fight under Haste with Fira/Firaga; hunt every Purple Ochu in Foggy Swamp when farming Rainbow Stones and rare kit scrolls.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-05',
    name: 'Fire Bomb',
    category: 'Hard Mode Monster',
    dungeon: 'Toadstool Forest, Afternoon Fort, Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Blizzard & Thunder; paralyzable with Thundara (recovers fast in Afternoon Fort) · Equip Fire +2 · Also called Flame Bomb',
    keyAttacks: 'Fire spells (Burn) and volatile self-destruct explosion.',
    notableDrops: 'Cure & Raise Magicite (Afternoon Fort).',
    tactics:
      'Stun with Thundara or burst with Blizzara, then back away immediately before its death blast detonates.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-06',
    name: 'Toxic Bomb',
    category: 'Hard Mode Monster',
    dungeon: 'Miasma Pit, The Goblin Festival (Postgame)',
    weaknessAndSpell: 'Normal · Immune to Paralyze & Freeze in The Goblin Festival; resists Thunder/Blizzard locks in Miasma Pit · Equip Poison +2 · Also called Poison Bomb',
    keyAttacks: 'Poison/Bio spells, Meteor casts (Miasma Pit), heavy melee slams, and toxic death blast.',
    notableDrops: 'Guards key checkpoints in Miasma Pit.',
    tactics:
      'Wear Poison +2, attack from high catwalks with -ga spells in Miasma Pit, and retreat cleanly before its death explosion.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-07',
    name: 'Frost Bomb',
    category: 'Hard Mode Monster',
    dungeon: 'Frozen Sluice, Moonlit Desert (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire · Resists Ice · Equip Ice +2',
    keyAttacks: 'Freezing ice spells (Freeze) and chilly death explosion.',
    notableDrops: 'Gate 1 key carrier & Phoenix Down in Frozen Sluice.',
    tactics:
      'Burn it down quickly with Fira or Firaga while wearing Ice +2, then step out of range before it explodes.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-08',
    name: 'Small Flan',
    category: 'Hard Mode Monster',
    dungeon: 'Miasma Pit (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire; resists Thunder/Blizzard stun loops in Miasma Pit · Equip Poison +2 & Petrify +2',
    keyAttacks: 'Fast darting contact hits that stagger you out of swings or casts.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Clear Small Flans from elevated walkways or sweep them quickly with Fira/Firaga so they cannot interrupt you near Cockatrices.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-09',
    name: 'Blue Orc',
    category: 'Hard Mode Monster',
    dungeon: 'Miasma Pit (Postgame; also joins Orc Lord boss fight)',
    weaknessAndSpell: 'Normal · Weak to Fire; resists Thunder/Blizzard stun loops in Miasma Pit · Equip Poison +2 & Petrify +2',
    keyAttacks: 'Axe fighters inflict Fear; staff casters inflict Poison alongside heavy swings.',
    notableDrops:
      'Scarletite source is split across guides—one guide credits Miasma Pit Orcs, while most guides attribute Scarletite (and Adamantite) to Miasma Pit Ogres; clear both when farming Clavat ultimate weapons.',
    tactics:
      'Climb Area 2’s east and west stairs to rain Haste-boosted Firaga from safety above, and wear Poison +2 and Petrify +2 for the surrounding squads.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-10',
    name: 'White Bat',
    category: 'Hard Mode Monster',
    dungeon: 'Miasma Pit, Rainy Ruins (Postgame)',
    weaknessAndSpell: 'Flying · Requires Gravity (mandatory in Rainy Ruins); high damage resistance in Miasma Pit · Equip Stop +2 & Slow +2 in Rainy Ruins',
    keyAttacks: 'Interrupts spellcasting with every swoop; pairs with Stop/Slow casters in Rainy Ruins Flying Squads.',
    notableDrops: 'Crescent Key #1 in Rainy Ruins.',
    tactics:
      'Bring a Gravity Ring into Rainy Ruins, drop the Flying Squad immediately, and kill White Bat first so it cannot interrupt your casts.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-11',
    name: 'Blue Skeleton',
    category: 'Hard Mode Monster',
    dungeon: 'Oblivion Village, Frozen Sluice, Moonlit Desert (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire (Burn halves defense) · Equip Ice +2',
    keyAttacks: 'Trios of 2 swift melee Skeletons and a mage casting Blizzara/Blizzaga (Freeze).',
    notableDrops: 'Raise, Cure, Clear & elemental Magicite; Gate key carrier in Frozen Sluice.',
    tactics:
      'Wear Ice +2 so Blizzaga cannot freeze you, clear the trio before hitting Oblivion Village time orbs, and roast them with Fira or Firaga.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-12',
    name: 'Green Gremlin',
    category: 'Hard Mode Monster',
    dungeon: 'Oblivion Village (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Blizzard · Equip Ice +2 & Poison +2 for level',
    keyAttacks: 'Fast hit-and-run melee swings and quick cast disruption.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Catch it during its post-swing pause with Blizzara or quick melee combos before triggering nearby time orbs.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-13',
    name: 'Ghost Tonberry',
    category: 'Hard Mode Monster',
    dungeon: 'Dinner Party (Postgame — 3 adds during Jack Moschet Phase 1)',
    weaknessAndSpell: 'Invulnerable / Unkillable · Equip Curse +2 & Ice +2 for Jack Moschet',
    keyAttacks: 'Slow stalking advance and lethal close-range knife stabs meant to pull your focus off Jack.',
    notableDrops: 'None (cannot be defeated).',
    tactics:
      'Do not waste spells or swings on Ghost Tonberries—kite wide around them and pour all damage directly into Jack Moschet.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-14',
    name: 'Red Gigas',
    category: 'Hard Mode Monster',
    dungeon: 'Frozen Sluice (Postgame; 2 also join Ice Golem boss fight)',
    weaknessAndSpell: 'Normal · Weak to Fire (Burn halves its high defense) · Equip Ice +2 & Slow +2',
    keyAttacks: 'Exhales Slow fumes, heavy sweeping punches, and Freeze danger alongside Ice Golem.',
    notableDrops:
      'Time Shard (for Silver Armor/Guard Stop +2 gear) plus rare base Artifacts (Chicken Knife, Dark Matter, Heavy Armband, Ogrekiller, Rat’s Tail, Twisted Headband, Wonder Wand).',
    tactics:
      'Burn it down with Fira or Firaga so Burn halves its heavy defense; eliminate both Red Gigas adds first inside Ice Golem’s arena.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-15',
    name: 'Purple Gigas',
    category: 'Hard Mode Monster',
    dungeon: 'Pale Cave (Postgame)',
    weaknessAndSpell: 'Normal · Weak to Fire; resists Blizzara freeze · Equip Thunder +2 & Ice +2',
    keyAttacks: 'High defense, crushing melee slams, and heavy strikes that can smash glowing gate rocks.',
    notableDrops: 'Gigas Claw; Blizzard Magicite at Gate 1.',
    tactics:
      'Do not rely on Blizzara to freeze it—flank behind its slow slam and burn it down with Fira or Focus Attacks.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-16',
    name: 'Purple Lamia',
    category: 'Hard Mode Monster',
    dungeon: 'Afternoon Fort (Postgame; respawning add during Lizard Queen)',
    weaknessAndSpell: 'Normal · Weak to Blizzard; stunnable with Thundara · Equip Fire +2',
    keyAttacks: 'Casts Firaga and Slow alongside strong melee strikes.',
    notableDrops:
      'Star Shard (for Cursed Robe/Guard Petrify +2 gear) plus rare base Artifacts (Chicken Knife, Dark Matter, Giant’s Glove, Gold Hairpin, Rat’s Tail, Red Slippers, Twisted Headband).',
    tactics:
      'Wear Fire +2, lock her down with Thundara, and sweep every Purple Lamia along the northern ramparts when farming Star Shards.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-17',
    name: 'Gold Behemoth',
    category: 'Hard Mode Monster',
    dungeon: 'Misty Mount Kilanda (Postgame; 3 in Area 2 plus Red Giant boss add)',
    weaknessAndSpell: 'Normal · Weak to Blizzard and freezable with Blizzara · Equip Thunder +2',
    keyAttacks: 'Electrifying horn slash, heavy kicks, and Meteor casts (boss add).',
    notableDrops: 'Regal Horn (for Yuke Lustrous Sallet / Glorious Helm) and Adamantite.',
    tactics:
      'Wear Thunder +2 and freeze it repeatedly with Haste + Blizzara; inside Red Giant’s arena, tag both the boss and Gold Behemoth with Blizzara together.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-18',
    name: 'Dark Sahagin',
    category: 'Hard Mode Monster',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Normal · Paralyzable with Thundara (single Thunder is not enough) · Equip Fire +2 · Also called Black Sahagin',
    keyAttacks: 'Casts Fira, mid-range breath, and melee lunges.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Wear Fire +2 and use fused Thundara—not single Thunder—to paralyze it safely before closing in.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-19',
    name: 'Tiny Toad',
    category: 'Hard Mode Monster',
    dungeon: 'Foggy Swamp (Postgame)',
    weaknessAndSpell: 'Normal · Stunnable with Thunder/Thundara · Equip Fire +2 & Poison +2 · Also called Petit Toad',
    keyAttacks: 'Quick hopping movement and Poison casts.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Tag it with Thunder or Thundara and sweep it quickly before its Poison casts pile up alongside swamp squads.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-20',
    name: 'Tiny Cactuar',
    category: 'Hard Mode Monster',
    dungeon: 'Moonlit Desert (Postgame — Area 3 boss-pit Wave 1, ×3)',
    weaknessAndSpell: 'Normal · Weak to Fire (Fira/Firaga) · Resists Thunder · Equip Ice +2 for later pit waves',
    keyAttacks: 'Fast dashes and quick needle volleys.',
    notableDrops: 'None (clears Wave 1 of the pre-boss pit).',
    tactics:
      'Cast Haste before dropping into the pit and sweep all three quickly with Fira or Firaga so you enter the Gigantuar wave with full health.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-21',
    name: 'Flower Cactuar',
    category: 'Hard Mode Monster',
    dungeon: 'Moonlit Desert (Postgame — Area 1 plus Antlion boss add)',
    weaknessAndSpell: 'Normal · Weak to Fire (Haste + Fira/Firaga) · Equip Ice +2',
    keyAttacks: 'Very fast dashes, needle shower, and near-instant Blizzara (Freeze).',
    notableDrops: 'Gold Needle (for Lilty Glorious Gauntlets & Yuke Wiseman’s Soul) and Adamantite.',
    tactics:
      'Equip Ice +2 so its near-instant Blizzara cannot freeze you, cast Haste, and burn it down immediately with Fira or Firaga—especially inside Antlion’s boss pit.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-22',
    name: 'Gigantuar',
    category: 'Hard Mode Monster',
    dungeon: 'Moonlit Desert (Postgame — Area 1 plus Area 3 boss-pit Wave 3, ×3)',
    weaknessAndSpell: 'Normal · Weak to Fire (Haste + Fira/Firaga) · Equip Ice +2',
    keyAttacks: 'Heavy Blizzaga casts (Freeze) and relentless needle pressure.',
    notableDrops:
      'Zen Crafting scroll (Remastered-new Yuke scroll → Wiseman’s Soul, crafted at Shella for 50,000 Gil) plus 5 base scrolls: Designer Goggles, Fashion Kit, Designer Glasses (one guide lists Healing Kit instead), Secrets of Speed, and Secrets of Wisdom.',
    tactics:
      'Wear Ice +2 to shrug off Blizzaga, keep Haste active, and chain Fira or Firaga—farm the Area 1 Gigantuar and boss-pit Wave 3 trio until Zen Crafting drops.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-23',
    name: 'Dark Ahriman',
    category: 'Hard Mode Monster',
    dungeon: 'Rainy Ruins (Postgame — 4-unit Flying Squads)',
    weaknessAndSpell: 'Flying · Requires Gravity (bring Gravity Ring) · Weak to Fire · Equip Stop +2 & Slow +2',
    keyAttacks: 'Staggering melee swoops and coordinated Slow/Stop squad casting.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Ground the Flying Squad with Gravity, clear White Bat and Mosquito first, then burn Dark Ahriman down with Fira or melee.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-24',
    name: 'Tiny Abaddon',
    category: 'Hard Mode Monster',
    dungeon: 'Rainy Ruins (Postgame — 4-unit Flying Squads)',
    weaknessAndSpell: 'Flying · Requires Gravity (bring Gravity Ring) · Weak to Fire · Equip Stop +2 & Slow +2',
    keyAttacks: 'High-endurance flyer that soaks hits while its squad casts Slow and Stop.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Drop the Flying Squad with Gravity, eliminate the faster threats first, and finish Tiny Abaddon last with Fire or melee combos.',
    editionOnly: 'remastered',
  },
  {
    id: 'hmon-25',
    name: 'Mosquito',
    category: 'Hard Mode Monster',
    dungeon: 'Rainy Ruins (Postgame — 4-unit Flying Squads)',
    weaknessAndSpell: 'Flying · Requires Gravity (bring Gravity Ring) · Weak to Fire · Equip Stop +2 & Slow +2',
    keyAttacks: 'Does not stagger when struck and deals heavy direct diving damage.',
    notableDrops: 'Magicite and Gil.',
    tactics:
      'Kill Mosquito second—right after White Bat—once Gravity drops the Flying Squad so its unstaggerable dives cannot shred your health.',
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
