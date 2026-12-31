import { useEffect } from 'react';
import {
  GAMECUBE_RA_SUMMARY,
  PS4_TROPHIES,
  PS4_TROPHY_SUMMARY,
} from '../../data/achievementsData';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function AchievementsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: AchievementsViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const doneCount = PS4_TROPHIES.filter((t) => checked[t.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chalice)]">
          Remastered Non-Platinum Trophy List (9 Trophies · 315 PSN Points) &amp; GameCube RA #3885
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          {editionMode === 'remastered'
            ? `PS4 Remastered Trophies (${doneCount}/9 — 0 Platinum, 2 Gold, 2 Silver, 5 Bronze)`
            : 'GameCube Original (2003) — RetroAchievements #3885 (135 Achievements / 945 pts)'}
        </h1>
        <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
          {PS4_TROPHY_SUMMARY.note}
        </p>
      </div>

      {editionMode === 'remastered' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PS4_TROPHIES.map((t) => (
            <div key={t.id} id={t.id} className="ffcc-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${t.id}`}
                  type="checkbox"
                  checked={checked[t.id] === true}
                  onChange={() => onToggle(t.id)}
                  aria-label={`Mark Trophy ${t.name} earned`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={`chk-${t.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {t.name}
                  </label>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      t.grade === 'Gold'
                        ? 'ffcc-badge-chalice'
                        : t.grade === 'Silver'
                          ? 'ffcc-badge-magicite'
                          : 'ffcc-badge-myrrh'
                    }`}
                  >
                    {t.grade}
                  </span>
                </div>
                <p className="italic text-[var(--ink-muted)]">{t.officialDesc}</p>
                <p className="text-[var(--ink-secondary)]">
                  <SpoilerText text={t.exactRequirement} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <section id="gc-retroachievements-3885" className="ffcc-callout-magicite rounded-2xl p-5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            RetroAchievements #{GAMECUBE_RA_SUMMARY.gameId} — {GAMECUBE_RA_SUMMARY.title}
          </h2>
          <span className="ffcc-badge-magicite rounded px-2 py-0.5 font-mono text-[10px] font-bold">
            {GAMECUBE_RA_SUMMARY.achievements} Cheevos · {GAMECUBE_RA_SUMMARY.points} pts ({GAMECUBE_RA_SUMMARY.missableCount} Missable)
          </span>
        </div>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {GAMECUBE_RA_SUMMARY.subsets.map((sub) => (
            <div key={sub.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5">
              <p className="font-bold text-[var(--ink-primary)]">
                Subset #{sub.id}: {sub.name}{sub.points ? ` (${sub.points} pts)` : ''}
              </p>
              <p className="mt-0.5 text-[var(--ink-secondary)]">{sub.detail}</p>
            </div>
          ))}
        </div>
        <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
          {GAMECUBE_RA_SUMMARY.platformNotes.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
