export type ThemeMode = 'dark' | 'light';
export type EditionMode = 'remastered' | 'gcn-2003';
export type GuideMode = 'completionist' | 'story';

export type YearId = 'year1' | 'year2' | 'year3' | 'year4' | 'year5' | 'postgame';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'artifacts'
  | 'tribes-crafting'
  | 'moogle-stamps'
  | 'codex'
  | 'achievements'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeYearFilter: YearId | 'all';
  showOnlyMissablesAndStamps: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  category: 'stamp' | 'scroll' | 'event' | 'hard-dungeon';
  editionOnly?: 'remastered';
}

export interface BossGuide {
  name: string;
  spoilerAlias?: string;
  climateAndMog: string;
  keyAttacks: string;
  recommendedFusion: string;
  strategy: string[];
  notableArtifacts: string;
}

export interface WalkthroughStop {
  id: string;
  order: number;
  yearId: YearId;
  yearLabel: string;
  title: string;
  spoilerTitle?: string;
  regionAndStream: string;
  hotspots?: string;
  cutoffWarning?: string;
  editionDelta?: { remastered: string; gcn2003: string };
  summary: string;
  steps: string[];
  pickups: StopPickup[];
  inlineEnemies: string[];
  boss?: BossGuide;
  storyModeEssential: boolean;
  editionOnly?: 'remastered';
}

export interface HardDungeonEntry {
  id: string;
  name: string;
  baseCounterpart: string;
  boss: string;
  recommendedResistances: string;
  routeSteps: string[];
  chestAndEnemyDrops: string;
  dungeonArtifacts: string;
  completionPool: string;
  memoryCrystals: string;
}

export interface ArtifactHighlightEntry {
  id: string;
  name: string;
  category: 'Ring' | 'Pocket' | 'Heart Pendant' | 'Top Stat';
  effect: string;
  bestSource: string;
  editionOnly?: 'remastered';
}

export interface SpellFusionEntry {
  id: string;
  spell: string;
  mode: 'Solo Command Ring' | 'Multiplayer Only';
  combination: string;
  effectAndTip: string;
}

export interface TribeEntry {
  id: string;
  name: string;
  baseStats: string;
  gearType: string;
  defendAction: string;
  magicTimingAndRange: string;
  focusHighlight: string;
  remasteredUltimateWeapons: string;
  soloAndCoopRole: string;
}

export interface FamilyTradeEntry {
  id: string;
  name: string;
  mandatoryFor100: boolean;
  roleSummary: string;
  rankProgression: string;
  criticalTip: string;
  remasteredNote?: string;
}

export interface AlchemistRankEntry {
  calendarYear: string;
  rank: number;
  scrollName: string;
  missableWarning?: string;
  gcnMissableWarning?: string;
}

export interface MoogleStampEntry {
  id: string;
  number: number;
  setNumber: number;
  remasteredCrystal: string;
  areaType: 'Town' | 'Dungeon';
  locationName: string;
  exactSpot: string;
}

export interface MemoryCrystalGroup {
  id: string;
  sourceCategory: string;
  count: string;
  crystals: string;
  notes: string;
}

export type BestiaryCategory =
  | 'Base Dungeon Boss'
  | 'Hard Mode Boss'
  | 'Final Boss'
  | 'Base Dungeon Monster'
  | 'Hard Mode Monster';

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: BestiaryCategory;
  dungeon: string;
  weaknessAndSpell: string;
  keyAttacks: string;
  tactics: string;
  notableDrops?: string;
  remasteredNote?: string;
  editionOnly?: 'remastered';
}

export interface CraftingMaterialSource {
  id: string;
  material: string;
  usedFor: string;
  sources: string;
  remasteredNote?: string;
  editionOnly?: 'remastered';
}

export interface HardModeScrollMapEntry {
  id: string;
  dungeon: string;
  scrollName: string;
  craftedGear: string;
  effectAndCost: string;
}

export interface CaravanEventChain {
  id: string;
  title: string;
  trophyLinked?: string;
  scheduleAndTrigger: string;
  stepsSummary: string;
  missableNote: string;
}

export interface TrophyEntry {
  id: string;
  name: string;
  grade: 'Gold' | 'Silver' | 'Bronze';
  officialDesc: string;
  exactRequirement: string;
  editionOnly?: 'remastered';
}
