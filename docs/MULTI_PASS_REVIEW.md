# Multi-Pass 6-Persona Production Review — `FFCC-Guide`

Every review pass was executed independently (`FfccReviewer6P` for Passes 1, 2, 3, 5, 6 and `FfccSecurityReviewer` for Pass 4). Every Critical, High, Medium, and Low finding logged below was remediated and re-verified with zero unresolved issues.

## Pass 1 — Senior Full-Stack Developer (`FfccReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Critical** | Prefixed `searchIndex.ts` doc IDs (`fusion-sf-04`, `event-ev-*`, `bestiary-boss-*`, `stamp-ms-*`, etc.) broke CommandPalette jump targets & sub-tab routing on 137/167 docs. | `src/data/searchIndex.ts`, `CommandPalette.tsx`, `ArtifactsView.tsx`, `CodexView.tsx`, `WalkthroughView.tsx` | Added exact rendered DOM `stopId` on every `makeDoc` call, wired `core-miasma-streams`, `artdoc-caps-sets`, `gc-retroachievements-3885`, and `core-year-*` handlers. Verified in real Chrome QA (`jumpMissingPrincess`, `jumpMiasmaTable`, `jumpRainyRuins` all `true`). |
| **Critical** | 7 PS4 Trophies lacked `editionOnly: 'remastered'`, capping `gcn-2003` completion at 53/60 (88%). | `src/data/trackables.ts`, `src/data/achievementsData.ts` | Marked all 9 PS4 Remastered Trophies `editionOnly: 'remastered'`. Verified GameCube mode shows `0 / 53 tracked milestones` (100% reachable). |
| **High** | Story Mode (`guideMode === 'story'`) showed blank page on `postgame` filter and unmounted focused optional stops after 100ms. | `src/components/views/WalkthroughView.tsx` | Added persistent `pinnedStopId` state + empty-state callout with `"Switch to True 100% Caravan"` CTA. |
| **Medium** | `NotesView` Permanent Reset left local Caravan Roster populated; synchronous `URL.revokeObjectURL` after `a.click()`. | `src/components/views/NotesView.tsx` | Cleared UID-scoped roster storage on reset; delayed `URL.revokeObjectURL` by `1000ms`. |
| **Low** | Hub `"Start Year 1: River Belle Path"` button did not pass `'wt-01-river-belle'`. | `src/components/views/HubView.tsx` | Passed `'wt-01-river-belle'` so active year filters reset cleanly. |

## Pass 2 — Principal UI/UX Designer (`FfccReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | Undefined `--surface-header` left sticky `<header>` and `<footer>` transparent. | `src/App.tsx` | Switched to `.ffcc-topbar` (`rgba(9, 19, 18, 0.94)` dark / `rgba(247, 244, 236, 0.94)` light). Verified via `getComputedStyle` in Chrome. |
| **High** | WCAG AA contrast violations on Skip Link (light), Confirm Reset (dark), and nested `.ffcc-badge-magicite` / `--ink-muted` (light). | `src/App.tsx`, `src/components/views/NotesView.tsx`, `src/index.css` | Applied `.ffcc-skip-link` (with `sr-only focus:not-sr-only`), `.ffcc-btn-danger-soft`, `.ffcc-btn-danger-solid`, darkened `:root --accent-magicite` to `#0c4a6e` and `--ink-muted` to `#465f5a`. |
| **Low** | Unclipped top accent bars on rounded SVG cards; static `13 HARD MODE DUNGEONS` heading under `gcn-2003`. | `src/components/svg/*.tsx` | Inset all top accent bars (`x+8, w-16`) cleanly inside rounded corners; branched `MiasmaStreamAndYearSchematic` header & `aria-label` on `editionMode`. Verified visually in Chrome screenshots. |

## Pass 3 — Veteran FFCC 100% Completionist & Fact-Checker (`FfccReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Critical** | Raw `[[SPOILER:...]]` & spoiler leaks (`Mount Vellenge`, `Nest of Memories`, `Mag Mell`) in `CodexView`, `WalkthroughView` boss climate, `MoogleStampsView` grooming rules, and `SyncConflictModal`. | `CodexView.tsx`, `WalkthroughView.tsx`, `MoogleStampsView.tsx`, `SyncConflictModal.tsx` | Wrapped all fields in `<SpoilerText>`, normalized `CodexView` boss search via `resolveSpoilerString`, and used `spoilerLabel` in `SyncConflictModal`. Verified **0 spoiler leaks & 0 raw `[[SPOILER:` tokens** across all views in Chrome QA. |
| **Medium** | `FUSION_TIMING_LEGEND` (`Type A–E`) and `FOCUS_ATTACK_CLASSES` were exported but unrendered. | `ArtifactsView.tsx`, `TribesCraftingView.tsx`, `searchIndex.ts` | Rendered both reference tables in their respective views and indexed both in `loadExtendedSearchDocs()`. |
| **Low** | Raw `(ms-XX)` IDs appeared in walkthrough prose. | `src/data/walkthroughData.ts` | Replaced with player-friendly `(Stamp #XX)` labels. |

## Pass 4 — Application Security Engineer (`FfccSecurityReviewer`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | Cross-account local bleed & unsanitized storage writes in `NotesView` Caravan Roster telemetry. | `src/components/views/NotesView.tsx` | Scoped storage key by `ownerUid`, reloaded on `ownerUid` change, parsed with `FORBIDDEN_ROSTER_KEYS` reviver, sanitized & enforced `maxLength` on all 5 inputs, cleared on reset. |
| **Medium** | Unpinned mutable `@v4`/`@v3` tags in GitHub Actions deploy workflow. | `.github/workflows/deploy.yml` | Pinned all 4 actions to verified 40-char immutable commit SHAs (`checkout`, `setup-node`, `upload-pages-artifact`, `deploy-pages`). |
| **Medium** | Substring-only CSP gate in `postbuild.mjs` & silent no-op `-- --dist` CI flag. | `scripts/postbuild.mjs`, `.github/workflows/deploy.yml` | Upgraded `postbuild.mjs` to full directive-map CSP parser checking exact token sets, zero inline scripts/styles, zero external font/CSS links, and `dist/404.html` byte parity; switched CI to `npm run audit:all`. |
| **Medium** | `firestore.rules` allowed up to 2,000 arbitrary keys in `checked` map. | `firestore.rules` | Tightened `validCheckedMap` cap from `2000` to `128` keys. |
| **Low** | Missing `ownerUid`/`authSeq` guard on `resolveConflict` and async file import (`replaceState`). | `src/types/guide.ts`, `src/lib/syncEngine.ts`, `src/hooks/useGuideProgress.ts`, `NotesView.tsx` | Added `ownerUid` + `authSeq` to `SyncConflict`, concurrent resolution ref guard, and `expectedUid` check on `replaceState`. |
| **Low** | CSP `hasFirebase` differed from `isFirebaseConfigured` & permissive `VALID_AUTH_DOMAIN_RE`. | `vite.config.ts` | Required all 4 Firebase env vars before widening CSP and tightened RFC 1035/1123 hostname regex. |
| **Low** | Password reset error mapping exposed `auth/user-not-found` when EEP is off. | `src/components/ui/AuthSyncModal.tsx` | Handled `auth/user-not-found` neutrally in reset mode with non-enumerating feedback. |
| **Low** | Defense-in-depth sanitization gaps in `mergeStates`, `sanitizeGuideState`, and incompatible cloud doc overwrite guard. | `src/lib/syncEngine.ts`, `src/lib/storage.ts`, `src/hooks/useGuideProgress.ts` | Sanitized `cloudNote`, enforced `FORBIDDEN_MERGE_KEYS`/`MAX_CHECKED_KEYS`, rejected mismatched `guideSlug`/`schemaVersion`, and kept `syncBlockedRef = true` when `rawCloud !== null && !cloudState`. |

## Pass 5 — Performance Engineer (`FfccReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | Unhandled promise rejections on dynamic import failures in `CommandPalette` and `WalkthroughView`. | `CommandPalette.tsx`, `WalkthroughView.tsx` | Added `.catch()` handlers and graceful offline fallback copy. |
| **Low** | Per-keystroke `resolveSpoilerString` & object cloning in `searchDocs` + unstable inline `onClearFocus` callbacks. | `src/data/searchIndex.ts`, `src/App.tsx` | Precomputed `safeTitle`/`fullTitle`/`safeSubtitle`/`fullSubtitle` inside `makeDoc` and memoized `handleClearFocus` with `useCallback`. |

## Pass 6 — QA & Accessibility Engineer (`FfccReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | Missing `Tab` focus traps in `SyncConflictModal` & `CommandPalette`; unscrollable modals on small mobile viewports. | `SyncConflictModal.tsx`, `CommandPalette.tsx`, `AuthSyncModal.tsx` | Added `Tab`/`Shift+Tab` cycling + `isConnected` focus restoration in `SyncConflictModal`/`CommandPalette` (keeping `AuthSyncModal` password-manager-safe without focus traps), plus `max-h-[calc(100dvh-2rem)] overflow-y-auto` on modal cards. |
| **Medium** | Bare 14–16px checkboxes failed WCAG 2.5.8 (24×24px minimum target size). | `WalkthroughView.tsx`, `ArtifactsView.tsx`, `MoogleStampsView.tsx`, `AchievementsView.tsx` | Wrapped every checkbox in a `28×28px` `<label>` hit target and linked plain titles via `htmlFor`. |
| **Medium** | Missing `aria-pressed` on Auth mode tabs, `outline-none` hiding `:focus-visible`, Label-in-Name mismatch on `ESC`, missing `tabIndex={-1}` on `<main>`. | `AuthSyncModal.tsx`, `CodexView.tsx`, `NotesView.tsx`, `CommandPalette.tsx`, `App.tsx` | Added `aria-pressed`, replaced `outline-none` with `.ffcc-input`, updated `aria-label="Close search (Esc)"`, and added `tabIndex={-1}` to `<main>`. |
