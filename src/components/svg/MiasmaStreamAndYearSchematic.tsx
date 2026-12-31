import type { EditionMode } from '../../types/guide';

interface MiasmaStreamAndYearSchematicProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  onSelectStop?: (stopId: string) => void;
}

export function MiasmaStreamAndYearSchematic({
  editionMode,
  spoilerSafe,
  onSelectStop,
}: MiasmaStreamAndYearSchematicProps) {
  const finaleTitle = spoilerSafe ? 'Year 5+ · Final Region' : 'Year 5+ · Mt. Vellenge';
  const postSub =
    editionMode === 'gcn-2003'
      ? 'Cycles 1–3 · 73 Artifacts'
      : '13 Hard Dungeons · Testament';
  const postBadge =
    editionMode === 'gcn-2003'
      ? 'Alchemist Yr 12/13 Scrolls'
      : 'Meteor Ring · 27 Mimics';

  const nodes: {
    id: string;
    stopId: string;
    title: string;
    sub: string;
    badge: string;
    x: number;
    y: number;
    w: number;
    accent: string;
  }[] = [
    { id: 'y1', stopId: 'wt-01-river-belle', title: 'Year 1 · Tipa & Downs', sub: 'River Belle · Mushroom · Mine', badge: 'Create 4 Trade Houses!', x: 18, y: 48, w: 222, accent: 'var(--accent-myrrh)' },
    { id: 'y2', stopId: 'wt-04-goblin-wall', title: 'Year 2 · Vale & Veo Lu', sub: 'Goblin · Tida · Manor · Sluice', badge: 'Alfitaria · Shella · Sluice', x: 256, y: 48, w: 222, accent: 'var(--accent-chalice)' },
    { id: 'y3', stopId: 'wt-08-selepation-cave', title: 'Year 3 · Plains of Fum', sub: 'Selepation · Daemon’s Court', badge: 'Cycle 1–2 Scroll Guard', x: 494, y: 48, w: 222, accent: 'var(--accent-magicite)' },
    { id: 'y4', stopId: 'wt-10-kilanda', title: 'Year 4 · Kilanda & Rebena', sub: 'Kilanda · Curach · Rebena', badge: 'Missing Princess (100k)', x: 732, y: 48, w: 210, accent: 'var(--accent-danger)' },
    { id: 'y5', stopId: 'wt-13-lynari-desert', title: 'Year 5 · Lynari Desert', sub: 'Thunder→Grav→Fire→Blizz→Holy', badge: 'UNKNOWN ELEMENT PUZZLE', x: 18, y: 174, w: 294, accent: 'var(--accent-chalice)' },
    { id: 'y6', stopId: 'wt-14-mount-vellenge', title: finaleTitle, sub: 'Cycle 1 Only · No Myrrh Tree', badge: 'Yr 12/13 Alchemist Scrolls!', x: 334, y: 174, w: 300, accent: 'var(--accent-myrrh)' },
    {
      id: 'y7',
      stopId: editionMode === 'gcn-2003' ? 'wt-14-mount-vellenge' : 'wt-15-hard-dungeons-overview',
      title: editionMode === 'gcn-2003' ? 'Cycle 3 · 73 Artifacts' : 'Postgame · 13 Hard Dungeons',
      sub: postSub,
      badge: postBadge,
      x: 656,
      y: 174,
      w: 286,
      accent: 'var(--accent-magicite)',
    },
  ];

  return (
    <div className="ffcc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
            Verified Caravan Year Progression &amp; Miasma Stream Rotation
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            3 Myrrh Drops = 1 Year · Respawns After 4 Other Drops · Lynari 5-Spell Unknown Element
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Streams Rotate W→F→Wi→E Yearly
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 278"
          className="h-auto min-w-[680px] w-full"
          role="group"
          aria-label={
            editionMode === 'gcn-2003'
              ? 'Interactive Final Fantasy Crystal Chronicles GameCube roadmap showing Years 1 through 5+, Lynari Desert 5-spell Unknown Element unlock, Alchemist Year 12 and 13 scroll guards, and Cycle 3 73-Artifact completion'
              : 'Interactive Final Fantasy Crystal Chronicles roadmap showing Years 1 through 5+, Lynari Desert 5-spell Unknown Element unlock, Alchemist Year 12 and 13 scroll guards, and 13 Remastered Hard Mode Dungeons'
          }
        >
          <defs>
            <marker id="ffcc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-myrrh)" />
            </marker>
          </defs>

          <text x="18" y="28" className="svg-title" fontSize="11.5">
            YEARS 1–4: BUILD 4 TIPA PRODUCTION TRADES, PROTECT CYCLE 1–2 SCROLLS &amp; COLLECT STAMPS
          </text>
          <text x="195" y="158" className="svg-title" fontSize="11.5">
            {editionMode === 'gcn-2003'
              ? 'YEAR 5+ & CYCLE 3: LYNARI UNKNOWN ELEMENT, FINAL REGION & 73 ARTIFACTS'
              : 'YEAR 5+ & POSTGAME: LYNARI UNKNOWN ELEMENT, FINAL REGION & 13 HARD MODE DUNGEONS'}
          </text>

          <path d="M 240 85 L 252 85" className="svg-myrrh-stroke" strokeWidth="1.6" markerEnd="url(#ffcc-arr)" />
          <path d="M 478 85 L 490 85" className="svg-myrrh-stroke" strokeWidth="1.6" markerEnd="url(#ffcc-arr)" />
          <path d="M 716 85 L 728 85" className="svg-myrrh-stroke" strokeWidth="1.6" markerEnd="url(#ffcc-arr)" />
          <path d="M 837 122 L 837 138 L 165 138 L 165 170" fill="none" className="svg-chalice-stroke" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#ffcc-arr)" />
          <path d="M 312 211 L 330 211" className="svg-myrrh-stroke" strokeWidth="1.6" markerEnd="url(#ffcc-arr)" />
          <path d="M 634 211 L 652 211" className="svg-myrrh-stroke" strokeWidth="1.6" markerEnd="url(#ffcc-arr)" />

          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => onSelectStop?.(n.stopId)}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectStop(n.stopId);
                }
              }}
              role={onSelectStop ? 'button' : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              aria-label={onSelectStop ? `Jump to dungeon stop ${n.title}` : undefined}
              className={onSelectStop ? 'svg-interactive-node cursor-pointer' : undefined}
            >
              <rect x={n.x} y={n.y} width={n.w} height="74" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={n.x + 8} y={n.y + 1} width={n.w - 16} height="4" rx="2" fill={n.accent} />
              <text x={n.x + 12} y={n.y + 26} className="svg-label" fontSize="11.5" fontWeight="700">
                {n.title}
              </text>
              <text x={n.x + 12} y={n.y + 44} className="svg-sub" fontSize="10.2">
                {n.sub}
              </text>
              <text x={n.x + 12} y={n.y + 62} fill={n.accent} fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {n.badge}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
