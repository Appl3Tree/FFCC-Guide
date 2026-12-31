import type { EditionMode, YearId } from '../types/guide';
import type { TrackableCategory, TrackableItem } from '../data/trackables';

export interface ProgressSnapshot {
  completed: number;
  total: number;
  percent: number;
  missablesCompleted: number;
  missablesTotal: number;
  missablesRemaining: number;
  byCategory: Record<TrackableCategory, { completed: number; total: number; percent: number }>;
  byYear: Record<YearId, { completed: number; total: number; percent: number }>;
}

const CATEGORIES: TrackableCategory[] = [
  'walkthrough',
  'hard-dungeon',
  'moogle-stamp',
  'artifact',
  'trophy',
];

const YEARS: YearId[] = ['year1', 'year2', 'year3', 'year4', 'year5', 'postgame'];

export function itemAppliesToEdition(item: TrackableItem, edition: EditionMode): boolean {
  if (!item.editionOnly) return true;
  return edition === item.editionOnly;
}

export function computeProgressSnapshot(
  items: TrackableItem[],
  checked: Record<string, boolean>,
  edition: EditionMode,
): ProgressSnapshot {
  const active = items.filter((item) => itemAppliesToEdition(item, edition));
  const byCategory = {} as ProgressSnapshot['byCategory'];
  for (const c of CATEGORIES) byCategory[c] = { completed: 0, total: 0, percent: 0 };

  const byYear = {} as ProgressSnapshot['byYear'];
  for (const y of YEARS) byYear[y] = { completed: 0, total: 0, percent: 0 };

  let completed = 0;
  let missablesCompleted = 0;
  let missablesTotal = 0;

  for (const item of active) {
    const done = checked[item.id] === true;
    if (done) completed += 1;
    byCategory[item.category].total += 1;
    if (done) byCategory[item.category].completed += 1;

    if (item.yearId) {
      byYear[item.yearId].total += 1;
      if (done) byYear[item.yearId].completed += 1;
    }
    if (item.missable) {
      missablesTotal += 1;
      if (done) missablesCompleted += 1;
    }
  }

  for (const c of CATEGORIES) {
    const b = byCategory[c];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }
  for (const y of YEARS) {
    const b = byYear[y];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }

  return {
    completed,
    total: active.length,
    percent: active.length > 0 ? Math.round((completed / active.length) * 100) : 0,
    missablesCompleted,
    missablesTotal,
    missablesRemaining: Math.max(0, missablesTotal - missablesCompleted),
    byCategory,
    byYear,
  };
}

export interface CaravanGateStatus {
  id: string;
  label: string;
  satisfied: boolean;
}

export function evaluateCaravanGates(
  checked: Record<string, boolean>,
  gates: { id: string; label: string; requiredIds: string[] }[],
): CaravanGateStatus[] {
  return gates.map((g) => ({
    id: g.id,
    label: g.label,
    satisfied: g.requiredIds.every((id) => checked[id] === true),
  }));
}
