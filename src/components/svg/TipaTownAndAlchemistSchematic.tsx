export function TipaTownAndAlchemistSchematic() {
  const trades = [
    { name: '1. Alchemist', role: 'Ranks 1–12 Scrolls', key: 'Yr 12 Force Ring · Yr 13 Ultima!', x: 18, col: 'var(--accent-danger)' },
    { name: '2. Merchant', role: 'Rare Mats & Discounts', key: 'Lv.3 sells Ultimite & Dark Sphere', x: 254, col: 'var(--accent-chalice)' },
    { name: '3. Blacksmith', role: 'Weapons & Armor', key: 'Lv.3 crafts Greatest Weapon', x: 490, col: 'var(--accent-myrrh)' },
    { name: '4. Tailor', role: 'Accessories & Rings', key: 'Lv.3 crafts Force Ring', x: 726, col: 'var(--accent-magicite)' },
  ];

  return (
    <div className="ffcc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chalice)]">
            Verified Tipa Village 4-Production-Trade Blueprint &amp; Storage Mog Rule
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Create All 4 Mandatory Production Characters in Year 1 · Talk to Alchemist Dad Every Year!
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Force Ring ≠ Dungeon Artifact!
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 184"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Tipa Village 4 mandatory production trades (Alchemist, Merchant, Blacksmith, Tailor) and critical Storage Mog rule that crafted gear cannot be transferred between characters"
        >
          {trades.map((t) => (
            <g key={t.name}>
              <rect x={t.x} y="16" width="216" height="84" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={t.x + 8} y="17" width="200" height="4" rx="2" fill={t.col} />
              <text x={t.x + 12} y="42" className="svg-label" fontSize="11.8" fontWeight="700">
                {t.name}
              </text>
              <text x={t.x + 12} y="62" className="svg-sub" fontSize="10.4">
                {t.role}
              </text>
              <text x={t.x + 12} y="84" fill={t.col} fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {t.key}
              </text>
            </g>
          ))}

          <rect x="18" y="116" width="924" height="54" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-danger)" strokeWidth="1.4" />
          <text x="480" y="138" textAnchor="middle" className="svg-label" fontSize="11.2" fontWeight="700">
            CRITICAL CUTOFF &amp; STORAGE MOG RULE: CRAFTED GEAR CANNOT BE TRANSFERRED!
          </text>
          <text x="480" y="158" textAnchor="middle" className="svg-sub" fontSize="10.2" fontFamily="JetBrains Mono, monospace">
            Claim Rank 11 Ring of Invincibility BEFORE Rank 12 · Transfer SCROLLS + MATERIALS via Storage Mog, then forge on your main!
          </text>
        </svg>
      </div>
    </div>
  );
}
