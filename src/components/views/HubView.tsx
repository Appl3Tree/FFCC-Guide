import { EDITION_META, YEAR_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { CaravanGateStatus, ProgressSnapshot } from '../../lib/progressAndGate';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, GuideMode, NavTabId, YearId } from '../../types/guide';
import { MiasmaStreamAndYearSchematic } from '../svg/MiasmaStreamAndYearSchematic';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: CaravanGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (mode: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToYear: (y: YearId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToYear,
}: HubViewProps) {
  const activeEdition = EDITION_META[editionMode];
  const resumeStop = WALKTHROUGH_STOPS.find(
    (s) =>
      s.id === lastVisitedStopId &&
      (!s.editionOnly || s.editionOnly === editionMode) &&
      (guideMode !== 'story' || s.storyModeEssential),
  );
  const gatesDone = gates.filter((g) => g.satisfied).length;
  const visibleYears = YEAR_META.filter((y) => !y.editionOnly || y.editionOnly === editionMode);

  return (
    <div className="space-y-6">
      <section className="ffcc-hero rounded-3xl p-6 shadow-xl md:p-8">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="min-w-0 space-y-3 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ffcc-badge-myrrh rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                Tipa Caravan 100% Almanac
              </span>
              <span className="ffcc-badge-chalice rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {activeEdition.shortLabel} ·{' '}
                {editionMode === 'remastered'
                  ? '79 Artifacts · 13 Hard Mode Dungeons'
                  : '73 Artifacts · RetroAchievements'}
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] md:text-4xl">
              Final Fantasy Crystal Chronicles
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              Follow the story through all <strong>14 main dungeons</strong>, look up all{' '}
              <strong>{editionMode === 'remastered' ? '128' : '90'} dungeon enemies and bosses</strong>,
              and find all <strong>{editionMode === 'remastered' ? '79' : '73'} Artifacts</strong> and{' '}
              <strong>23 Moogle Stamps</strong>. Learn which tribe to pick, how to combine spells,
              and how to claim every Alchemist scroll and crafting drop from Year 1 to Year 13.{' '}
              {editionMode === 'remastered'
                ? 'Tackle all 13 Hard Mode dungeons, 31 postgame scrolls, and 35 Memory Crystals when you want to go further.'
                : 'Hunt all 135 GameCube RetroAchievements when you want to go further.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  resumeStop
                    ? onNavigate('walkthrough', resumeStop.id)
                    : onNavigate('walkthrough', 'wt-01-river-belle')
                }
                className="btn-primary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                {resumeStop ? `Resume: ${resumeStop.yearLabel}` : 'Start Year 1: River Belle Path'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tribes-crafting')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                Tipa Trades &amp; Alchemist Scrolls
              </button>
              <button
                type="button"
                onClick={() => onNavigate('moogle-stamps')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                All 23 Moogle Stamps
              </button>
            </div>
          </div>

          <div className="ffcc-card min-w-0 rounded-2xl p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-myrrh)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.completed}
              max={Math.max(1, progress.total)}
              aria-label={`Overall 100% completion: ${progress.percent}%`}
              className="ffcc-progress mt-2.5 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} items checked
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Missables</p>
                <p className="font-mono font-bold text-[var(--accent-danger)]">
                  {progress.missablesCompleted}/{progress.missablesTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Key Milestones</p>
                <p className="font-mono font-bold text-[var(--accent-myrrh)]">
                  {gatesDone}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="ffcc-card min-w-0 rounded-2xl p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
            Choose Your Edition
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Remastered Edition (2020) vs. GameCube Original (2003/04)
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {(['remastered', 'gcn-2003'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetEdition(mode)}
                  className={`min-w-0 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'ffcc-callout-myrrh border-[var(--accent-myrrh)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-chalice)]'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--ink-primary)]">{info.label}</p>
                  <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[var(--accent-myrrh)]">
                    {info.contentScope}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <p>
              <strong className="text-[var(--ink-primary)]">Co-Op &amp; Storage:</strong>{' '}
              {activeEdition.coopAndStorage}
            </p>
            <p>
              <strong className="text-[var(--ink-primary)]">Achievements:</strong>{' '}
              {activeEdition.trophyScope}
            </p>
          </div>
        </div>

        <div className="ffcc-card flex min-w-0 flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chalice)]">
              Story &amp; Missables
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Guide Focus
            </h2>
            <div className="mt-3 flex gap-2">
              {(['completionist', 'story'] as GuideMode[]).map((gm) => (
                <button
                  key={gm}
                  type="button"
                  aria-pressed={guideMode === gm}
                  onClick={() => onSetGuideMode(gm)}
                  className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    guideMode === gm
                      ? 'ffcc-callout-chalice border-[var(--accent-chalice)] text-[var(--ink-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {gm === 'completionist' ? 'Full Guide' : 'Story + Missables'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Key Caravan Milestones
            </p>
            {gates.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">
                  {resolveSpoilerString(g.label, spoilerSafe)}
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    g.satisfied ? 'text-[var(--accent-myrrh)]' : 'text-[var(--accent-chalice)]'
                  }`}
                >
                  {g.satisfied ? '✓ SECURED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ffcc-card rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
              Year-by-Year Dungeon Progress (14 Base{editionMode === 'remastered' ? ' + 13 Hard Mode' : ''})
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Years 1–5+{editionMode === 'remastered' ? ' & Postgame Hard Mode' : ''}
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any Year to jump directly into its dungeons &amp; boss tactics
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleYears.map((y) => {
            const stat = progress.byYear[y.id];
            return (
              <button
                key={y.id}
                type="button"
                onClick={() => onJumpToYear(y.id)}
                className="group min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-myrrh)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-myrrh)]">
                    {y.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-0.5 truncate font-display text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-myrrh)]">
                  {y.dungeons}
                </p>
                {y.highlight && (
                  <p className="mt-0.5 truncate font-mono text-[9.5px] font-bold text-[var(--accent-chalice)]">
                    {y.highlight}
                  </p>
                )}
                <progress
                  value={stat.completed}
                  max={Math.max(1, stat.total)}
                  aria-label={`${y.label} progress: ${stat.percent}%`}
                  className="ffcc-progress mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} milestones
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <MiasmaStreamAndYearSchematic
        editionMode={editionMode}
        spoilerSafe={spoilerSafe}
        onSelectStop={(stopId) => onNavigate('walkthrough', stopId)}
      />
    </div>
  );
}
