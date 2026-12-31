import { useEffect, useMemo, useState } from 'react';
import {
  MEMORY_CRYSTAL_GROUPS,
  MOG_GROOMING_RULES,
  MOOGLE_STAMPS,
} from '../../data/moogleStampsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface MoogleStampsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function MoogleStampsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: MoogleStampsViewProps) {
  const [filterType, setFilterType] = useState<'All' | 'Town' | 'Dungeon'>('All');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setFilterType('All');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(
    () => MOOGLE_STAMPS.filter((s) => filterType === 'All' || s.areaType === filterType),
    [filterType],
  );
  const doneCount = MOOGLE_STAMPS.filter((s) => checked[s.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
          All 23 Moogle Nests (9 Town + 14 Dungeon) · 9 Matching Stamp Sets
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Moogle Stamp Tracker ({doneCount}/23), Mog Grooming &amp;{' '}
          {editionMode === 'remastered' ? '35 Memory Crystals' : '9 Blazin’ Caravans Courses'}
        </h1>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['All', 'Town', 'Dungeon'] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filterType === t}
              onClick={() => setFilterType(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                filterType === t
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.id} id={s.id} className="ffcc-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
              <input
                id={`chk-${s.id}`}
                type="checkbox"
                checked={checked[s.id] === true}
                onChange={() => onToggle(s.id)}
                aria-label={`Mark Moogle Stamp #${s.number}: ${resolveSpoilerString(s.locationName, spoilerSafe)} collected`}
                className="h-4 w-4 cursor-pointer accent-[var(--accent-myrrh)]"
              />
            </label>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  #{s.number}. <SpoilerText text={s.locationName} spoilerSafe={spoilerSafe} />
                </span>
                <span className="ffcc-badge-chalice rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                  Set {s.setNumber} · {s.areaType}
                </span>
              </div>
              <p className="text-[var(--ink-secondary)]">
                <SpoilerText text={s.exactSpot} spoilerSafe={spoilerSafe} />
              </p>
              <p className="font-mono text-[10px] text-[var(--accent-myrrh)]">
                {editionMode === 'remastered'
                  ? `Set ${s.setNumber} Crystal: ${s.remasteredCrystal}`
                  : `Set ${s.setNumber}: Unlocks Blazin’ Caravans Course #${s.setNumber}`}
              </p>
            </div>
          </div>
        ))}
      </div>

      <section id="mog-grooming" className="grid gap-3 md:grid-cols-2">
        {MOG_GROOMING_RULES.map((r) => (
          <div key={r.title} className="ffcc-card rounded-2xl p-4 text-xs">
            <h2 className="font-display text-sm font-bold text-[var(--accent-chalice)]">{r.title}</h2>
            <p className="mt-1 text-[var(--ink-secondary)]">
              <SpoilerText text={r.detail} spoilerSafe={spoilerSafe} />
            </p>
          </div>
        ))}
      </section>

      {editionMode === 'remastered' && (
        <section id="memory-crystals" className="ffcc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Remastered Mimic System — All 35 Memory Crystals (27 In-Game + 8 Paid DLC)
          </h2>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Memory Crystals are shared automatically across all 8 characters on your save file and
            require matching Tribe &amp; Gender (cosmetic combat appearance + battle voice only).
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {MEMORY_CRYSTAL_GROUPS.map((g) => (
              <div
                key={g.id}
                id={g.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--ink-primary)]">{g.sourceCategory}</span>
                  <span className="ffcc-badge-magicite rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {g.count}
                  </span>
                </div>
                <p className="mt-1 text-[var(--ink-primary)]">{g.crystals}</p>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">{g.notes}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
