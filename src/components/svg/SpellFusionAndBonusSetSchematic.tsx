export function SpellFusionAndBonusSetSchematic() {
  return (
    <div className="ffcc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-magicite)]">
            Verified Solo Spell Fusion Order &amp; Cycle 1–3 Bonus Point Sets
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Command Ring Order Matters (Element→Life = Holy vs. Life→Element = Slow) · Sets 1–8
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          79 Artifacts (Remastered) · 73 (GCN)
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 205"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Single-player Command Ring spell fusion reference showing Element plus Life equals Holy while Life plus Element equals Slow, alongside Dungeon Cycle 1 to 3 Artifact Set 1 to 8 brackets"
        >
          {/* Left: Ordered Solo Spell Fusions */}
          <rect x="16" y="14" width="456" height="176" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="24" y="15" width="440" height="4" rx="2" fill="var(--accent-magicite)" />
          <text x="32" y="40" className="svg-title" fontSize="11.2">
            SOLO COMMAND RING FUSIONS (ORDER MATTERS!)
          </text>
          <text x="32" y="66" className="svg-label" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • E + E / E + E + E  →  -ra / -ga (Fire, Blizz, Thund)
          </text>
          <text x="32" y="88" className="svg-label" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • E1 + E2 (diff)     →  Gravity (grounds flyers)
          </text>
          <text x="32" y="110" fill="var(--accent-myrrh)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • E → Life (Raise)   →  HOLY (reveals ghosts!)
          </text>
          <text x="32" y="132" fill="var(--accent-chalice)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • Life → E           →  SLOW  |  Life→Cure→Cure → HASTE
          </text>
          <text x="32" y="154" className="svg-label" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            • Life → E1 → E2     →  STOP  |  E + Weapon → -strike
          </text>
          <text x="32" y="176" className="svg-sub" fontSize="10">
            No Barrier/Quake in FFCC · Meteor = Remastered Meteor Ring only
          </text>

          {/* Right: Cycle 1–3 Bonus Point Sets */}
          <rect x="488" y="14" width="456" height="176" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="496" y="15" width="440" height="4" rx="2" fill="var(--accent-chalice)" />
          <text x="504" y="40" className="svg-title" fontSize="11.2">
            ARTIFACT SETS 1–8 BY CYCLE &amp; BONUS BRACKET
          </text>
          <text x="504" y="68" className="svg-sub" fontSize="10.4" fontFamily="JetBrains Mono, monospace">
            Solo Shorthand: Low (0+) | Mid (95+) | High (119+) | Top (149+)
          </text>
          <text x="504" y="96" fill="var(--accent-myrrh)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Cycle 1:  Set 1  ·  Set 2  ·  Set 3  ·  Set 4
          </text>
          <text x="504" y="122" fill="var(--accent-magicite)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Cycle 2:  Set 3  ·  Set 4  ·  Set 5  ·  Set 6
          </text>
          <text x="504" y="148" fill="var(--accent-chalice)" fontSize="11.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            Cycle 3+: Set 5  ·  Set 6  ·  Set 7  ·  Set 8
          </text>
          <text x="504" y="176" className="svg-sub" fontSize="10">
            Brackets unlock eligibility (not 100% guarantee); keep 1 per clear.
          </text>
        </svg>
      </div>
    </div>
  );
}
