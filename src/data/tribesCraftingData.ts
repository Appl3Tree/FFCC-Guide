import type { AlchemistRankEntry, FamilyTradeEntry, TribeEntry } from '../types/guide';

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
      'Rank 0 (Yr 1) → Rank 3 Flame Armor / Flame Craft (Yr 4) → Rank 6 Frost Craft (Yr 7) → Rank 11 Ring of Invincibility (Yr 12) → Rank 12 Greatest Weapon (Yr 13).',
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
      'MANDATORY: Level to Lv. 3 by Year 4 so you can forge Greatest Weapon (Ultima Weapon). Note: Remastered’s 9 Postgame Ultimate Weapons are forged at Marr’s Pass Blacksmith for 65,000 Gil.',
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
  { calendarYear: 'Year 4', rank: 3, scrollName: 'Flame Craft / Flame Armor (Japanese: ほのおのさいく). Check the name in your Remastered inventory.' },
  { calendarYear: 'Year 5', rank: 4, scrollName: 'Clockwork' },
  { calendarYear: 'Year 6', rank: 5, scrollName: 'Mythril Armor' },
  { calendarYear: 'Year 7', rank: 6, scrollName: 'Frost Craft (Japanese: れいきのさいく). Check the name in your Remastered inventory.' },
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
