import type { YearId } from '../types/guide';
import { resolveSpoilerString } from '../lib/spoilerText';
import { HARD_MODE_DUNGEONS, WALKTHROUGH_STOPS } from './walkthroughData';
import { MOOGLE_STAMPS } from './moogleStampsData';

export type TrackableCategory =
  | 'walkthrough'
  | 'hard-dungeon'
  | 'moogle-stamp'
  | 'artifact'
  | 'trophy';

export interface TrackableItem {
  id: string;
  label: string;
  spoilerLabel?: string;
  category: TrackableCategory;
  yearId?: YearId;
  missable?: boolean;
  editionOnly?: 'remastered';
}

// Lightweight inline registries — ZERO static imports from lazy chunks!
const INLINE_ARTIFACT_TRACKABLES: TrackableItem[] = [
  { id: 'art-01', label: 'Fire Ring (MAG +1)', category: 'artifact' },
  { id: 'art-02', label: 'Blizzard Ring (MAG +1)', category: 'artifact' },
  { id: 'art-03', label: 'Thunder Ring (MAG +1)', category: 'artifact' },
  { id: 'art-04', label: 'Cure Ring (MAG +1)', category: 'artifact' },
  { id: 'art-05', label: 'Life Ring (MAG +1)', category: 'artifact' },
  { id: 'art-06', label: 'Gravity Ring (MAG +1)', category: 'artifact', editionOnly: 'remastered' },
  { id: 'art-07', label: 'Holy Ring (MAG +1)', category: 'artifact', editionOnly: 'remastered' },
  { id: 'art-08', label: 'Meteor Ring (MAG +1)', category: 'artifact', editionOnly: 'remastered' },
  { id: 'art-09', label: 'Moogle Pocket (+1 Slot)', category: 'artifact' },
  { id: 'art-10', label: 'Chocobo Pocket (+1 Slot)', category: 'artifact' },
  { id: 'art-11', label: 'Gobbie Pocket (+1 Slot)', category: 'artifact' },
  { id: 'art-12', label: 'Ultimate Pocket (+1 Slot)', category: 'artifact' },
  { id: 'art-13', label: 'Earth Pendant (+1 Heart)', category: 'artifact' },
  { id: 'art-14', label: 'Moon Pendant (+1 Heart)', category: 'artifact' },
  { id: 'art-15', label: 'Star Pendant (+1 Heart)', category: 'artifact' },
  { id: 'art-16', label: 'Sun Pendant (+1 Heart)', category: 'artifact' },
  { id: 'art-17', label: 'Futsu no Mitama (STR +7)', category: 'artifact', editionOnly: 'remastered' },
  { id: 'art-18', label: 'Royal Crown (DEF +3)', category: 'artifact', editionOnly: 'remastered' },
  { id: 'art-19', label: 'Stardust Rod (MAG +4)', category: 'artifact', editionOnly: 'remastered' },
];

const INLINE_TROPHY_TRACKABLES: TrackableItem[] = [
  { id: 'tr-01', label: 'Novice Caravan (Bronze)', category: 'trophy', editionOnly: 'remastered' },
  {
    id: 'tr-02',
    label: 'Caravan of Great Might (Silver)',
    category: 'trophy',
    yearId: 'postgame',
    editionOnly: 'remastered',
  },
  {
    id: 'tr-03',
    label: 'New Journeys (Bronze)',
    category: 'trophy',
    yearId: 'postgame',
    editionOnly: 'remastered',
  },
  { id: 'tr-04', label: 'Caravan of Legend (Gold)', category: 'trophy', yearId: 'year5', editionOnly: 'remastered' },
  { id: 'tr-05', label: 'A Princess’s Gratitude (Silver)', category: 'trophy', editionOnly: 'remastered' },
  { id: 'tr-06', label: 'Desert’s Poem (Bronze)', category: 'trophy', editionOnly: 'remastered' },
  { id: 'tr-07', label: 'His Memories (Bronze)', category: 'trophy', editionOnly: 'remastered' },
  { id: 'tr-08', label: 'Artifact Collector (Gold)', category: 'trophy', editionOnly: 'remastered' },
  { id: 'tr-09', label: 'A New Power (Bronze)', category: 'trophy', editionOnly: 'remastered' },
];

function buildCanonicalTrackables(): TrackableItem[] {
  const seen = new Set<string>();
  const items: TrackableItem[] = [];

  const pushUnique = (item: TrackableItem) => {
    if (seen.has(item.id)) return;
    seen.add(item.id);
    items.push(item);
  };

  // 1. 15 Walkthrough Stops + 3 dedicated scroll/cutoff pickups (pk-*)
  for (const stop of WALKTHROUGH_STOPS) {
    pushUnique({
      id: stop.id,
      label: `${stop.yearLabel}: ${resolveSpoilerString(stop.title, false)}`,
      spoilerLabel: stop.spoilerTitle ? `${stop.yearLabel}: ${stop.spoilerTitle}` : undefined,
      category: 'walkthrough',
      yearId: stop.yearId,
      editionOnly: stop.editionOnly,
    });

    for (const pickup of stop.pickups) {
      // Canonical ms-* and hd-* pickups are registered in their own primary categories below.
      if (pickup.id.startsWith('ms-') || pickup.id.startsWith('hd-')) continue;
      const fullLabel = resolveSpoilerString(pickup.name, false);
      const safeLabel = resolveSpoilerString(pickup.name, true);
      pushUnique({
        id: pickup.id,
        label: fullLabel,
        spoilerLabel: safeLabel !== fullLabel ? safeLabel : undefined,
        category: 'walkthrough',
        yearId: stop.yearId,
        missable: pickup.missable,
        editionOnly: pickup.editionOnly ?? stop.editionOnly,
      });
    }
  }

  // 2. 13 Remastered Hard Mode Dungeons (hd-01..hd-13)
  for (const hd of HARD_MODE_DUNGEONS) {
    pushUnique({
      id: hd.id,
      label: `${hd.name} (Hard Mode · ${hd.boss})`,
      category: 'hard-dungeon',
      yearId: 'postgame',
      editionOnly: 'remastered',
    });
  }

  // 3. 23 Moogle Stamps (ms-01..ms-23)
  for (const stamp of MOOGLE_STAMPS) {
    const fullLoc = resolveSpoilerString(stamp.locationName, false);
    const safeLoc = resolveSpoilerString(stamp.locationName, true);
    pushUnique({
      id: stamp.id,
      label: `Moogle Stamp #${stamp.number} — ${fullLoc}`,
      spoilerLabel: safeLoc !== fullLoc ? `Moogle Stamp #${stamp.number} — ${safeLoc}` : undefined,
      category: 'moogle-stamp',
    });
  }

  // 4. 19 Key Checkable Artifacts (art-01..art-19)
  for (const art of INLINE_ARTIFACT_TRACKABLES) {
    pushUnique(art);
  }

  // 5. 9 PS4 Remastered Trophies (tr-01..tr-09)
  for (const tr of INLINE_TROPHY_TRACKABLES) {
    pushUnique(tr);
  }

  return items;
}

export const TRACKABLE_ITEMS: TrackableItem[] = buildCanonicalTrackables();

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: string[] = TRACKABLE_ITEMS.map((item) => item.id);
