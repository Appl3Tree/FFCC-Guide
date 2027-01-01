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

---

## T2-09 Deepening QA Pass (Complete 128-Entry Base + Hard Mode Bestiary & Drop/Scroll Audit)
- `npm run typecheck` (`tsc -b`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (5 test files, 14/14 tests passed, including 7 tests in `tests/bestiary.test.ts` validating all 128 bestiary entries, 90 GC / 128 Remastered edition counts, Firestore-safe IDs, all 154 walkthrough `inlineEnemies` references, 20 crafting materials, 31 Hard Mode scrolls incl. `Zen Crafting` → `Wiseman’s Soul`, zero spoiler leaks incl. `Mio` & `Worn Bandanna`, zero developer jargon, and strict GameCube edition fencing)
- `npm run audit:all`:
  - `audit:data`: **PASS** — 15 stops, 13 Hard Mode dungeons, 23 Moogle Stamps, 9 trophies, 19 key artifacts, 8 family trades, 20 crafting materials, 31 Hard Mode scrolls, 29 bosses + 74 base monsters + 25 Hard Mode monsters (128 bestiary entries), 305 unique IDs.
  - `audit:missables`: **PASS**
  - `audit:search`: **PASS** — all 16 search probes present (incl. `Zen Crafting`, `Scarletite`, `Vampire Bat`, `Eternal Sallet`), spoiler-safe gate & lazy chunk isolation across all 4 lazy data chunks and all 7 eager entry modules verified.
- `npm run build` + `scripts/postbuild.mjs`: **PASS** — `encyclopedia-reference` (`78.11 kB` / `19.93 kB` gzip) and `tribes-crafting-data` (`25.26 kB` / `7.92 kB` gzip) remain isolated lazy chunks; `dist/404.html` and parsed strict CSP invariants passed.
- `audit-player-voice.mjs FFCC-Guide --check`: **PASS** (`0 copy candidates`).
- **4-Viewport Headless Chromium QA (`1440×900`, `1024×768`, `768×1024`, `390×844` — Remastered & GameCube, Dark & Light):**
  - Cold-load lazy chunk requests (`encyclopedia-reference`, `tribes-crafting-data`, `artifacts-data`, `achievements-data`, `firebase`): **`0`**
  - Horizontal overflow across Hub, Walkthrough, Tribes/Crafting, and Bestiary: **`0 px`** on all 4 viewports; **`0`** clipped nav tabs; **`0`** broken `aria-controls` refs
  - Spoiler-safe mode: **`0`** raw `[[SPOILER:` tokens and **`0`** leaked secrets (`Mount Vellenge`, `Nest of Memories`, `Meteor Parasite`, `Raem`, `Memiroa`, `Leon Esla`, `Worn Bandanna`, `Mio`)
  - Verified interactions: Stop 12 `Lich` + `Vampire Bat` inline expansion & `Collapse all (2)`, Bestiary `128`/`29`/`74`/`25` filter counts, `Zen Crafting` → `#hmon-22` Gigantuar filter, empty-state reset, GameCube (`gcn-2003`) strict edition fencing (`90` entries, `0` Scarletite/Hard Mode scroll leaks), and Command Palette jump from `Zen Crafting` to `#hard-mode-scrolls`
  - Errors: **`0`** console errors, **`0`** uncaught page errors, **`0`** failed requests; desktop (`1440×900`) and mobile (`390×844`) screenshots visually inspected.
