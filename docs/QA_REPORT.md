# QA & Verification Report — `FFCC-Guide`

## Automated Verification Suite (Post-Final-Edit)
- `npm run typecheck` (`tsc -b`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (4 test files, 7/7 tests passed: `progressAndGate`, `spoilerText`, `storage`, `syncEngine`)
- `npm run audit:all`:
  - `audit:data`: **PASS** — 15 stops, 13 Hard Mode dungeons, 23 Moogle Stamps, 9 PS4 trophies, 19 key artifacts, 8 family trades, 29 bosses, 155 unique IDs.
  - `audit:missables`: **PASS** — Alchemist Rank 11→12 Force Ring cutoff, Year 13 Ultima Scroll, Lynari 5-spell Unknown Element order, Gurdy Year 7+ Striped Apple, Mount Vellenge Cycle 1 warning, Storage Mog non-transfer rule, 9 Moogle Stamp Sets, well-formed `[[SPOILER:...]]` tokens.
  - `audit:search`: **PASS** — all 12 domain probes present, spoiler-safe gate & lazy chunk isolation verified.
- `npm audit --omit=dev`: **PASS** — 0 production vulnerabilities.
- `npm run build` + `scripts/postbuild.mjs`: **PASS** — `dist/index.html` and `dist/404.html` byte-identical, parsed strict CSP verified (zero `unsafe-inline`/`unsafe-eval`/wildcards/external font links), initial app chunk `145.3 kB` (`43.5 kB` gzip) with lazy chunks (`artifacts-data`, `tribes-crafting-data`, `achievements-data`, `encyclopedia-reference`, `firebase`) isolated cleanly.

## Real Chrome Browser QA (`vite preview` @ `http://127.0.0.1:4197/FFCC-Guide/`)
- **Viewports Verified:** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) — Dark & Light themes.
- **Errors:** `0` console errors, `0` uncaught page errors, `0` failed network/asset requests.
- **Overflow:** `0` horizontal overflow on Desktop, Tablet, and Mobile.
- **Cold-Load Bundle Isolation:** `firebaseColdLoaded: false`, `lazyDataColdLoaded: false`.
- **Spoiler-Safe Default Mode:** `0` leaks and `0` raw `[[SPOILER:` tokens across Hub, Walkthrough, Moogle Stamps, Codex, Achievements, and CommandPalette (`Raem` query = `0` hits when Spoiler-Safe ON).
- **Edition Lens:** GameCube (`gcn-2003`) mode displays `53` active trackables (`100%` reachable); Remastered displays `82` active trackables.
- **Interactive Flows Verified:** Checkbox toggle + page reload persistence (`true`), inline Boss Dossier expansion (`Giant Crab` → `Pincer Slam`), CommandPalette sub-tab & DOM target jumps (`Missing Princess`, `Miasma Stream`, `Rainy Ruins`), `AuthSyncModal` `"Local-Only Offline Mode"` rendering, opaque `.ffcc-topbar` header (`rgba(9, 19, 18, 0.94)`).
- **Visual SVG Inspection:** All 3 custom inline SVGs (`MiasmaStreamAndYearSchematic`, `SpellFusionAndBonusSetSchematic`, `TipaTownAndAlchemistSchematic`) visually inspected in Chrome screenshots — crisp typography, inset accent bars with zero corner overhang, zero text overlap or clipping, strong dark/light contrast.
