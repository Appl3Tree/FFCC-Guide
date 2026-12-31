import { useEffect, useMemo, useState } from 'react';
import { YEAR_META } from '../../data/guideMeta';
import { HARD_MODE_DUNGEONS, WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { BestiaryEntry, EditionMode, GuideMode, YearId } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeYearFilter: YearId | 'all';
  showOnlyMissablesAndStamps: boolean;
  onSetYearFilter: (y: YearId | 'all') => void;
  onSetShowOnlyMissablesAndStamps: (v: boolean) => void;
  onVisitStop: (stopId: string) => void;
  onSetGuideMode?: (mode: GuideMode) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const ENEMY_SPOILER_ALIASES: Record<string, string> = {
  'Meteor Parasite': 'Endgame Boss',
  Raem: 'True Final Boss',
  Memiroa: 'Final Phase',
};

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeYearFilter,
  showOnlyMissablesAndStamps,
  onSetYearFilter,
  onSetShowOnlyMissablesAndStamps,
  onVisitStop,
  onSetGuideMode,
  focusRequest,
  onClearFocus,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BestiaryEntry> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);
  const [bestiaryError, setBestiaryError] = useState(false);
  const [pinnedStopId, setPinnedStopId] = useState<string | null>(null);

  const ensureBestiaryLoaded = async () => {
    if (bestiaryMap || loadingBestiary) return;
    setLoadingBestiary(true);
    setBestiaryError(false);
    try {
      const mod = await import('../../data/encyclopediaData');
      const map: Record<string, BestiaryEntry> = {};
      for (const entry of mod.BESTIARY_ENTRIES) {
        map[entry.name] = entry;
      }
      setBestiaryMap(map);
    } catch {
      setBestiaryError(true);
    } finally {
      setLoadingBestiary(false);
    }
  };

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (targetId.startsWith('core-year-')) {
      const yr = targetId.replace('core-year-', '') as YearId;
      if (YEAR_META.some((y) => y.id === yr)) {
        setPinnedStopId(null);
        onSetYearFilter(yr);
        if (showOnlyMissablesAndStamps) onSetShowOnlyMissablesAndStamps(false);
        onClearFocus?.();
        return;
      }
    }
    const matchingStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === targetId || s.pickups.some((p) => p.id === targetId),
    );
    if (matchingStop) {
      setPinnedStopId(matchingStop.id);
      if (!matchingStop.storyModeEssential && guideMode === 'story') {
        onSetGuideMode?.('completionist');
      }
      if (activeYearFilter !== 'all' && activeYearFilter !== matchingStop.yearId) {
        onSetYearFilter('all');
      }
      if (showOnlyMissablesAndStamps) onSetShowOnlyMissablesAndStamps(false);
    } else if (HARD_MODE_DUNGEONS.some((h) => h.id === targetId)) {
      setPinnedStopId(null);
      if (guideMode === 'story') onSetGuideMode?.('completionist');
      if (activeYearFilter !== 'all' && activeYearFilter !== 'postgame') {
        onSetYearFilter('all');
      }
      if (showOnlyMissablesAndStamps) onSetShowOnlyMissablesAndStamps(false);
    }
    const timer = window.setTimeout(() => {
      const el =
        document.getElementById(targetId) ?? document.getElementById(`wt-pk-${targetId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [
    focusRequest,
    activeYearFilter,
    guideMode,
    showOnlyMissablesAndStamps,
    onSetYearFilter,
    onSetShowOnlyMissablesAndStamps,
    onSetGuideMode,
    onClearFocus,
  ]);

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (stop.editionOnly && stop.editionOnly !== editionMode) return false;
      if (pinnedStopId && stop.id === pinnedStopId) return true;
      if (activeYearFilter !== 'all' && stop.yearId !== activeYearFilter) return false;
      if (guideMode === 'story' && !stop.storyModeEssential) return false;
      if (
        showOnlyMissablesAndStamps &&
        !stop.cutoffWarning &&
        !stop.pickups.some((p) => p.missable || p.category === 'stamp')
      ) {
        return false;
      }
      return true;
    });
  }, [editionMode, activeYearFilter, guideMode, showOnlyMissablesAndStamps, pinnedStopId]);

  const visibleYears = YEAR_META.filter((y) => !y.editionOnly || y.editionOnly === editionMode);
  const showHardModeGrid =
    editionMode === 'remastered' &&
    (visibleStops.some((s) => s.id === 'wt-15-hard-dungeons-overview') ||
      ((activeYearFilter === 'all' || activeYearFilter === 'postgame') &&
        guideMode !== 'story' &&
        !showOnlyMissablesAndStamps));

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
              Side-by-Side Caravan Dungeon Route (Cycles 1–3 &amp; Unknown Element)
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              14 Base Dungeons{editionMode === 'remastered' ? ' & 13 Hard Mode Dungeons' : ''} ({visibleStops.length} Stops)
            </h1>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={showOnlyMissablesAndStamps}
              onChange={(e) => onSetShowOnlyMissablesAndStamps(e.target.checked)}
              className="h-3.5 w-3.5 accent-[var(--accent-myrrh)]"
            />
            Only Cutoffs &amp; Moogle Stamps
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={activeYearFilter === 'all'}
            onClick={() => {
              setPinnedStopId(null);
              onSetYearFilter('all');
            }}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
              activeYearFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            All
          </button>
          {visibleYears.map((y) => (
            <button
              key={y.id}
              type="button"
              aria-pressed={activeYearFilter === y.id}
              onClick={() => {
                setPinnedStopId(null);
                onSetYearFilter(y.id);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                activeYearFilter === y.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {y.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {visibleStops.length === 0 && !showHardModeGrid && (
        <div className="ffcc-callout-chalice rounded-2xl p-6 text-center text-sm text-[var(--ink-primary)]">
          <p className="font-display text-base font-bold">
            No stops match your current Story + Cutoffs filter.
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Optional dungeons and the 13 Remastered Hard Mode postgame dungeons appear in True 100% Caravan mode.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {guideMode === 'story' && onSetGuideMode && (
              <button
                type="button"
                onClick={() => onSetGuideMode('completionist')}
                className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Switch to True 100% Caravan
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPinnedStopId(null);
                onSetYearFilter('all');
                onSetShowOnlyMissablesAndStamps(false);
              }}
              className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Show All Stops
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle =
            spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;
          const edNote =
            editionMode === 'remastered'
              ? stop.editionDelta?.remastered
              : stop.editionDelta?.gcn2003;

          return (
            <article
              key={stop.id}
              id={stop.id}
              className={`ffcc-card rounded-2xl p-5 transition ${
                isDone ? 'border-[var(--accent-myrrh)]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                  <input
                    type="checkbox"
                    id={`chk-${stop.id}`}
                    checked={isDone}
                    onChange={() => {
                      onVisitStop(stop.id);
                      onToggle(stop.id);
                    }}
                    aria-label={`Mark ${resolveSpoilerString(displayTitle, spoilerSafe)} complete`}
                    className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
                  />
                </label>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-myrrh)]">
                      STOP {stop.order} · {stop.yearLabel}
                    </span>
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {resolveSpoilerString(stop.regionAndStream, spoilerSafe)}
                    </span>
                    <span className="ffcc-badge-chalice rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold">
                      Hotspots: {stop.hotspots}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </h2>
                </div>
              </div>

              {stop.cutoffWarning && (
                <div className="ffcc-callout-danger mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-danger)]">
                    Cutoff / Cycle Guard:{' '}
                  </strong>
                  <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {edNote && (
                <div className="ffcc-callout-magicite mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-mono uppercase text-[var(--accent-magicite)]">
                    {editionMode === 'remastered' ? 'Remastered Note: ' : 'GameCube Note: '}
                  </strong>
                  <SpoilerText text={edNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {stop.id === 'wt-15-hard-dungeons-overview' && showHardModeGrid && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-magicite)]">
                    Jump to All 13 High-Difficulty Dungeon Cards Below ({HARD_MODE_DUNGEONS.filter((h) => checked[h.id]).length}/13 Cleared)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {HARD_MODE_DUNGEONS.map((hd) => (
                      <button
                        key={`jump-${hd.id}`}
                        type="button"
                        onClick={() => {
                          document.getElementById(hd.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          checked[hd.id]
                            ? 'ffcc-badge-myrrh'
                            : 'border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-secondary)] hover:border-[var(--accent-magicite)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {hd.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {stop.pickups.length > 0 && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-chalice)]">
                    Check Off Here ({stop.pickups.filter((p) => checked[p.id]).length}/
                    {stop.pickups.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {stop.pickups
                      .filter((p) => !p.editionOnly || p.editionOnly === editionMode)
                      .map((pickup) => (
                        <div
                          key={pickup.id}
                          id={`wt-pk-${pickup.id}`}
                          className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-myrrh)]"
                        >
                          <label className="-m-1.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                            <input
                              id={`chk-${stop.id}-${pickup.id}`}
                              type="checkbox"
                              checked={checked[pickup.id] === true}
                              onChange={() => {
                                onVisitStop(stop.id);
                                onToggle(pickup.id);
                              }}
                              aria-label={`Mark ${resolveSpoilerString(pickup.name, spoilerSafe)} complete`}
                              className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
                            />
                          </label>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                              </span>
                              {pickup.missable && (
                                <span className="ffcc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                  CUTOFF
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                              <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {stop.boss && (
                <div className="ffcc-callout-chalice mt-4 rounded-xl p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    ⚔ Boss Guide:{' '}
                    {spoilerSafe && stop.boss.spoilerAlias ? (
                      <SpoilerText
                        text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                        spoilerSafe={spoilerSafe}
                      />
                    ) : (
                      stop.boss.name
                    )}{' '}
                    <span className="font-mono text-[11px] font-normal text-[var(--accent-chalice)]">
                      (<SpoilerText text={stop.boss.climateAndMog} spoilerSafe={spoilerSafe} />)
                    </span>
                  </h3>
                  <div className="mt-2 grid gap-2 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                      <SpoilerText text={stop.boss.keyAttacks} spoilerSafe={spoilerSafe} />
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Recommended Fusion:</strong>{' '}
                      <SpoilerText text={stop.boss.recommendedFusion} spoilerSafe={spoilerSafe} />
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-[var(--accent-myrrh)]">
                    Notable Artifacts: <SpoilerText text={stop.boss.notableArtifacts} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              )}

              {stop.inlineEnemies.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Inline Dungeon Boss Guides (Click to Inspect Weaknesses &amp; Fusion Tactics)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stop.inlineEnemies.map((enemyName) => {
                      const key = `${stop.id}::${enemyName}`;
                      const isOpen = Boolean(expandedEnemies[key]);
                      const btnLabel =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => {
                            void ensureBestiaryLoaded();
                            setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
                          }}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            isOpen
                              ? 'ffcc-badge-myrrh'
                              : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {btnLabel} {isOpen ? '▲' : '▼'}
                        </button>
                      );
                    })}
                  </div>

                  {stop.inlineEnemies
                    .filter((enemyName) => expandedEnemies[`${stop.id}::${enemyName}`])
                    .map((enemyName) => {
                      const entry = bestiaryMap?.[enemyName];
                      const fallbackAlias =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? fallbackAlias;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            <p className="text-[var(--ink-muted)]">
                              {loadingBestiary
                                ? 'Loading Boss Codex…'
                                : bestiaryError
                                  ? 'Offline — could not load Boss Codex chunk. Click to retry.'
                                  : `No entry for ${fallbackAlias}.`}
                            </p>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-chalice)]">
                                  {entry.weaknessAndSpell}
                                </span>
                              </div>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                                <SpoilerText text={entry.keyAttacks} spoilerSafe={spoilerSafe} />
                              </p>
                              <p className="text-[var(--ink-primary)]">
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {showHardModeGrid && (
        <section className="space-y-3">
          <div className="ffcc-card rounded-2xl p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-magicite)]">
              Remastered Postgame Exclusive — All 13 High-Difficulty Dungeons
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              13 Hard Mode Dungeons Route &amp; Reward Taxonomy ({HARD_MODE_DUNGEONS.filter((h) => checked[h.id]).length}/13)
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Chest/enemy materials and dungeon Artifact pickups are chance-based per run; completion pools present end-of-level choices (pick 1 per clear).
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {HARD_MODE_DUNGEONS.map((hd) => {
              const isDone = checked[hd.id] === true;
              return (
                <article
                  key={hd.id}
                  id={hd.id}
                  className={`ffcc-card flex items-start gap-3 rounded-2xl p-4 text-xs transition ${
                    isDone ? 'border-[var(--accent-myrrh)]' : ''
                  }`}
                >
                  <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                    <input
                      id={`chk-${hd.id}`}
                      type="checkbox"
                      checked={isDone}
                      onChange={() => {
                        onVisitStop('wt-15-hard-dungeons-overview');
                        onToggle(hd.id);
                      }}
                      aria-label={`Mark Hard Mode Dungeon ${hd.name} complete`}
                      className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
                    />
                  </label>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor={`chk-${hd.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                        {hd.name}
                      </label>
                      <span className="ffcc-badge-magicite rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                        {hd.baseCounterpart} · {hd.boss}
                      </span>
                    </div>
                    <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                      <strong className="font-mono uppercase text-[var(--accent-danger)]">Resistances: </strong>
                      {hd.recommendedResistances}
                    </p>
                    <ul className="list-disc space-y-1 pl-4 leading-relaxed text-[var(--ink-secondary)]">
                      {hd.routeSteps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ul>
                    <dl className="space-y-1 border-t border-[var(--border-subtle)] pt-2 text-[11px]">
                      <div>
                        <dt className="inline font-mono font-bold text-[var(--ink-primary)]">Chests / Enemies (Chance): </dt>
                        <dd className="inline text-[var(--ink-secondary)]">{hd.chestAndEnemyDrops}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono font-bold text-[var(--accent-chalice)]">Dungeon Artifacts (Chance): </dt>
                        <dd className="inline text-[var(--ink-secondary)]">{hd.dungeonArtifacts}</dd>
                      </div>
                      <div>
                        <dt className="inline font-mono font-bold text-[var(--accent-myrrh)]">Completion Pool: </dt>
                        <dd className="inline text-[var(--ink-primary)]">{hd.completionPool}</dd>
                      </div>
                      {hd.memoryCrystals !== 'None' && (
                        <div>
                          <dt className="inline font-mono font-bold text-[var(--accent-magicite)]">Memory Crystals: </dt>
                          <dd className="inline text-[var(--ink-primary)]">{hd.memoryCrystals}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
