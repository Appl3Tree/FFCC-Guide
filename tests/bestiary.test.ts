import { describe, expect, it } from 'vitest';
import { BESTIARY_ENTRIES, CARAVAN_EVENT_CHAINS } from '../src/data/encyclopediaData';
import {
  COLLECTOR_CYCLE_MISSABLE_NOTES,
  COLLECTOR_CYCLE_MISSABLE_NOTES_GCN,
  FAMILY_TRADES,
  HARD_MODE_SCROLL_MAP,
  KEY_CRAFTING_MATERIALS,
} from '../src/data/tribesCraftingData';
import { WALKTHROUGH_STOPS } from '../src/data/walkthroughData';
import { resolveSpoilerString } from '../src/lib/spoilerText';
import type { BestiaryEntry, EditionMode } from '../src/types/guide';

function findEntry(name: string): BestiaryEntry {
  const entry = BESTIARY_ENTRIES.find((b) => b.name === name);
  if (!entry) throw new Error(`Missing bestiary entry: ${name}`);
  return entry;
}

describe('BESTIARY_ENTRIES (128 Base + Remastered Hard Mode catalog)', () => {
  it('contains exact category counts and edition visibility counts', () => {
    expect(BESTIARY_ENTRIES).toHaveLength(128);

    const bosses = BESTIARY_ENTRIES.filter((b) => b.id.startsWith('boss-'));
    const baseMonsters = BESTIARY_ENTRIES.filter((b) => b.id.startsWith('mon-'));
    const hardMonsters = BESTIARY_ENTRIES.filter((b) => b.id.startsWith('hmon-'));

    expect(bosses).toHaveLength(29);
    expect(baseMonsters).toHaveLength(74);
    expect(hardMonsters).toHaveLength(25);

    expect(bosses.map((b) => b.id)).toEqual(
      Array.from({ length: 29 }, (_, idx) => `boss-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(baseMonsters.map((b) => b.id)).toEqual(
      Array.from({ length: 74 }, (_, idx) => `mon-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(hardMonsters.map((b) => b.id)).toEqual(
      Array.from({ length: 25 }, (_, idx) => `hmon-${String(idx + 1).padStart(2, '0')}`),
    );

    expect(baseMonsters.every((b) => b.category === 'Base Dungeon Monster' && !b.editionOnly)).toBe(true);
    expect(hardMonsters.every((b) => b.category === 'Hard Mode Monster' && b.editionOnly === 'remastered')).toBe(
      true,
    );

    const expectedByEdition: [EditionMode, number][] = [
      ['gcn-2003', 90],
      ['remastered', 128],
    ];
    for (const [mode, expected] of expectedByEdition) {
      expect(BESTIARY_ENTRIES.filter((b) => !b.editionOnly || b.editionOnly === mode)).toHaveLength(expected);
    }
  });

  it('has unique Firestore-safe IDs, unique normalized names, and non-empty required fields', () => {
    const idRe = /^[a-z0-9-]+$/;
    const seenIds = new Set<string>();
    const seenNames = new Set<string>();

    for (const entry of BESTIARY_ENTRIES) {
      expect(entry.id).toMatch(idRe);
      expect(seenIds.has(entry.id)).toBe(false);
      seenIds.add(entry.id);

      const normalizedName = entry.name.trim().toLowerCase();
      expect(normalizedName.length).toBeGreaterThan(0);
      expect(seenNames.has(normalizedName)).toBe(false);
      seenNames.add(normalizedName);

      expect(entry.category.trim().length).toBeGreaterThan(0);
      expect(entry.dungeon.trim().length).toBeGreaterThan(0);
      expect(entry.weaknessAndSpell.trim().length).toBeGreaterThan(0);
      expect(entry.keyAttacks.trim().length).toBeGreaterThan(0);
      expect(entry.tactics.trim().length).toBeGreaterThan(0);
      expect((entry.notableDrops ?? '').trim().length).toBeGreaterThan(0);
    }
  });

  it('encodes verified bestiary facts and eliminates documented source errors', () => {
    const jellyfish = findEntry('Electric Jellyfish');
    expect(jellyfish.weaknessAndSpell).toMatch(/weak to Blizzard/i);
    expect(jellyfish.weaknessAndSpell).not.toMatch(/weak to Fire/i);

    const hedgehog = findEntry('Hedgehog Pie');
    expect(hedgehog.weaknessAndSpell).toMatch(/grounded/i);
    expect(hedgehog.weaknessAndSpell).not.toMatch(/flying|ghost/i);
    expect(hedgehog.tactics).not.toMatch(/flying|ghost/i);

    const vampireBat = findEntry('Vampire Bat');
    expect(vampireBat.weaknessAndSpell).toMatch(/Holy/i);
    expect(vampireBat.weaknessAndSpell).toMatch(/Gravity/i);

    const gargoyle = findEntry('Gargoyle');
    expect(gargoyle.weaknessAndSpell).toMatch(/Gravity/i);
    expect(gargoyle.weaknessAndSpell).toMatch(/Physical/i);

    const antlion = findEntry('Antlion');
    const antlionAllText = `${antlion.weaknessAndSpell} ${antlion.keyAttacks} ${antlion.tactics} ${antlion.notableDrops ?? ''}`;
    expect(antlionAllText).not.toMatch(/Poison Scorpion/i);
    expect(antlion.weaknessAndSpell).toMatch(/Immune to Thunder/i);

    const gigantuar = findEntry('Gigantuar');
    expect(gigantuar.notableDrops ?? '').toMatch(/Zen Crafting/);
    expect(gigantuar.notableDrops ?? '').toMatch(/Wiseman[’']s Soul/);

    const dragonZombie = findEntry('Dragon Zombie');
    expect(dragonZombie.weaknessAndSpell).toMatch(/Holy/i);
    expect(dragonZombie.weaknessAndSpell).toMatch(/weak to Fire/i);
    expect(dragonZombie.weaknessAndSpell).toMatch(/Immune to Gravity/i);
    expect(dragonZombie.keyAttacks).toMatch(/Poison Breath/i);
    expect(dragonZombie.keyAttacks).toMatch(/Petrifying Eye Beam/i);

    const lich = findEntry('Lich');
    expect(lich.weaknessAndSpell).toMatch(/Immune to Fire,\s*Blizzard\s*&\s*Thunder/i);
    expect(lich.weaknessAndSpell).toMatch(/Holy/i);
    expect(lich.weaknessAndSpell).toMatch(/Gravity/i);
  });

  it('leaks zero late-game spoilers when spoiler-safe mode is enabled', () => {
    const forbiddenSpoilers = [
      'Mount Vellenge',
      'Nest of Memories',
      'Meteor Parasite',
      'Raem',
      'Memiroa',
      'Leon Esla',
      'Worn Bandanna',
      'Mio',
    ];

    for (const entry of BESTIARY_ENTRIES) {
      const safeName = entry.spoilerAlias
        ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
        : entry.name;
      const fields = [
        safeName,
        entry.dungeon,
        entry.weaknessAndSpell,
        entry.keyAttacks,
        entry.tactics,
        entry.notableDrops ?? '',
      ];
      for (const raw of fields) {
        const resolved = resolveSpoilerString(raw, true);
        for (const secret of forbiddenSpoilers) {
          expect(resolved, `Spoiler "${secret}" leaked in ${entry.id}`).not.toContain(secret);
        }
      }
    }

    for (const chain of CARAVAN_EVENT_CHAINS) {
      const fields = [
        chain.title,
        chain.trophyLinked ?? '',
        chain.scheduleAndTrigger,
        chain.stepsSummary,
        chain.missableNote,
      ];
      for (const raw of fields) {
        const resolved = resolveSpoilerString(raw, true);
        for (const secret of forbiddenSpoilers) {
          expect(resolved, `Spoiler "${secret}" leaked in ${chain.id}`).not.toContain(secret);
        }
      }
    }
  });

  it('contains zero developer or schema jargon across all bestiary and event copy', () => {
    const jargonPatterns: RegExp[] = [
      /\bROM\b/,
      /\bbyte\b/i,
      /\bbitfield\b/i,
      /\b0x[0-9a-f]+\b/i,
      /\bcanonical\b/i,
      /\bschema\b/i,
      /\btelemetry\b/i,
      /\bpayload\b/i,
      /\bPONR\b/,
      /\bAoE\b/,
      /\bRNG\b/,
      /\bDPS\b/,
      /\bQoL\b/,
      /\bHUD\b/,
      /\bmeta\b/i,
      /\bmonolith\b/i,
      /\bhydration\b/i,
      /\bTODO\b/,
      /\bTBD\b/,
      /\bFIXME\b/,
    ];

    for (const entry of BESTIARY_ENTRIES) {
      const text = [
        entry.name,
        entry.spoilerAlias ?? '',
        entry.dungeon,
        entry.weaknessAndSpell,
        entry.keyAttacks,
        entry.tactics,
        entry.notableDrops ?? '',
      ].join(' ');
      for (const pattern of jargonPatterns) {
        expect(text, `Jargon ${pattern} found in ${entry.id}`).not.toMatch(pattern);
      }
    }

    for (const chain of CARAVAN_EVENT_CHAINS) {
      const text = [
        chain.title,
        chain.trophyLinked ?? '',
        chain.scheduleAndTrigger,
        chain.stepsSummary,
        chain.missableNote,
      ].join(' ');
      for (const pattern of jargonPatterns) {
        expect(text, `Jargon ${pattern} found in ${chain.id}`).not.toMatch(pattern);
      }
    }

    const craftingText = [
      ...COLLECTOR_CYCLE_MISSABLE_NOTES,
      ...KEY_CRAFTING_MATERIALS.flatMap((m) => [m.material, m.usedFor, m.sources]),
      ...HARD_MODE_SCROLL_MAP.flatMap((s) => [s.dungeon, s.scrollName, s.craftedGear, s.effectAndCost]),
    ].join(' ');
    for (const pattern of jargonPatterns) {
      expect(craftingText, `Jargon ${pattern} found in crafting tables`).not.toMatch(pattern);
    }
  });

  it('resolves every walkthrough inlineEnemies name verbatim and verifies crafting tables', () => {
    const names = new Set(BESTIARY_ENTRIES.map((e) => e.name));
    for (const stop of WALKTHROUGH_STOPS) {
      expect(stop.inlineEnemies.length, `Stop ${stop.id} has empty inlineEnemies`).toBeGreaterThan(0);
      for (const enemyName of stop.inlineEnemies) {
        expect(
          names.has(enemyName),
          `Walkthrough stop ${stop.id} references unknown inline enemy "${enemyName}"`,
        ).toBe(true);
      }
    }

    expect(KEY_CRAFTING_MATERIALS).toHaveLength(20);
    expect(HARD_MODE_SCROLL_MAP).toHaveLength(31);
    const zen = HARD_MODE_SCROLL_MAP.find((s) => s.scrollName.startsWith('Zen Crafting'));
    expect(zen).toBeDefined();
    expect(zen!.craftedGear).toContain('Wiseman’s Soul');
  });

  it('keeps GameCube-visible bestiary and crafting core fields free of Remastered Hard Mode leaks', () => {
    const remasteredOnlyTerms = [
      'Remastered',
      'Hard Mode',
      'Falling Leaves Path',
      'Toadstool Forest',
      'Miasma Pit',
      'The Goblin Festival',
      'Oblivion Village',
      'Dinner Party',
      'Frozen Sluice',
      'Pale Cave',
      'Afternoon Fort',
      'Misty Mount Kilanda',
      'Foggy Swamp',
      'Moonlit Desert',
      'Rainy Ruins',
      'Scarletite',
      'Adamantite',
      'Wiseman’s Soul',
      'Storage Mog',
    ];

    for (const entry of BESTIARY_ENTRIES.filter((b) => !b.editionOnly)) {
      const gcVisible = [
        entry.name,
        entry.dungeon,
        entry.weaknessAndSpell,
        entry.keyAttacks,
        entry.notableDrops ?? '',
        entry.tactics,
      ].join(' ');
      for (const term of remasteredOnlyTerms) {
        expect(
          gcVisible.includes(term),
          `GC leak "${term}" in base bestiary entry ${entry.id} (${entry.name})`,
        ).toBe(false);
      }
    }

    for (const mat of KEY_CRAFTING_MATERIALS.filter((m) => !m.editionOnly)) {
      const gcVisible = `${mat.material} ${mat.usedFor} ${mat.sources}`;
      for (const term of remasteredOnlyTerms) {
        expect(
          gcVisible.includes(term),
          `GC leak "${term}" in base crafting material ${mat.id}`,
        ).toBe(false);
      }
    }

    const gcTradeNotes = [
      ...FAMILY_TRADES.map((t) => `${t.roleSummary} ${t.rankProgression} ${t.criticalTip}`),
      ...COLLECTOR_CYCLE_MISSABLE_NOTES_GCN,
    ].join(' ');
    for (const term of remasteredOnlyTerms) {
      expect(gcTradeNotes.includes(term), `GC leak "${term}" in Family Trades / GC Collector notes`).toBe(false);
    }
  });
});
