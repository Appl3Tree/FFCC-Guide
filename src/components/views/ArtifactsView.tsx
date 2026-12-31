import { useEffect, useState } from 'react';
import {
  ARTIFACT_HIGHLIGHTS,
  ARTIFACT_TOTALS_AND_CAPS,
  FUSION_TIMING_LEGEND,
  MULTIPLAYER_SPELL_FUSIONS,
  SOLO_SPELL_FUSIONS,
  SPELL_FUSION_CORRECTIONS,
} from '../../data/artifactsData';
import type { EditionMode } from '../../types/guide';
import { SpellFusionAndBonusSetSchematic } from '../svg/SpellFusionAndBonusSetSchematic';

interface ArtifactsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type ArtTab = 'artifacts' | 'solo-fusion' | 'mp-fusion';

export function ArtifactsView({
  checked,
  onToggle,
  editionMode,
  focusRequest,
  onClearFocus,
}: ArtifactsViewProps) {
  const [subTab, setSubTab] = useState<ArtTab>('artifacts');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (SOLO_SPELL_FUSIONS.some((s) => s.id === id)) setSubTab('solo-fusion');
    else if (id === 'fusion-timing-legend' || MULTIPLAYER_SPELL_FUSIONS.some((m) => m.id === id)) setSubTab('mp-fusion');
    else setSubTab('artifacts');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const activeArtifacts = ARTIFACT_HIGHLIGHTS.filter(
    (a) => !a.editionOnly || a.editionOnly === editionMode,
  );
  const doneCount = activeArtifacts.filter((a) => checked[a.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-magicite)]">
          Permanent Character Growth ({editionMode === 'remastered' ? '79 Remastered' : '73 GameCube'} Artifacts) &amp; Ordered Spell Fusion
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Key Rings, Pockets &amp; Pendants ({doneCount}/{activeArtifacts.length}) &amp; Magicite Fusion Tables
        </h1>

        <div id="artdoc-caps-sets" className="ffcc-callout-chalice mt-3 rounded-xl p-3 text-xs text-[var(--ink-primary)]">
          <strong>Permanent Artifact Totals ({editionMode === 'remastered' ? 'Remastered 79' : 'GameCube 73'}):</strong>{' '}
          {editionMode === 'remastered'
            ? ARTIFACT_TOTALS_AND_CAPS.remasteredBreakdown
            : ARTIFACT_TOTALS_AND_CAPS.gcnBreakdown}
          . <span className="text-[var(--ink-secondary)]">{ARTIFACT_TOTALS_AND_CAPS.forceRingCorrection}</span>
        </div>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {ARTIFACT_TOTALS_AND_CAPS.caps.map((cap) => (
            <div key={cap.stat} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2.5 text-xs">
              <p className="font-mono text-[10px] text-[var(--ink-muted)]">{cap.stat}</p>
              <p className="font-mono text-sm font-bold text-[var(--accent-myrrh)]">
                {editionMode === 'remastered' ? cap.remasteredMax : cap.gcnMax}
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-2.5 list-disc space-y-0.5 pl-4 text-[11px] text-[var(--ink-secondary)]">
          {SPELL_FUSION_CORRECTIONS.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ['artifacts', `Key Rings, Pockets & Pendants (${doneCount}/${activeArtifacts.length})`],
              ['solo-fusion', `Solo Command Ring Fusions (${SOLO_SPELL_FUSIONS.length})`],
              ['mp-fusion', `Multiplayer Timing Fusions (${MULTIPLAYER_SPELL_FUSIONS.length})`],
            ] as [ArtTab, string][]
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
      </div>

      <SpellFusionAndBonusSetSchematic />

      {subTab === 'artifacts' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {activeArtifacts.map((a) => (
            <div key={a.id} id={a.id} className="ffcc-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${a.id}`}
                  type="checkbox"
                  checked={checked[a.id] === true}
                  onChange={() => onToggle(a.id)}
                  aria-label={`Mark Artifact ${a.name} collected`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${a.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {a.name}
                  </label>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      a.editionOnly ? 'ffcc-badge-magicite' : 'ffcc-badge-chalice'
                    }`}
                  >
                    {a.category}
                  </span>
                </div>
                <p className="font-mono text-[10.5px] text-[var(--accent-myrrh)]">{a.effect}</p>
                <p className="text-[11px] text-[var(--ink-secondary)]">{a.bestSource}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'solo-fusion' && (
        <div className="grid gap-3 md:grid-cols-2">
          {SOLO_SPELL_FUSIONS.map((s) => (
            <article key={s.id} id={s.id} className="ffcc-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {s.spell}
                </h2>
                <span className="ffcc-badge-myrrh rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {s.combination}
                </span>
              </div>
              <p className="mt-1.5 text-[var(--ink-secondary)]">{s.effectAndTip}</p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'mp-fusion' && (
        <div className="space-y-4">
          <section id="fusion-timing-legend" className="ffcc-callout-magicite rounded-2xl p-4 text-xs">
            <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Multiplayer Ring Release Timing Legend (Type A–E)
            </h2>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {FUSION_TIMING_LEGEND.map((row) => (
                <div key={row.type} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5">
                  <p className="font-mono text-[11px] font-bold text-[var(--accent-magicite)]">{row.type}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{row.window}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {MULTIPLAYER_SPELL_FUSIONS.map((m) => (
              <article key={m.id} id={m.id} className="ffcc-card rounded-2xl p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    {m.spell}
                  </h2>
                  <span className="ffcc-badge-magicite rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {m.combination}
                  </span>
                </div>
                <p className="mt-1.5 text-[var(--ink-secondary)]">{m.effectAndTip}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
