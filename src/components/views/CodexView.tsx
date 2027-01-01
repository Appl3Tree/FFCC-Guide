import { useEffect, useMemo, useState } from 'react';
import {
  BESTIARY_ENTRIES,
  CARAVAN_EVENT_CHAINS,
} from '../../data/encyclopediaData';
import { CHALICE_FOUNTAINS, MIASMA_STREAM_ROTATION } from '../../data/walkthroughData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexSubTab = 'bosses' | 'events' | 'streams';
type BestiaryFilter = 'all' | 'bosses' | 'base-monsters' | 'hard-monsters';

const BOSS_CATEGORIES = new Set(['Base Dungeon Boss', 'Hard Mode Boss', 'Final Boss']);

export function CodexView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [subTab, setSubTab] = useState<CodexSubTab>('bosses');
  const [bestiaryFilter, setBestiaryFilter] = useState<BestiaryFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (editionMode === 'gcn-2003' && bestiaryFilter === 'hard-monsters') {
      setBestiaryFilter('all');
    }
  }, [editionMode, bestiaryFilter]);

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (CARAVAN_EVENT_CHAINS.some((e) => e.id === id)) setSubTab('events');
    else if (id === 'core-miasma-streams') setSubTab('streams');
    else {
      setSubTab('bosses');
      setBestiaryFilter('all');
    }
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const editionEntries = useMemo(
    () => BESTIARY_ENTRIES.filter((b) => !b.editionOnly || b.editionOnly === editionMode),
    [editionMode],
  );

  const counts = useMemo(() => {
    let bosses = 0;
    let baseMonsters = 0;
    let hardMonsters = 0;
    for (const b of editionEntries) {
      if (BOSS_CATEGORIES.has(b.category)) bosses++;
      else if (b.category === 'Hard Mode Monster') hardMonsters++;
      else baseMonsters++;
    }
    return { total: editionEntries.length, bosses, baseMonsters, hardMonsters };
  }, [editionEntries]);

  const searchableByIndex = useMemo(
    () =>
      editionEntries.map((b) => {
        const visibleName = spoilerSafe && b.spoilerAlias ? b.spoilerAlias : b.name;
        const extraRemastered = editionMode === 'remastered' ? (b.remasteredNote ?? '') : '';
        return resolveSpoilerString(
          `${visibleName} ${b.category} ${b.dungeon} ${b.weaknessAndSpell} ${b.keyAttacks} ${b.notableDrops ?? ''} ${extraRemastered} ${b.tactics}`,
          spoilerSafe,
        ).toLowerCase();
      }),
    [editionEntries, editionMode, spoilerSafe],
  );

  const q = query.trim().toLowerCase();

  const filteredEntries = useMemo(
    () =>
      editionEntries.filter((b, idx) => {
        if (bestiaryFilter === 'bosses' && !BOSS_CATEGORIES.has(b.category)) return false;
        if (bestiaryFilter === 'base-monsters' && b.category !== 'Base Dungeon Monster') return false;
        if (bestiaryFilter === 'hard-monsters' && b.category !== 'Hard Mode Monster') return false;
        if (!q) return true;
        return searchableByIndex[idx].includes(q);
      }),
    [bestiaryFilter, editionEntries, q, searchableByIndex],
  );

  const filterOptions: [BestiaryFilter, string][] =
    editionMode === 'remastered'
      ? [
          ['all', `All Enemies (${counts.total})`],
          ['bosses', `Bosses (${counts.bosses})`],
          ['base-monsters', `Base Monsters (${counts.baseMonsters})`],
          ['hard-monsters', `Hard Mode Monsters (${counts.hardMonsters})`],
        ]
      : [
          ['all', `All Enemies (${counts.total})`],
          ['bosses', `Bosses (${counts.bosses})`],
          ['base-monsters', `Dungeon Monsters (${counts.baseMonsters})`],
        ];

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
          Complete {counts.total}-Enemy Bestiary · Caravan Field Events · 4-Year Miasma Stream Rotation
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Enemy Bestiary, Caravan Events &amp; Miasma Streams
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Codex sections">
          {(
            [
              ['bosses', `Bestiary (${filteredEntries.length} / ${counts.total})`],
              ['events', `Caravan Event Chains (${CARAVAN_EVENT_CHAINS.length})`],
              ['streams', 'Miasma Stream 4-Year Chart & Fountains'],
            ] as [CodexSubTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={subTab === id}
              onClick={() => setSubTab(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                subTab === id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {subTab === 'bosses' && (
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter enemy category">
              {filterOptions.map(([filterId, label]) => (
                <button
                  key={filterId}
                  type="button"
                  aria-pressed={bestiaryFilter === filterId}
                  onClick={() => setBestiaryFilter(filterId)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    bestiaryFilter === filterId
                      ? 'ffcc-badge-myrrh'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter all ${counts.total} enemies by name, dungeon, weakness, Spell Fusion, or material drop…`}
              aria-label="Filter enemy bestiary"
              className="ffcc-input w-full rounded-xl px-3.5 py-2 text-xs"
            />
          </div>
        )}
      </div>

      {subTab === 'bosses' && filteredEntries.length === 0 && (
        <div
          role="status"
          aria-live="polite"
          className="ffcc-card rounded-2xl p-5 text-center text-xs text-[var(--ink-secondary)]"
        >
          <p>
            No enemies match &ldquo;{query}&rdquo;. Try another enemy name, dungeon, element, or material drop, or reset the filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setBestiaryFilter('all');
            }}
            className="btn-secondary mt-3 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
          >
            Show All {counts.total} Enemies
          </button>
        </div>
      )}

      {subTab === 'bosses' && filteredEntries.length > 0 && (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredEntries.map((b) => {
            const safeName =
              spoilerSafe && b.spoilerAlias
                ? `[[SPOILER:${b.spoilerAlias}|${b.name}]]`
                : b.name;
            return (
              <article key={b.id} id={b.id} className="ffcc-card rounded-2xl p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                  </h2>
                  <span className="ffcc-badge-chalice rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {b.category}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10.5px] text-[var(--ink-muted)]">
                  Locations: <SpoilerText text={b.dungeon} spoilerSafe={spoilerSafe} />
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-myrrh)]">
                  Weakness / Spell: <SpoilerText text={b.weaknessAndSpell} spoilerSafe={spoilerSafe} />
                </p>
                <p className="mt-1.5 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                  <SpoilerText text={b.keyAttacks} spoilerSafe={spoilerSafe} />
                </p>
                {b.notableDrops && (
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Key Drops:</strong>{' '}
                    <SpoilerText text={b.notableDrops} spoilerSafe={spoilerSafe} />
                  </p>
                )}
                {editionMode === 'remastered' && b.remasteredNote && (
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Remastered Hard Mode:</strong>{' '}
                    <SpoilerText text={b.remasteredNote} spoilerSafe={spoilerSafe} />
                  </p>
                )}
                <p className="mt-1 text-[var(--ink-primary)]">
                  <SpoilerText text={b.tactics} spoilerSafe={spoilerSafe} />
                </p>
              </article>
            );
          })}
        </div>
      )}

      {subTab === 'events' && (
        <div className="grid gap-3 md:grid-cols-2">
          {CARAVAN_EVENT_CHAINS.map((ev) => (
            <article key={ev.id} id={ev.id} className="ffcc-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={ev.title} spoilerSafe={spoilerSafe} />
                </h2>
                {ev.trophyLinked && (
                  <span className="ffcc-badge-chalice rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {ev.trophyLinked}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink-primary)]">Trigger &amp; Schedule:</strong>{' '}
                <SpoilerText text={ev.scheduleAndTrigger} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">
                <SpoilerText text={ev.stepsSummary} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] text-[var(--accent-myrrh)]">
                Note: <SpoilerText text={ev.missableNote} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'streams' && (
        <div id="core-miasma-streams" className="space-y-4">
          <div className="ffcc-card overflow-x-auto rounded-2xl p-4 text-xs">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Exact 4-Year Miasma Stream Element Rotation
            </h2>
            <table className="mt-3 w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--ink-muted)]">
                  <th scope="col" className="py-2 pr-3">Stream Connection</th>
                  <th scope="col" className="py-2 pr-3">Year 1</th>
                  <th scope="col" className="py-2 pr-3">Year 2</th>
                  <th scope="col" className="py-2 pr-3">Year 3</th>
                  <th scope="col" className="py-2 pr-3">Year 4</th>
                  <th scope="col" className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {MIASMA_STREAM_ROTATION.map((row) => (
                  <tr key={row.connection}>
                    <td className="py-2 pr-3 font-semibold text-[var(--ink-primary)]">{row.connection}</td>
                    <td className="py-2 pr-3 font-mono text-[var(--accent-myrrh)]">{row.year1}</td>
                    <td className="py-2 pr-3 font-mono text-[var(--accent-chalice)]">{row.year2}</td>
                    <td className="py-2 pr-3 font-mono text-[var(--accent-magicite)]">{row.year3}</td>
                    <td className="py-2 pr-3 font-mono text-[var(--accent-danger)]">{row.year4}</td>
                    <td className="py-2 text-[var(--ink-secondary)]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ffcc-card rounded-2xl p-4 text-xs">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Elemental Chalice Fountains
            </h2>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {CHALICE_FOUNTAINS.map((f) => (
                <div key={f.element} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3">
                  <p className="font-mono text-xs font-bold text-[var(--accent-myrrh)]">{f.element}</p>
                  <p className="mt-1 text-[var(--ink-secondary)]">{f.dungeons}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
