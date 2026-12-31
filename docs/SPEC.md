# Specification — Final Fantasy Crystal Chronicles (`FFCC-Guide`)

## 1. Visual Design Direction
- **Theme Identity:** *Myrrh Chalice Emerald Dew & Tipa Caravan Sunlit Timber* — deep enchanted woodland slate with luminous Myrrh emerald, Crystal Chalice gold, and Magicite azure accents in Dark Mode (`Miasma Forest Night`), paired with warm `Tipa Village Parchment` Light Mode.
- **WCAG AA Invariant:** Every foreground/background pair (including `.ffcc-skip-link`, `.btn-primary`, `.tab-pill-active`, and stacked `.spoiler-chip`) engineered `>= 5.3:1`.
- **Typography:** Self-hosted `@fontsource/cinzel` (display), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (Years, Cycles, Bonus Point Sets, Spell Fusion order).

## 2. Edition & Playstyle Lenses
- **Edition Lens:** `remastered` (PS4 / Switch / Android — 13 Postgame Hard Mode Dungeons, 79 Artifacts, 27 In-Game Memory Crystals, Storage Mog, Online Cross-Play; notes Jan/Feb 2025 iOS withdrawal) vs `gcn-2003` (GameCube Original — 73 Artifacts, GBA Link-Cable Couch Co-Op, Shared Caravan Save, *Blazin' Caravans* & GC RetroAchievements #3885).
- **Playstyle Mode:** `completionist` (All 79/73 Artifacts, 23 Moogle Stamps, 13 Hard Mode Dungeons, Year 13 Greatest Weapon & Trophy Events) vs `story` (Years 1–5 Main Caravan Route + Missable Guards).

## 3. Navigation & 3 Bespoke Inline SVGs
- **8 Views:** `Tipa Caravan Hub`, `Years 1–5 & 13 Hard Dungeons`, `79 Artifacts & Spell Fusion`, `4 Tribes & 8 Family Trades`, `23 Moogle Stamps & Mimics`, `Bosses & Caravan Events`, `Trophies & GC RA Set`, `Caravan Diary`.
- **3 Verified Custom Inline SVGs:**
  1. `MiasmaStreamAndYearSchematic` — Interactive Year 1–5 Miasma Stream elemental rotation matrix + Lynari Desert 5-spell Unknown Element unlock + Remastered 13 Hard Mode Dungeons.
  2. `SpellFusionAndBonusSetSchematic` — Ordered Solo Command Ring Spell Fusion chart (`Element→Life = Holy` vs `Life→Element = Slow`) + Cycle 1–3 Bonus Point Set 1–8 matrix.
  3. `TipaTownAndAlchemistSchematic` — 4 Mandatory Production Characters (`Alchemist / Blacksmith / Tailor / Merchant`) + Year 2–13 Alchemist Rank 1–12 Scroll Ladder + Storage Mog crafted-gear non-transfer rule.

## 4. Security, Performance & Cloud Sync
- Strict CSP (`style-src 'self'`, `font-src 'self'`, `img-src 'self' data:`, Firebase origins emitted ONLY on Firebase-configured builds, parsed `<meta>` postbuild gate, zero `'unsafe-inline'`).
- 5 lazy chunks isolated from initial cold paint (`artifacts-data`, `tribes-crafting-data`, `achievements-data`, `encyclopedia-reference`, `firebase`).
- Hardened `firestore.rules` scoped to `/users/{userId}/guides/ffcc`, `ownerUid`-guarded `NotesView`, `syncBlockedRef` preserved on failed cloud read, and password-manager-safe `AuthSyncModal`.
