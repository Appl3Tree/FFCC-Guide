import { useEffect } from 'react';
import {
  ALCHEMIST_LADDER,
  COLLECTOR_CYCLE_MISSABLE_NOTES,
  COLLECTOR_CYCLE_MISSABLE_NOTES_GCN,
  FAMILY_TRADES,
  FOCUS_ATTACK_CLASSES,
  HARD_MODE_SCROLL_MAP,
  KEY_CRAFTING_MATERIALS,
  STORAGE_MOG_RULES,
  TRIBES,
} from '../../data/tribesCraftingData';
import type { EditionMode } from '../../types/guide';
import { TipaTownAndAlchemistSchematic } from '../svg/TipaTownAndAlchemistSchematic';

interface TribesCraftingViewProps {
  editionMode: EditionMode;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function TribesCraftingView({
  editionMode,
  focusRequest,
  onClearFocus,
}: TribesCraftingViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const visibleMaterials = KEY_CRAFTING_MATERIALS.filter(
    (m) => editionMode === 'remastered' || m.editionOnly !== 'remastered',
  );

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chalice)]">
          4 Playable Tribes · 8 Tipa Family Trades · Year 1–13 Alchemist Scroll Ladder
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Tribe Mechanics, Tipa Town Setup &amp; Permanent Alchemist Cutoffs
        </h1>
      </div>

      <TipaTownAndAlchemistSchematic />

      <section className="grid gap-4 md:grid-cols-2">
        {TRIBES.map((t) => (
          <article key={t.id} id={t.id} className="ffcc-card rounded-2xl p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">{t.name}</h2>
              <span className="ffcc-badge-myrrh rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                {t.baseStats}
              </span>
            </div>
            <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-chalice)]">
              {t.gearType} · Defend: {t.defendAction}
            </p>
            <p className="mt-1.5 text-[var(--ink-primary)]">
              <strong>Magic Speed &amp; Range:</strong> {t.magicTimingAndRange}
            </p>
            <p className="mt-1 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Focus Attacks:</strong> {t.focusHighlight}
            </p>
            {editionMode === 'remastered' && (
              <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-magicite)]">
                Remastered Ultimates: {t.remasteredUltimateWeapons}
              </p>
            )}
            <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{t.soloAndCoopRole}</p>
          </article>
        ))}
      </section>

      <section id="focus-attack-classes" className="ffcc-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Focus Attack Classes &amp; Interruption Rules
        </h2>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_ATTACK_CLASSES.map((fc) => (
            <div key={fc.type} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3">
              <p className="font-mono text-xs font-bold text-[var(--accent-myrrh)]">{fc.type}</p>
              <p className="mt-1 text-[var(--ink-secondary)]">{fc.rule}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ffcc-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          All 8 Tipa Family Trades (4 Mandatory Production Trades Flagged)
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {FAMILY_TRADES.map((ft) => (
            <div
              key={ft.id}
              id={ft.id}
              className={`rounded-xl border p-3 ${
                ft.mandatoryFor100
                  ? 'ffcc-callout-myrrh border-[var(--accent-myrrh)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {ft.name}
                </span>
                <span className="font-mono text-[9.5px] font-bold text-[var(--accent-chalice)]">
                  {ft.mandatoryFor100 ? 'MANDATORY' : 'OPTIONAL'}
                </span>
              </div>
              <p className="mt-1 text-[var(--ink-primary)]">{ft.roleSummary}</p>
              <p className="mt-1 font-mono text-[10px] text-[var(--ink-secondary)]">
                {ft.rankProgression}
              </p>
              <p className="mt-1 text-[10.5px] text-[var(--ink-muted)]">{ft.criticalTip}</p>
              {editionMode === 'remastered' && ft.remasteredNote && (
                <p className="mt-1 text-[10.5px] text-[var(--accent-magicite)]">{ft.remasteredNote}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="alchemist-ladder" className="ffcc-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Alchemist Dad Year 1–13 Scroll Ladder (Rank 0 → Rank 12)
        </h2>
        <p className="mt-1 text-[var(--ink-secondary)]">
          Switch to your Alchemist at the start of every year and talk to their father twice—once
          for your Gil allowance and a second time for that year’s scroll. Leave family letters
          unanswered and skip talking to siblings on your Alchemist so your family bond does not
          max out early and stall the next rank. Never advance from Rank 11 to Rank 12 without
          claiming <strong>Ring of Invincibility</strong> (Force Ring) first, or it is gone forever
          on that save.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {ALCHEMIST_LADDER.map((row) => (
            <div
              key={row.rank}
              className={`rounded-xl border p-2.5 ${
                row.missableWarning
                  ? 'ffcc-callout-danger border-[var(--accent-danger)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)]'
              }`}
            >
              <p className="font-mono text-[10.5px] font-bold text-[var(--accent-myrrh)]">
                {row.calendarYear} · Rank {row.rank}
              </p>
              <p className="font-semibold text-[var(--ink-primary)]">{row.scrollName}</p>
              {(editionMode === 'gcn-2003' && row.gcnMissableWarning
                ? row.gcnMissableWarning
                : row.missableWarning) && (
                <p className="mt-0.5 text-[10px] font-semibold text-[var(--accent-danger)]">
                  {editionMode === 'gcn-2003' && row.gcnMissableWarning
                    ? row.gcnMissableWarning
                    : row.missableWarning}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="collector-scroll-notes" className="ffcc-callout-chalice rounded-2xl p-4 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Cycle 1–2 Collector &amp; Family-Mail Scroll Warnings
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[var(--ink-secondary)]">
          {(editionMode === 'gcn-2003'
            ? COLLECTOR_CYCLE_MISSABLE_NOTES_GCN
            : COLLECTOR_CYCLE_MISSABLE_NOTES
          ).map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      </section>

      <section id="crafting-materials" className="ffcc-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Key Crafting Materials &amp; Monster/Chest Sources
        </h2>
        <p className="mt-1 text-[var(--ink-secondary)]">
          Where to farm essential base-game ores, Cycle 3 boss spoils
          {editionMode === 'remastered'
            ? ', and Remastered Hard Mode crafting materials.'
            : ' for endgame gear.'}
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--ink-muted)]">
                <th scope="col" className="py-2 pr-3">Material</th>
                <th scope="col" className="py-2 pr-3">Used For</th>
                <th scope="col" className="py-2">Where to Find</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {visibleMaterials.map((row) => (
                <tr key={row.id}>
                  <td className="py-2 pr-3 align-top font-semibold text-[var(--ink-primary)]">
                    {row.material}
                  </td>
                  <td className="py-2 pr-3 align-top text-[var(--ink-secondary)]">{row.usedFor}</td>
                  <td className="py-2 align-top text-[var(--ink-secondary)]">
                    <span>{row.sources}</span>
                    {editionMode === 'remastered' && row.remasteredNote && (
                      <span className="mt-0.5 block text-[11px] text-[var(--accent-magicite)]">
                        Remastered Hard Mode: {row.remasteredNote}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {editionMode === 'remastered' && (
        <section id="hard-mode-scrolls" className="ffcc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Remastered Hard Mode Scroll → Crafted Gear Map (All 31 Scrolls)
          </h2>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Every Remastered-new crafting scroll (30 boss-clear scrolls plus Gigantuar’s Zen
            Crafting drop in Moonlit Desert) mapped to the gear it actually forges.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--ink-muted)]">
                  <th scope="col" className="py-2 pr-3">Dungeon</th>
                  <th scope="col" className="py-2 pr-3">Scroll Name</th>
                  <th scope="col" className="py-2 pr-3">Crafted Gear</th>
                  <th scope="col" className="py-2">Effect &amp; Forge Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {HARD_MODE_SCROLL_MAP.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2 pr-3 align-top text-[var(--ink-muted)]">{row.dungeon}</td>
                    <td className="py-2 pr-3 align-top font-semibold text-[var(--ink-primary)]">
                      {row.scrollName}
                    </td>
                    <td className="py-2 pr-3 align-top font-mono text-[11px] text-[var(--accent-myrrh)]">
                      {row.craftedGear}
                    </td>
                    <td className="py-2 align-top text-[var(--ink-secondary)]">
                      {row.effectAndCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <section id="storage-mog-rules" className="ffcc-callout-magicite rounded-2xl p-4 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Storage Mog (Remastered) vs. GameCube Transfer Rules
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
          {STORAGE_MOG_RULES.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
