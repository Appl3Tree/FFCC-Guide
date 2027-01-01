import type { EditionMode, NavTabId, YearId } from '../types/guide';
import { resolveSpoilerString } from '../lib/spoilerText';
import { EDITION_META, YEAR_META } from './guideMeta';
import {
  CHALICE_FOUNTAINS,
  HARD_MODE_DUNGEONS,
  MIASMA_STREAM_ROTATION,
  WALKTHROUGH_STOPS,
} from './walkthroughData';
import {
  MEMORY_CRYSTAL_GROUPS,
  MOG_GROOMING_RULES,
  MOOGLE_STAMPS,
} from './moogleStampsData';

export interface SearchDoc {
  id: string;
  tab: NavTabId;
  title: string;
  spoilerTitle?: string;
  subtitle: string;
  fullTitle: string;
  safeTitle: string;
  fullSubtitle: string;
  safeSubtitle: string;
  body: string;
  fullSearchText: string;
  safeSearchText: string;
  yearId?: YearId;
  stopId?: string;
  editionOnly?: 'remastered';
}

export interface SearchOptions {
  spoilerSafe?: boolean;
  editionMode?: EditionMode;
  limit?: number;
}

const ENEMY_SPOILER_ALIAS: Record<string, string> = {
  'Meteor Parasite': 'Endgame Boss',
  Raem: 'True Final Boss',
  Memiroa: 'Final Phase',
  Minion: 'Final Arena Minion',
};

function makeDoc(params: {
  id: string;
  tab: NavTabId;
  title: string;
  spoilerTitle?: string;
  subtitle: string;
  body: string;
  extraFull?: string[];
  extraSafe?: string[];
  yearId?: YearId;
  stopId?: string;
  editionOnly?: 'remastered';
}): SearchDoc {
  const fullTitle = resolveSpoilerString(params.title, false);
  const safeTitle = params.spoilerTitle
    ? resolveSpoilerString(params.spoilerTitle, true)
    : resolveSpoilerString(params.title, true);
  const fullSub = resolveSpoilerString(params.subtitle, false);
  const safeSub = resolveSpoilerString(params.subtitle, true);
  const fullBody = resolveSpoilerString(params.body, false);
  const safeBody = resolveSpoilerString(params.body, true);

  const fullExtra = (params.extraFull ?? []).map((s) => resolveSpoilerString(s, false));
  const safeExtra = (params.extraSafe ?? []).map((s) => resolveSpoilerString(s, true));

  return {
    id: params.id,
    tab: params.tab,
    title: params.title,
    spoilerTitle: params.spoilerTitle,
    subtitle: params.subtitle,
    fullTitle,
    safeTitle,
    fullSubtitle: fullSub,
    safeSubtitle: safeSub,
    body: params.body,
    fullSearchText: [fullTitle, fullSub, fullBody, ...fullExtra].join(' ').toLowerCase(),
    safeSearchText: [safeTitle, safeSub, safeBody, ...safeExtra].join(' ').toLowerCase(),
    yearId: params.yearId,
    stopId: params.stopId,
    editionOnly: params.editionOnly,
  };
}

function buildCoreSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  // Miasma Stream table & Edition overview docs
  docs.push(
    makeDoc({
      id: 'core-miasma-streams',
      tab: 'codex',
      title: 'Miasma Stream Elemental Rotation & Chalice Hotspots',
      subtitle: 'Years 1–4 Rotation · Water, Fire, Wind, Earth & Unknown Element',
      body: [
        ...MIASMA_STREAM_ROTATION.map(
          (r) => `${r.connection}: Y1 ${r.year1}, Y2 ${r.year2}, Y3 ${r.year3}, Y4 ${r.year4}. ${r.note}`,
        ),
        ...CHALICE_FOUNTAINS.map((f) => `${f.element}: ${f.dungeons}`),
      ].join(' '),
      stopId: 'core-miasma-streams',
    }),
  );

  for (const [editionKey, meta] of Object.entries(EDITION_META)) {
    docs.push(
      makeDoc({
        id: `core-edition-${editionKey}`,
        tab: 'hub',
        title: meta.label,
        subtitle: meta.platforms,
        body: `${meta.contentScope} ${meta.coopAndStorage} ${meta.trophyScope}`,
        stopId: '',
        editionOnly: editionKey === 'remastered' ? 'remastered' : undefined,
      }),
    );
  }

  for (const y of YEAR_META) {
    docs.push(
      makeDoc({
        id: `core-year-${y.id}`,
        tab: 'walkthrough',
        title: y.label,
        subtitle: y.dungeons,
        body: y.highlight ?? y.dungeons,
        yearId: y.id,
        editionOnly: y.editionOnly,
      }),
    );
  }

  // 15 Walkthrough Stops
  for (const stop of WALKTHROUGH_STOPS) {
    const pickupNames = stop.pickups.map((p) => `${p.name} ${p.location}`);
    const fullBossBits = stop.boss
      ? [
          stop.boss.name,
          stop.boss.climateAndMog,
          stop.boss.keyAttacks,
          stop.boss.recommendedFusion,
          ...stop.boss.strategy,
          stop.boss.notableArtifacts,
        ]
      : [];
    const safeBossBits = stop.boss
      ? [
          stop.boss.spoilerAlias ?? stop.boss.name,
          stop.boss.climateAndMog,
          stop.boss.keyAttacks,
          stop.boss.recommendedFusion,
          ...stop.boss.strategy,
          stop.boss.notableArtifacts,
        ]
      : [];

    const safeInlineEnemies = stop.inlineEnemies.map((e) => ENEMY_SPOILER_ALIAS[e] ?? e);
    const sharedExtras = [
      stop.yearLabel,
      stop.regionAndStream,
      stop.hotspots ?? '',
      stop.cutoffWarning ?? '',
      stop.editionDelta?.remastered ?? '',
      stop.editionDelta?.gcn2003 ?? '',
      ...stop.steps,
      ...pickupNames,
    ];

    docs.push(
      makeDoc({
        id: `stop-${stop.id}`,
        tab: 'walkthrough',
        title: stop.title,
        spoilerTitle: stop.spoilerTitle,
        subtitle: `${stop.yearLabel} · ${stop.regionAndStream}`,
        body: stop.summary,
        extraFull: [...sharedExtras, ...stop.inlineEnemies, ...fullBossBits],
        extraSafe: [...sharedExtras, ...safeInlineEnemies, ...safeBossBits],
        yearId: stop.yearId,
        stopId: stop.id,
        editionOnly: stop.editionOnly,
      }),
    );
  }

  // 13 Remastered Hard Mode Dungeons
  for (const hd of HARD_MODE_DUNGEONS) {
    docs.push(
      makeDoc({
        id: `hard-${hd.id}`,
        tab: 'walkthrough',
        title: `${hd.name} (Hard Mode)`,
        subtitle: `Base: ${hd.baseCounterpart} · Boss: ${hd.boss}`,
        body: `Resist: ${hd.recommendedResistances}. ${hd.routeSteps.join(' ')} Chests/Enemies: ${hd.chestAndEnemyDrops} Artifacts: ${hd.dungeonArtifacts} Completion Pool: ${hd.completionPool} Memory Crystals: ${hd.memoryCrystals}`,
        yearId: 'postgame',
        stopId: hd.id,
        editionOnly: 'remastered',
      }),
    );
  }

  // 23 Moogle Stamps
  for (const stamp of MOOGLE_STAMPS) {
    docs.push(
      makeDoc({
        id: `stamp-${stamp.id}`,
        tab: 'moogle-stamps',
        title: `Moogle Stamp #${stamp.number} — ${stamp.locationName}`,
        subtitle: `Set ${stamp.setNumber} · ${stamp.areaType} · Reward: ${stamp.remasteredCrystal}`,
        body: stamp.exactSpot,
        stopId: stamp.id,
      }),
    );
  }

  // Mog Grooming Rules
  for (let i = 0; i < MOG_GROOMING_RULES.length; i += 1) {
    const rule = MOG_GROOMING_RULES[i];
    docs.push(
      makeDoc({
        id: `mog-groom-${i + 1}`,
        tab: 'moogle-stamps',
        title: rule.title,
        subtitle: 'Mog Fur Paint & Haircut Grooming',
        body: rule.detail,
        stopId: 'mog-grooming',
      }),
    );
  }

  // 5 Memory Crystal Groups (35 total)
  for (const group of MEMORY_CRYSTAL_GROUPS) {
    docs.push(
      makeDoc({
        id: `mimic-${group.id}`,
        tab: 'moogle-stamps',
        title: group.sourceCategory,
        subtitle: `${group.count} · Mimic Memory Crystals`,
        body: `${group.crystals} ${group.notes}`,
        stopId: group.id,
        editionOnly: 'remastered',
      }),
    );
  }

  return docs;
}

export const CORE_SEARCH_DOCS: SearchDoc[] = buildCoreSearchDocs();

let extendedDocsPromise: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (extendedDocsPromise) return extendedDocsPromise;

  extendedDocsPromise = Promise.all([
    import('./artifactsData'),
    import('./tribesCraftingData'),
    import('./achievementsData'),
    import('./encyclopediaData'),
  ])
    .then(([artifactsMod, tribesMod, achievementsMod, encyclopediaMod]) => {
      const docs: SearchDoc[] = [];

      // Artifacts & Caps
      for (const art of artifactsMod.ARTIFACT_HIGHLIGHTS) {
        docs.push(
          makeDoc({
            id: `artdoc-${art.id}`,
            tab: 'artifacts',
            title: art.name,
            subtitle: `${art.category} Artifact · ${art.effect}`,
            body: `Best Source: ${art.bestSource}`,
            stopId: art.id,
            editionOnly: art.editionOnly,
          }),
        );
      }

      const totals = artifactsMod.ARTIFACT_TOTALS_AND_CAPS;
      docs.push(
        makeDoc({
          id: 'artdoc-caps-sets',
          tab: 'artifacts',
          title: 'Artifact Totals (79 Remastered / 73 GameCube), Caps & Bonus Point Sets 1–8',
          subtitle: `${totals.remasteredBreakdown}`,
          body: [
            totals.gcnBreakdown,
            ...totals.remasteredAdditions,
            ...totals.caps.map((c) => `${c.stat}: GC ${c.gcnMax} / Remastered ${c.remasteredMax}`),
            totals.forceRingCorrection,
            totals.bonusPointNote,
            ...artifactsMod.SPELL_FUSION_CORRECTIONS,
          ].join(' '),
          stopId: 'artdoc-caps-sets',
        }),
      );

      for (const sf of artifactsMod.SOLO_SPELL_FUSIONS) {
        docs.push(
          makeDoc({
            id: `fusion-${sf.id}`,
            tab: 'artifacts',
            title: `${sf.spell} (Solo Fusion)`,
            subtitle: sf.combination,
            body: sf.effectAndTip,
            stopId: sf.id,
          }),
        );
      }

      for (const mf of artifactsMod.MULTIPLAYER_SPELL_FUSIONS) {
        docs.push(
          makeDoc({
            id: `fusion-${mf.id}`,
            tab: 'artifacts',
            title: `${mf.spell} (Multiplayer Fusion)`,
            subtitle: mf.combination,
            body: mf.effectAndTip,
            stopId: mf.id,
          }),
        );
      }

      docs.push(
        makeDoc({
          id: 'fusion-timing-legend',
          tab: 'artifacts',
          title: 'Multiplayer Spell Fusion Timing Legend (Type A–E)',
          subtitle: 'Exact ring release windows for Curaga, Arise, Hastega, Holyra, Graviga & -ga blasts',
          body: artifactsMod.FUSION_TIMING_LEGEND.map((row) => `${row.type}: ${row.window}`).join(' '),
          stopId: 'fusion-timing-legend',
        }),
      );

      // Tribes, Family Trades, Focus Classes, Alchemist Ladder & Storage Mog
      for (const tribe of tribesMod.TRIBES) {
        docs.push(
          makeDoc({
            id: `tribe-${tribe.id}`,
            tab: 'tribes-crafting',
            title: `${tribe.name} Tribe`,
            subtitle: `${tribe.baseStats} · ${tribe.gearType}`,
            body: `${tribe.defendAction} ${tribe.magicTimingAndRange} ${tribe.focusHighlight} ${tribe.soloAndCoopRole}`,
            stopId: tribe.id,
          }),
        );
        docs.push(
          makeDoc({
            id: `tribe-hm-${tribe.id}`,
            tab: 'tribes-crafting',
            title: `${tribe.name} Remastered Ultimate Weapons`,
            subtitle: tribe.remasteredUltimateWeapons,
            body: `${tribe.name} Hard Mode Ultimate Weapons`,
            stopId: tribe.id,
            editionOnly: 'remastered',
          }),
        );
      }

      docs.push(
        makeDoc({
          id: 'focus-attack-classes',
          tab: 'tribes-crafting',
          title: 'Focus Attack Classes & Weapon Range Reference',
          subtitle: 'Normal Strikes, Magic Strikes, Piercing & Long-Range Focus Attacks',
          body: tribesMod.FOCUS_ATTACK_CLASSES.map((row) => `${row.type}: ${row.rule}`).join(' '),
          stopId: 'focus-attack-classes',
        }),
      );

      for (const trade of tribesMod.FAMILY_TRADES) {
        docs.push(
          makeDoc({
            id: `family-${trade.id}`,
            tab: 'tribes-crafting',
            title: `${trade.name} Family Trade`,
            subtitle: trade.mandatoryFor100 ? 'Key Trade for Crafting' : 'Optional Food Trade',
            body: `${trade.roleSummary} ${trade.rankProgression} ${trade.criticalTip}`,
            stopId: trade.id,
          }),
        );
      }

      docs.push(
        makeDoc({
          id: 'alchemist-ladder',
          tab: 'tribes-crafting',
          title: 'Alchemist Scrolls by Year (Years 1–13, Ranks 0–12)',
          subtitle: 'Flame Craft (Rank 3) · Frost Craft (Rank 6) · Ring of Invincibility (Rank 11) · Greatest Weapon (Rank 12)',
          body: tribesMod.ALCHEMIST_LADDER.map(
            (r) => `${r.calendarYear} Rank ${r.rank}: ${r.scrollName} ${r.missableWarning ?? ''}`,
          ).join(' '),
          stopId: 'alchemist-ladder',
        }),
      );

      docs.push(
        makeDoc({
          id: 'storage-mog-rules',
          tab: 'tribes-crafting',
          title: 'Tipa Storage Mog & Crafted Gear Non-Transfer Rule',
          subtitle: 'Scrolls/Materials/Gil Transfer · Crafted Gear Is Character-Bound',
          body: tribesMod.STORAGE_MOG_RULES.join(' '),
          stopId: 'storage-mog-rules',
        }),
      );

      docs.push(
        makeDoc({
          id: 'collector-scroll-notes',
          tab: 'tribes-crafting',
          title: 'Cycle 1–2 Collector & Blacksmith Mail Missable Scrolls',
          subtitle: 'Eternal Sallet · Early Bronze/Novice Scrolls · Treasured & Father’s Orc Belt Mail',
          body: tribesMod.COLLECTOR_CYCLE_MISSABLE_NOTES.join(' '),
          stopId: 'collector-scroll-notes',
        }),
      );

      for (const mat of tribesMod.KEY_CRAFTING_MATERIALS) {
        docs.push(
          makeDoc({
            id: `matdoc-${mat.id}`,
            tab: 'tribes-crafting',
            title: `${mat.material} (Crafting Material)`,
            subtitle: `Used for: ${mat.usedFor}`,
            body: mat.sources,
            stopId: 'crafting-materials',
            editionOnly: mat.editionOnly,
          }),
        );
        if (mat.remasteredNote) {
          docs.push(
            makeDoc({
              id: `matdoc-hm-${mat.id}`,
              tab: 'tribes-crafting',
              title: `${mat.material} (Remastered Hard Mode Uses & Drops)`,
              subtitle: `Used for: ${mat.usedFor}`,
              body: mat.remasteredNote,
              stopId: 'crafting-materials',
              editionOnly: 'remastered',
            }),
          );
        }
      }

      for (const sc of tribesMod.HARD_MODE_SCROLL_MAP) {
        docs.push(
          makeDoc({
            id: `hmscroll-${sc.id}`,
            tab: 'tribes-crafting',
            title: `${sc.scrollName} → ${sc.craftedGear}`,
            subtitle: `${sc.dungeon} · Hard Mode Scroll`,
            body: sc.effectAndCost,
            stopId: 'hard-mode-scrolls',
            editionOnly: 'remastered',
          }),
        );
      }

      // Trophies & GameCube RetroAchievements
      for (const tr of achievementsMod.PS4_TROPHIES) {
        docs.push(
          makeDoc({
            id: `trophy-${tr.id}`,
            tab: 'achievements',
            title: `${tr.name} (${tr.grade} Trophy)`,
            subtitle: tr.officialDesc,
            body: tr.exactRequirement,
            stopId: tr.id,
            editionOnly: tr.editionOnly,
          }),
        );
      }

      const ra = achievementsMod.GAMECUBE_RA_SUMMARY;
      docs.push(
        makeDoc({
          id: 'gc-retroachievements-3885',
          tab: 'achievements',
          title: 'GameCube RetroAchievements',
          subtitle: `${ra.achievements} achievements · ${ra.points} points · ${ra.missableCount} missable`,
          body: [
            ra.title,
            ...ra.subsets.map((s) => `${s.name}: ${s.detail}`),
            ...ra.platformNotes,
          ].join(' '),
          stopId: 'gc-retroachievements-3885',
        }),
      );

      // Complete Bestiary (Bosses + Base & Hard Mode Monsters) & Caravan Event Chains
      for (const entry of encyclopediaMod.BESTIARY_ENTRIES) {
        docs.push(
          makeDoc({
            id: `bestiary-${entry.id}`,
            tab: 'codex',
            title: entry.name,
            spoilerTitle: entry.spoilerAlias,
            subtitle: `${entry.category} · ${entry.dungeon}`,
            body: `${entry.weaknessAndSpell} ${entry.keyAttacks} ${entry.notableDrops ?? ''} ${entry.tactics}`,
            stopId: entry.id,
            editionOnly: entry.editionOnly,
          }),
        );
        if (entry.remasteredNote && !entry.editionOnly) {
          docs.push(
            makeDoc({
              id: `bestiary-hm-${entry.id}`,
              tab: 'codex',
              title: `${entry.name} (Hard Mode Return)`,
              spoilerTitle: entry.spoilerAlias ? `${entry.spoilerAlias} (Hard Mode Return)` : undefined,
              subtitle: `${entry.category} · Remastered Hard Mode`,
              body: entry.remasteredNote,
              stopId: entry.id,
              editionOnly: 'remastered',
            }),
          );
        }
      }

      for (const chain of encyclopediaMod.CARAVAN_EVENT_CHAINS) {
        docs.push(
          makeDoc({
            id: `event-${chain.id}`,
            tab: 'codex',
            title: chain.title,
            subtitle: chain.trophyLinked ? `Trophy: ${chain.trophyLinked}` : 'Caravan Field / Letter Chain',
            body: `${chain.scheduleAndTrigger} ${chain.stepsSummary} ${chain.missableNote}`,
            stopId: chain.id,
          }),
        );
      }

      return docs;
    })
    .catch((err) => {
      extendedDocsPromise = null;
      throw err;
    });

  return extendedDocsPromise;
}

export function mergeSearchDocs(base: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  const seen = new Set<string>();
  const merged: SearchDoc[] = [];
  for (const doc of base) {
    if (seen.has(doc.id)) continue;
    seen.add(doc.id);
    merged.push(doc);
  }
  for (const doc of extended) {
    if (seen.has(doc.id)) continue;
    seen.add(doc.id);
    merged.push(doc);
  }
  return merged;
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  options?: SearchOptions,
): SearchDoc[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const spoilerSafe = options?.spoilerSafe ?? true;
  const editionMode = options?.editionMode ?? 'remastered';
  const limit = options?.limit ?? 24;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const scored: { doc: SearchDoc; score: number; index: number }[] = [];

  for (let i = 0; i < docs.length; i += 1) {
    const doc = docs[i];
    if (editionMode === 'gcn-2003' && doc.editionOnly === 'remastered') continue;

    const haystack = spoilerSafe ? doc.safeSearchText : doc.fullSearchText;
    let allMatch = true;
    for (const token of tokens) {
      if (!haystack.includes(token)) {
        allMatch = false;
        break;
      }
    }
    if (!allMatch) continue;

    const titleLower = (spoilerSafe ? doc.safeTitle : doc.fullTitle).toLowerCase();
    const subLower = (spoilerSafe ? doc.safeSubtitle : doc.fullSubtitle).toLowerCase();

    let score = 0;
    if (titleLower === normalized) score += 120;
    else if (titleLower.startsWith(normalized)) score += 80;
    else if (titleLower.includes(normalized)) score += 60;

    if (subLower.includes(normalized)) score += 30;
    if (haystack.includes(normalized)) score += 15;

    for (const token of tokens) {
      if (titleLower.includes(token)) score += 12;
      else if (subLower.includes(token)) score += 6;
      else score += 2;
    }

    scored.push({ doc, score, index: i });
  }

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, Math.max(0, limit)).map((entry) => entry.doc);
}
