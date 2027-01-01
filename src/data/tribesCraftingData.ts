import type {
  AlchemistRankEntry,
  CraftingMaterialSource,
  FamilyTradeEntry,
  HardModeScrollMapEntry,
  TribeEntry,
} from '../types/guide';

export const TRIBES: TribeEntry[] = [
  {
    id: 'clavat',
    name: 'Clavat',
    baseStats: 'STR 6 · DEF 7 · MAG 13 · 8 Hearts',
    gearType: 'Sword & Shield',
    defendAction: 'Raises Shield to block frontal physical and magical projectile attacks.',
    magicTimingAndRange: 'Startup 0.40s · +0.17s release delay · +5 spell range bonus',
    focusHighlight:
      'Bash, Piercing Sweep, Power Slash, Shadowblade, Soulshot (range 60; common swords range 35–50). Male Clavats have the fastest normal 3-hit melee combo.',
    remasteredUltimateWeapons: 'Lunathorn & Blaze Nova — Miasma Pit scrolls (forged at Marr’s Pass Blacksmith, 65,000 Gil).',
    soloAndCoopRole:
      'Safest all-rounder for solo completionists; high DEF and reliable shield block forgive errors while retaining strong Cure/Fira casting. Flexible frontline or caster reserve in co-op.',
  },
  {
    id: 'lilty',
    name: 'Lilty',
    baseStats: 'STR 8 · DEF 8 · MAG 10 · 8 Hearts',
    gearType: 'Spear & Gloves',
    defendAction: 'Blocks frontal attacks with the spear.',
    magicTimingAndRange: 'Startup 0.50s · +0.50s release delay · No range bonus (+0)',
    focusHighlight:
      'Avalanche, Bladestorm, Cross Slash, Cyclone Slash, Pulse Thrust (range 60), Psi Blast (range 70). Long melee reach and highest base STR/DEF.',
    remasteredUltimateWeapons: 'Laevatein & Daybreak — Moonlit Desert scrolls (forged at Marr’s Pass Blacksmith, 65,000 Gil).',
    soloAndCoopRole:
      'Dedicated frontline fighter. Great for early survival and clearing regular enemies; in solo play, pair Elemental Magic Strikes and permanent Magicite Rings to handle flying or ghostly enemies.',
  },
  {
    id: 'yuke',
    name: 'Yuke',
    baseStats: 'STR 5 · DEF 5 · MAG 15 · 8 Hearts',
    gearType: 'Hammer & Helmet',
    defendAction: 'Vanishes completely while held—100% invulnerable to damage while active.',
    magicTimingAndRange: 'Startup 0.33s · 0.00s release delay · +10 spell range bonus',
    focusHighlight:
      'Magic Bomb (scales 20/40/80), Power Bomb, Shock Bomb, Wave Bomb — all short hammer range (30). Relies on spells over melee.',
    remasteredUltimateWeapons:
      'Queen Rouge, Frost Magia & Evil Keraunos — Misty Mount Kilanda scrolls (forged at Marr’s Pass Blacksmith, 65,000 Gil).',
    soloAndCoopRole:
      'Fastest, longest-range spellcaster in the game. Fragile in Year 1 before permanent Magicite Rings unlock, then becomes the strongest spellcaster and Spell Fusion partner (and a safe Chalice carrier).',
  },
  {
    id: 'selkie',
    name: 'Selkie',
    baseStats: 'STR 7 · DEF 6 · MAG 12 · 8 Hearts',
    gearType: 'Racket & Belt',
    defendAction: 'Acrobatic Backflip—invulnerable during the brief leap with a short vulnerable landing recovery.',
    magicTimingAndRange: 'Startup 0.33s · +0.33s release delay · No range bonus (+0)',
    focusHighlight:
      'Fastest Focus Attack charge of any tribe! Aura Blast & Dual Blast (range 65), Power Kick & Stampede (range 55), Meteor Blast (range 45, Unstoppable type).',
    remasteredUltimateWeapons: 'Faerie Tail & Evergreen — Foggy Swamp scrolls (forged at Marr’s Pass Blacksmith, 65,000 Gil).',
    soloAndCoopRole:
      'High-mobility skirmisher that rewards active play. Ranged ballistic Focus Attacks and rapid Magic Strikes shred bosses without waiting on long spell release windows.',
  },
];

export const FOCUS_ATTACK_CLASSES: { type: string; rule: string }[] = [
  { type: 'Move', rule: 'Charge may be interrupted; colliding with a foe en route hits that foe.' },
  { type: 'Charge', rule: 'Cannot be interrupted; target-radius burst can knock foes back.' },
  { type: 'Leaping', rule: 'Cannot be interrupted; colliding mid-leap hits the encountered foe.' },
  { type: 'Unstoppable', rule: 'Cannot be interrupted; hits both an intervening enemy and the aimed target.' },
];

export const FAMILY_TRADES: FamilyTradeEntry[] = [
  {
    id: 'trade-alchemist',
    name: 'Alchemist',
    mandatoryFor100: true,
    roleSummary: 'Awards 1 unique crafting scroll per annual production rank (Ranks 1–12 across Years 2–13).',
    rankProgression:
      'Rank 0 (Yr 1) → Rank 3 Flame Craft (Yr 4) → Rank 6 Frost Craft (Yr 7) → Rank 11 Ring of Invincibility (Yr 12) → Rank 12 Greatest Weapon (Yr 13).',
    criticalTip:
      'KEY TRADE & MISSABLE: Talk ONLY to the Alchemist father once each year (and speak a second time to claim that year’s scroll). Do NOT reply to family letters or talk to siblings on your Alchemist so your bond does not max out early, and never advance to Rank 12 without claiming Ring of Invincibility at Rank 11.',
  },
  {
    id: 'trade-blacksmith',
    name: 'Blacksmith',
    mandatoryFor100: true,
    roleSummary: 'Forges weapons, armor, shields, gloves, helmets, and belts in Tipa.',
    rankProgression:
      'Lv. 0: Novice/Warrior/Bronze/Iron · Lv. 1: Master’s/Mythril · Lv. 2: Legendary/Diamond · Lv. 3 (Yr 4): Greatest Weapon (Ultima Weapon).',
    criticalTip:
      'MANDATORY: Level to Lv. 3 by Year 4 to forge Greatest Weapon (Ultima Weapon). Family-mail missables: reply “You keep the item” for the Treasured weapon, and save the bad-back letter until you bring a Cycle 3 Orc Belt from Mine of Cathuriges for the Father’s weapon (wrong replies lock both out).',
    remasteredNote:
      'Remastered: the 9 Hard Mode Ultimate Weapons are forged at Marr’s Pass Blacksmith for 65,000 Gil each.',
  },
  {
    id: 'trade-tailor',
    name: 'Tailor',
    mandatoryFor100: true,
    roleSummary: 'Crafts accessories, elemental charms, tribe-specific kits, and Force Ring.',
    rankProgression:
      'Lv. 0: Flame/Frost/Lightning Craft, Clockwork · Lv. 1: Blue Yarn, Tomes, Fiend/Faerie Kits, Eyewear/Goggles · Lv. 2: White Yarn, Gold Craft, Secrets, Daemon/Angel Kits, Designer · Lv. 3 (Yr 4): Ring of Invincibility (Force Ring).',
    criticalTip:
      'MANDATORY: Only a Lv. 3 Tailor can forge Ring of Invincibility into Force Ring (requires Orichalcum + Dark Sphere).',
  },
  {
    id: 'trade-merchant',
    name: 'Merchant',
    mandatoryFor100: true,
    roleSummary: 'Expands Tipa’s item/material stock with steep family discounts.',
    rankProgression: 'Lv. 0–2: Basic and mid-tier crafting materials & discounts · Lv. 3 (Yr 4): Sells Dark Sphere & Ultimite!',
    criticalTip:
      'MANDATORY: Lv. 3 Merchant is the reliable vendor for Dark Sphere (Force Ring) and Ultimite (Ultima Weapon).',
  },
  {
    id: 'trade-farmer',
    name: 'Farmer',
    mandatoryFor100: false,
    roleSummary: 'Provides Wheat that interacts with the Miller to bake Bannock.',
    rankProgression: 'Relationship improves yearly Wheat output; pairs with Miller for free healing food.',
    criticalTip: 'Optional for 100% gear/trophies—fill slots 5–8 only after securing the 4 mandatory production trades.',
  },
  {
    id: 'trade-miller',
    name: 'Miller',
    mandatoryFor100: false,
    roleSummary: 'Mills Wheat into Flour and supplies Bannock bread.',
    rankProgression: 'Relationship expands Flour/Bannock yield when paired with a Farmer household.',
    criticalTip: 'Optional food support trade; not required for any Artifact, Ultimate Weapon, or Trophy.',
  },
  {
    id: 'trade-fisherman',
    name: 'Fisherman',
    mandatoryFor100: false,
    roleSummary: 'Delivers free annual Fish servings based on family relationship.',
    rankProgression: 'Higher relationship increases yearly Fish gifts.',
    criticalTip: 'Optional food trade—nice flavor for an 8-character Tipa town, zero 100% lockouts.',
  },
  {
    id: 'trade-rancher',
    name: 'Rancher',
    mandatoryFor100: false,
    roleSummary: 'Supplies annual Meat gifts and begins providing Milk after Year 3.',
    rankProgression: 'Annual Meat from Year 2; Milk unlocks after Year 3.',
    criticalTip: 'Optional food trade—keep your first 4 slots strictly for Alchemist, Blacksmith, Tailor, and Merchant.',
  },
];

export const ALCHEMIST_LADDER: AlchemistRankEntry[] = [
  { calendarYear: 'Year 1', rank: 0, scrollName: 'None (Create Alchemist & talk to father in Year 1)' },
  { calendarYear: 'Year 2', rank: 1, scrollName: 'Iron Armor' },
  { calendarYear: 'Year 3', rank: 2, scrollName: 'Warrior’s Weapon' },
  { calendarYear: 'Year 4', rank: 3, scrollName: 'Flame Craft' },
  { calendarYear: 'Year 5', rank: 4, scrollName: 'Clockwork' },
  { calendarYear: 'Year 6', rank: 5, scrollName: 'Mythril Armor' },
  { calendarYear: 'Year 7', rank: 6, scrollName: 'Frost Craft' },
  { calendarYear: 'Year 8', rank: 7, scrollName: 'Lightning Craft' },
  { calendarYear: 'Year 9', rank: 8, scrollName: 'Master’s Weapon' },
  { calendarYear: 'Year 10', rank: 9, scrollName: 'Ring of Light' },
  { calendarYear: 'Year 11', rank: 10, scrollName: 'Diamond Armor' },
  {
    calendarYear: 'Year 12',
    rank: 11,
    scrollName: 'Ring of Invincibility → Force Ring (Lv. 3 Tailor + Orichalcum + Dark Sphere)',
    missableWarning:
      'PERMANENTLY MISSABLE! One per save file. Claim this scroll from Alchemist Dad at Rank 11 BEFORE advancing to Rank 12, or Ring of Invincibility is lost forever!',
  },
  {
    calendarYear: 'Year 13',
    rank: 12,
    scrollName: 'Greatest Weapon → Tribe Ultima Weapon (Lv. 3 Blacksmith + Ultimite + Orichalcum)',
    missableWarning:
      'One per save file! Deposit the scroll + materials into Storage Mog BEFORE crafting if another character should own it—forged gear CANNOT be transferred!',
    gcnMissableWarning:
      'One per save file! Forged gear cannot be traded—transfer the scroll and materials to the recipient character (via 2 GBAs + Link Cables in local co-op) BEFORE crafting!',
  },
];

export const STORAGE_MOG_RULES: string[] = [
  'Location (Remastered): Storage Mog stands just past the entrance bridge of Tipa Village and serves all 8 characters on your save file.',
  'What CAN transfer: Crafting Scrolls, Materials, Food/Consumables, Gil, and purchased DLC items (auto-delivered to Storage Mog).',
  'Automatic Save-Wide Sharing: All Memory Crystals (Mimic skins) are shared across all 8 Tipa characters automatically without Storage Mog.',
  'CRITICAL — Crafted Gear CANNOT Transfer: Forged Weapons, Armor, Shields/Gloves/Helmets/Belts, and Accessories (including Force Ring & Ultima Weapon) are permanently bound to the crafter! Always deposit the Scroll, Materials, and Gil into Storage Mog first, then switch to the recipient character to forge.',
  'Character-Bound Artifacts: Permanent Dungeon Artifacts cannot be transferred between characters or traded online.',
  'Online Co-Op Limit: Remastered removes player-to-player gear/material trading online (only food and temporary Magicite can be dropped inside dungeons).',
  'GameCube Original Difference: No Storage Mog NPC exists on GameCube—moving scrolls/items between your 8 characters requires local multiplayer with at least 2 GBAs + 2 Link Cables to drop and pick up items.',
];

const SHARED_COLLECTOR_NOTES: string[] = [
  'Early Cycle 1–2 collector scrolls (Novice’s Weapon, Bronze Armor, Bronze Gloves, Bronze Sallet, Bronze Belt, and Iron Shield): outclassed quickly in stats, but permanently drop out of River Belle Path, Mushroom Forest, Goblin Wall (Cycle 1), and Mine of Cathuriges (Cycle 2) chests once those dungeons reach Cycle 3.',
  'Mid-to-late Cycle 1–2 scrolls: Eyewear Techniques (Twisted Spectacles, Daemon’s Court Cycles 1–2) and Eternal Armor (Eternal Mail, Conall Curach and Lynari Desert Cycles 1–2) stop appearing in Cycle 3.',
  'Eternal Sallet (Eternal Helm for Yukes): open Rebena Te Ra’s armor-scroll chests in Cycles 1–2; it disappears from Rebena Te Ra in Cycle 3 (one older guide lists it in Cycle 3 Conall Curach or Daemon’s Court, so grab it early to be safe).',
  'Blacksmith family-mail weapons (Treasured & Father’s): permanently missable on the wrong reply—answer “You keep the item” for the Treasured weapon, and hold onto your father’s bad-back letter until you obtain a Cycle 3 Orc Belt from Mine of Cathuriges to receive the Father’s weapon.',
];

export const COLLECTOR_CYCLE_MISSABLE_NOTES: string[] = [
  ...SHARED_COLLECTOR_NOTES,
  'Alchemist Rank 11 & Rank 12 scrolls: claim Ring of Invincibility (Force Ring) at Rank 11 before advancing to Rank 12 or lose it forever; deposit Greatest Weapon (Ultima Weapon) and its materials in Storage Mog before crafting if another character should own it.',
];

export const COLLECTOR_CYCLE_MISSABLE_NOTES_GCN: string[] = [
  ...SHARED_COLLECTOR_NOTES,
  'Alchemist Rank 11 & Rank 12 scrolls: claim Ring of Invincibility (Force Ring) at Rank 11 before advancing to Rank 12 or lose it forever; forged gear cannot be traded, so pass Greatest Weapon (Ultima Weapon) and its materials to the intended character in local co-op (2 GBAs + Link Cables) before crafting.',
];

export const KEY_CRAFTING_MATERIALS: CraftingMaterialSource[] = [
  {
    id: 'mat-shiny-shard',
    material: 'Shiny Shard',
    usedFor: 'Gold Mail (plus early collector gold armor)',
    sources:
      'Cycles 1–2 only in Tida, Goblin Wall (Cycle 1), and Mine of Cathuriges (Cycle 2) chests and monster drops (Goblin Chieftain C1–2, Stone Hedgehog C2, Hell Plant C1, Bomb C1); in Cycle 3, only rare Marr’s Pass road events can gift it.',
  },
  {
    id: 'mat-mythril',
    material: 'Mythril',
    usedFor: 'Mythril weapons & armor and mid-tier tribal gear',
    sources:
      'Goblin Wall, Tida, Selepation Cave, Daemon’s Court, and Mount Kilanda (all cycles); sold by Tipa Merchant (Lv. 1+), Marr’s Pass, Alfitaria, Fields of Fum, and Leuda.',
    remasteredNote:
      'Also crafts Chronicle / Vanitas / Acies +2 resistance sets and drops from Falling Leaves Path, Toadstool Forest, and Oblivion Village chests.',
  },
  {
    id: 'mat-diamond-ore',
    material: 'Diamond Ore',
    usedFor: 'Diamond Armor, Diamond Shield, and high-tier defensive sets',
    sources:
      'Goblin Wall, Conall Curach, and Rebena Te Ra (Cycles 2–3); Mushroom Forest and Mine of Cathuriges (Cycle 3); Behemoth (Cycles 2–3), Stone Hedgehog, Stone Plant, Gargoyle, Ghost, Wraith, Cockatrice, and Abaddon.',
  },
  {
    id: 'mat-orichalcum',
    material: 'Orichalcum',
    usedFor:
      'Force Ring, Ultima Weapon, Legendary / Dark / Hero’s / Celestial / Lunar weapons, and Diamond gear',
    sources:
      'Behemoth in Conall Curach (all cycles — fastest farm), Zu in Lynari Desert (Cycle 3), plus chests in Conall Curach (all), Lynari Desert, Goblin Wall, Mushroom Forest, and Mine of Cathuriges (Cycles 2–3).',
    remasteredNote:
      'Also crafts Chronicle & Acies weapons and appears in Falling Leaves Path, Toadstool Forest, and Oblivion Village chests.',
  },
  {
    id: 'mat-ultimite-dark-sphere',
    material: 'Ultimite & Dark Sphere',
    usedFor: 'Ultimite → Ultima Weapon (Greatest Weapon); Dark Sphere → Force Ring (Ring of Invincibility)',
    sources:
      'Not dropped by monsters. Bought exclusively from your Tipa Merchant at Lv. 3 (Year 4 onward) for 50,000 Gil each.',
  },
  {
    id: 'mat-boss-weapons',
    material: 'Cycle 3 Boss Spoils — Ultimate Weapons (Ancient Sword · Cursed Crook · Red Eye · Dragon’s Fang · Wind Crystal · Desert Fang)',
    usedFor:
      'Ragnarok (Ancient Sword + Cursed Crook), Longinus (Red Eye + Dragon’s Fang), Dragoon’s Spear (Dragon’s Fang), and Dreamcatcher (Wind Crystal + Desert Fang)',
    sources:
      'Cycle 3 top boss clear sets: Ancient Sword (River Belle Path), Cursed Crook (Goblin Wall), Red Eye (Mount Kilanda), Dragon’s Fang (Conall Curach), Wind Crystal (Selepation Cave), Desert Fang (Lynari Desert).',
    remasteredNote:
      'Dragon’s Fang also crafts Lilty postgame gear (Laevatein, Daybreak, Glorious Gauntlets) and Wind Crystal also crafts Selkie postgame gear (Faerie Tail, Evergreen, Glorious Belt).',
  },
  {
    id: 'mat-boss-armor',
    material: 'Cycle 3 Boss Spoils — Armor & Emblems (Lord’s Robe · King’s Scale · Orc Belt · Green Sphere · Hard Shell)',
    usedFor:
      'Gaia Plate (Lord’s Robe + King’s Scale), Dragon’s Heart (Orc Belt + Dragon’s Fang), Thief’s Emblem (Orc Belt + Green Sphere + Wind Crystal), and Father’s weapon mail (Orc Belt)',
    sources:
      'Cycle 3 top boss clear sets: Lord’s Robe (Moschet Manor), King’s Scale (Daemon’s Court), Orc Belt (Mine of Cathuriges), Green Sphere (Veo Lu Sluice). Hard Shell drops from Blazer Beetles in Selepation Cave & Mount Kilanda (all cycles).',
    remasteredNote:
      'Hard Shell also drops from Miasma Pit chests and forges Clavat ultimate swords (Lunathorn, Blaze Nova) and Glorious Bird.',
  },
  {
    id: 'mat-boss-magic',
    material: 'Cycle 3 Boss Spoils — Magic & Tribal Gear (Malboro Seed · Dweomer Spore · Ethereal Orb · Yellow Feather)',
    usedFor:
      'Elemental’s Soul (Malboro Seed + Dweomer Spore + Ethereal Orb), Bishop’s Soul (Cursed Crook), and Chocobo Shield (Yellow Feather)',
    sources:
      'Cycle 3 top boss clear sets: Malboro Seed (Mushroom Forest), Dweomer Spore (Tida), Ethereal Orb (Rebena Te Ra). Yellow Feather drops from Tonberry Chefs in Moschet Manor (Cycle 3).',
    remasteredNote:
      'Dweomer Spore also crafts Wiseman’s Soul (from Zen Crafting), and Ethereal Orb also crafts Yuke ultimate hammers (Queen Rouge, Frost Magia, Evil Keraunos) and Glorious Helm.',
  },
  {
    id: 'mat-hm-scarletite',
    material: 'Scarletite',
    usedFor: 'Clavat Hard Mode ultimate swords: Lunathorn & Blaze Nova (2× each)',
    sources: 'Miasma Pit — dropped by Ogres (one guide reports Orcs instead).',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-adamantite',
    material: 'Adamantite',
    usedFor: 'All 9 Remastered Hard Mode Ultimate Weapons (2× each at Marr’s Pass Blacksmith, 65,000 Gil)',
    sources:
      'Chests in Miasma Pit, The Goblin Festival, Foggy Swamp, and Rainy Ruins; drops from Ogres (Miasma Pit), Gold Behemoths (Misty Mount Kilanda), and Flower Cactuars (Moonlit Desert).',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-electrum',
    material: 'Electrum',
    usedFor:
      'All 4 Glorious tribal pieces (1× each) and all 4 high-tier resistance sets: Pom-Pom/Moogle, Valkyrie, Dragon, and Heretical (2× each)',
    sources:
      'Chests across Miasma Pit, The Goblin Festival, Dinner Party, Frozen Sluice (chests & melted ice barriers), Pale Cave, Afternoon Fort, Misty Mount Kilanda, Foggy Swamp, Moonlit Desert, and Rainy Ruins.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-white-fur',
    material: 'White Fur',
    usedFor: 'Chronicle Mail (3×) & Chronicle guard gear (2×) — Thunder +2 set',
    sources: 'Falling Leaves Path — dropped by fleeing White Mus and offered in the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-blaze-mushroom',
    material: 'Blaze Mushroom',
    usedFor: 'Vanitas Mail (3×) & Vanitas guard gear (2×) — Fire +2 set',
    sources: 'Toadstool Forest — treasure chests and the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-time-shard',
    material: 'Time Shard',
    usedFor: 'Valkyrie Mail (1×) & Valkyrie guard gear (2×) — Stop +2 set (essential for Rainy Ruins)',
    sources: 'Frozen Sluice — dropped by Red Gigas, found in chests, and offered in the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-star-shard',
    material: 'Star Shard',
    usedFor: 'Heretical Robe (2×) & Heretical guard gear (1×) — Petrify +2 set (Miasma Pit, Goblin Lord & Green Dragon)',
    sources: 'Afternoon Fort — dropped by Purple Lamias and offered in the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-regal-horn',
    material: 'Regal Horn',
    usedFor: 'Glorious Helm (2×, Yuke-only, Spell Range UP — also needs Electrum + Ethereal Orb)',
    sources: 'Misty Mount Kilanda — dropped by Gold Behemoths.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-abyss-eye',
    material: 'Abyss Eye',
    usedFor: 'All 3 Yuke ultimate hammers (Queen Rouge, Frost Magia, Evil Keraunos — 2× each) and Wiseman’s Soul (2×)',
    sources: 'Misty Mount Kilanda — treasure chests.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-rainbow-stone',
    material: 'Rainbow Stone',
    usedFor: 'Selkie Hard Mode ultimate rackets: Faerie Tail & Evergreen (2× each)',
    sources: 'Foggy Swamp — dropped by Purple Ochus and offered in the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-gold-needle',
    material: 'Gold Needle',
    usedFor: 'Glorious Gauntlets (2×, Lilty-only, Focus Range UP) and Wiseman’s Soul (1×, Yuke-only, Spell Damage UP)',
    sources: 'Moonlit Desert — dropped by Flower Cactuars.',
    editionOnly: 'remastered',
  },
  {
    id: 'mat-hm-dusk-sand',
    material: 'Dusk Sand',
    usedFor: 'Lilty Hard Mode ultimate spears: Laevatein & Daybreak (2× each)',
    sources: 'Moonlit Desert — treasure chests and the 4-slot boss completion set.',
    editionOnly: 'remastered',
  },
];

export const HARD_MODE_SCROLL_MAP: HardModeScrollMapEntry[] = [
  {
    id: 'hm-scroll-01',
    dungeon: 'Falling Leaves Path',
    scrollName: 'Beginnings Weapon',
    craftedGear: 'Chronicle Sword / Lance / Bird / Leaf',
    effectAndCost: '33 ATK (Orichalcum ×2, Hard Driftwood, Stream Water)',
  },
  {
    id: 'hm-scroll-02',
    dungeon: 'Falling Leaves Path',
    scrollName: 'Beginnings Armor',
    craftedGear: 'Chronicle Mail',
    effectAndCost: '25 DEF, Thunder +2 (Mythril, White Fur ×3)',
  },
  {
    id: 'hm-scroll-03',
    dungeon: 'Falling Leaves Path',
    scrollName: 'Beginnings Guard',
    craftedGear: 'Storm Chronicle / Chronicle Gauntlets / Helm / Belt',
    effectAndCost: '20 DEF, Thunder +2 (Mythril, White Fur ×2)',
  },
  {
    id: 'hm-scroll-04',
    dungeon: 'Toadstool Forest',
    scrollName: 'Empty Weapon',
    craftedGear: 'Vanitas Sword / Lance / Soul / Paddle',
    effectAndCost: '33 ATK (Hollow Onyx ×3, Chipped Gear)',
  },
  {
    id: 'hm-scroll-05',
    dungeon: 'Toadstool Forest',
    scrollName: 'Empty Armor',
    craftedGear: 'Vanitas Mail',
    effectAndCost: '25 DEF, Fire +2 (Mythril, Blaze Mushroom ×3)',
  },
  {
    id: 'hm-scroll-06',
    dungeon: 'Toadstool Forest',
    scrollName: 'Empty Guard',
    craftedGear: 'Vanitas Shield / Gauntlets / Helm / Belt',
    effectAndCost: '20 DEF, Fire +2 (Mythril, Blaze Mushroom ×2)',
  },
  {
    id: 'hm-scroll-07',
    dungeon: 'Miasma Pit',
    scrollName: 'Twilight Weapon (Clavat)',
    craftedGear: 'Lunathorn',
    effectAndCost: '57 ATK, Glanzshot · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Scarletite ×2, Hard Shell)',
  },
  {
    id: 'hm-scroll-08',
    dungeon: 'Miasma Pit',
    scrollName: 'Dawn Weapon (Clavat)',
    craftedGear: 'Blaze Nova',
    effectAndCost: '57 ATK, Assault · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Scarletite ×2, Hard Shell)',
  },
  {
    id: 'hm-scroll-09',
    dungeon: 'Miasma Pit',
    scrollName: 'Lustrous Bird (Clavat)',
    craftedGear: 'Glorious Bird',
    effectAndCost: '28 DEF shield (Electrum, Golden Feather ×2, Hard Shell)',
  },
  {
    id: 'hm-scroll-10',
    dungeon: 'Oblivion Village',
    scrollName: 'Noble Weapon',
    craftedGear: 'Acies Fang / Lance / Horn / Racket',
    effectAndCost: '33 ATK (Orichalcum ×2, Damascus Steel, White Coral)',
  },
  {
    id: 'hm-scroll-11',
    dungeon: 'Oblivion Village',
    scrollName: 'Noble Armor',
    craftedGear: 'Acies Mail',
    effectAndCost: '25 DEF, Ice +2 (Mythril, Diamond ×3)',
  },
  {
    id: 'hm-scroll-12',
    dungeon: 'Oblivion Village',
    scrollName: 'Noble Guard',
    craftedGear: 'Acies Shield / Gauntlets / Helm / Sash',
    effectAndCost: '20 DEF, Ice +2 (Mythril, Diamond ×2)',
  },
  {
    id: 'hm-scroll-13',
    dungeon: 'Dinner Party',
    scrollName: 'Copycat Moogle',
    craftedGear: 'Pom-Pom Cloak',
    effectAndCost: '25 DEF, Curse +2 (Electrum ×2, Moonstone ×3, White Veil)',
  },
  {
    id: 'hm-scroll-14',
    dungeon: 'Dinner Party',
    scrollName: 'Kupo Guard',
    craftedGear: 'Moogle Shield / Gauntlets / Visor / Sash',
    effectAndCost: '23 DEF, Curse +2 (Electrum ×2, Moonstone ×3, White Veil)',
  },
  {
    id: 'hm-scroll-15',
    dungeon: 'Frozen Sluice',
    scrollName: 'Silver Armor',
    craftedGear: 'Valkyrie Mail',
    effectAndCost: '25 DEF, Stop +2 (Electrum ×2, Time Shard, Stone Marker ×2)',
  },
  {
    id: 'hm-scroll-16',
    dungeon: 'Frozen Sluice',
    scrollName: 'Silver Guard',
    craftedGear: 'Valkyrie Shield / Gauntlets / Helm / Belt',
    effectAndCost: '23 DEF, Stop +2 (Electrum ×2, Time Shard ×2, Stone Marker)',
  },
  {
    id: 'hm-scroll-17',
    dungeon: 'Pale Cave',
    scrollName: 'Palladium Armor',
    craftedGear: 'Dragon Mail',
    effectAndCost: '25 DEF, Poison +2 (Electrum ×2, Dragon Eye, Dragon Scale ×2)',
  },
  {
    id: 'hm-scroll-18',
    dungeon: 'Pale Cave',
    scrollName: 'Palladium Guard',
    craftedGear: 'Dragon Shield / Gauntlets / Helm / Sash',
    effectAndCost: '23 DEF, Poison +2 (Electrum ×2, Dragon Eye ×2, Dragon Scale)',
  },
  {
    id: 'hm-scroll-19',
    dungeon: 'Afternoon Fort',
    scrollName: 'Cursed Robe',
    craftedGear: 'Heretical Robe',
    effectAndCost: '25 DEF, Petrify +2 (Electrum ×2, Black Slab, Star Shard ×2)',
  },
  {
    id: 'hm-scroll-20',
    dungeon: 'Afternoon Fort',
    scrollName: 'Cursed Guard',
    craftedGear: 'Heretical Shield / Gauntlets / Helm / Sash',
    effectAndCost: '23 DEF, Petrify +2 (Electrum ×2, Black Slab ×2, Star Shard)',
  },
  {
    id: 'hm-scroll-21',
    dungeon: 'Misty Mount Kilanda',
    scrollName: 'Smoldering Weapon (Yuke)',
    craftedGear: 'Queen Rouge',
    effectAndCost: '56 ATK, Firaga Break · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Abyss Eye ×2, Ethereal Orb)',
  },
  {
    id: 'hm-scroll-22',
    dungeon: 'Misty Mount Kilanda',
    scrollName: 'Gelid Weapon (Yuke)',
    craftedGear: 'Frost Magia',
    effectAndCost: '56 ATK, Blizzaga Break · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Abyss Eye ×2, Ethereal Orb)',
  },
  {
    id: 'hm-scroll-23',
    dungeon: 'Misty Mount Kilanda',
    scrollName: 'Storm Weapon (Yuke)',
    craftedGear: 'Evil Keraunos',
    effectAndCost: '56 ATK, Thundaga Break · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Abyss Eye ×2, Ethereal Orb)',
  },
  {
    id: 'hm-scroll-24',
    dungeon: 'Misty Mount Kilanda',
    scrollName: 'Lustrous Sallet (Yuke)',
    craftedGear: 'Glorious Helm',
    effectAndCost: '18 DEF, Spell Range UP (Electrum, Regal Horn ×2, Ethereal Orb)',
  },
  {
    id: 'hm-scroll-25',
    dungeon: 'Foggy Swamp',
    scrollName: 'Garden Weapon (Selkie)',
    craftedGear: 'Faerie Tail',
    effectAndCost: '54 ATK, Clearaga Trick · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Rainbow Stone ×2, Wind Crystal)',
  },
  {
    id: 'hm-scroll-26',
    dungeon: 'Foggy Swamp',
    scrollName: 'Paradise Weapon (Selkie)',
    craftedGear: 'Evergreen',
    effectAndCost: '54 ATK, Hastega Trick · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Rainbow Stone ×2, Wind Crystal)',
  },
  {
    id: 'hm-scroll-27',
    dungeon: 'Foggy Swamp',
    scrollName: 'Lustrous Belt (Selkie)',
    craftedGear: 'Glorious Belt',
    effectAndCost: '18 DEF, Spell Range UP (Electrum, Hope Shard ×2, Wind Crystal)',
  },
  {
    id: 'hm-scroll-28',
    dungeon: 'Moonlit Desert',
    scrollName: 'Sealed Weapon (Lilty)',
    craftedGear: 'Laevatein',
    effectAndCost: 'Void Thrust · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Dusk Sand ×2, Dragon’s Fang)',
  },
  {
    id: 'hm-scroll-29',
    dungeon: 'Moonlit Desert',
    scrollName: 'Aurora Weapon (Lilty)',
    craftedGear: 'Daybreak',
    effectAndCost: 'Ultimate Cross Slash · Marr’s Pass Blacksmith, 65,000 Gil (Adamantite ×2, Dusk Sand ×2, Dragon’s Fang)',
  },
  {
    id: 'hm-scroll-30',
    dungeon: 'Moonlit Desert',
    scrollName: 'Lustrous Gloves (Lilty)',
    craftedGear: 'Glorious Gauntlets',
    effectAndCost: '18 DEF, Focus Range UP (Electrum, Gold Needle ×2, Dragon’s Fang)',
  },
  {
    id: 'hm-scroll-31',
    dungeon: 'Moonlit Desert (Gigantuar drop)',
    scrollName: 'Zen Crafting (Yuke)',
    craftedGear: 'Wiseman’s Soul',
    effectAndCost: 'Spell Damage Increased · Shella Tailor, 50,000 Gil (Dweomer Spore, Abyss Eye ×2, Gold Needle)',
  },
];
