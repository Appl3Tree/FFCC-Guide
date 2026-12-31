import { describe, expect, it } from 'vitest';
import { createDefaultState } from '../src/lib/storage';
import { buildSyncConflict, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('syncEngine', () => {
  it('detects conflicts when local and cloud progress diverge and resolves with union merge', () => {
    const local = {
      ...createDefaultState(),
      checked: { 'wt-01-river-belle': true, 'ms-01': true },
      notes: 'Local tip: Alchemist Rank 5',
      updatedAt: 2000,
    };
    const cloud = {
      ...createDefaultState(),
      checked: { 'wt-01-river-belle': true, 'ms-02': true },
      notes: 'Cloud tip: Rainy Ruins done',
      updatedAt: 1500,
    };

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['ms-01']);
    expect(conflict.onlyCloudIds).toEqual(['ms-02']);

    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({
      'wt-01-river-belle': true,
      'ms-01': true,
      'ms-02': true,
    });
    expect(merged.notes).toContain('Local tip: Alchemist Rank 5');
    expect(merged.notes).toContain('Cloud tip: Rainy Ruins done');
    expect(statesDiffer(local, local)).toBe(false);
    expect(statesDiffer(local, cloud)).toBe(true);
  });
});
