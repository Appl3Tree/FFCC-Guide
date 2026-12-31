import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateCaravanGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE: TrackableItem[] = [
  { id: 'wt-01-river-belle', label: 'River Belle Path', category: 'walkthrough', yearId: 'year1' },
  { id: 'ms-01', label: 'Tipa Stamp', category: 'moogle-stamp', yearId: 'year1' },
  { id: 'pk-alch-r11-force-ring', label: 'Ring of Invincibility', category: 'walkthrough', yearId: 'year5', missable: true },
  { id: 'hd-01', label: 'Rainy Ruins', category: 'hard-dungeon', yearId: 'postgame', editionOnly: 'remastered' },
];

describe('progressAndGate', () => {
  it('filters editionOnly items cleanly between remastered and gcn-2003', () => {
    const rem = computeProgressSnapshot(SAMPLE, { 'wt-01-river-belle': true, 'hd-01': true }, 'remastered');
    expect(rem.total).toBe(4);
    expect(rem.completed).toBe(2);
    expect(rem.percent).toBe(50);

    const gcn = computeProgressSnapshot(SAMPLE, { 'wt-01-river-belle': true, 'hd-01': true }, 'gcn-2003');
    expect(gcn.total).toBe(3);
    expect(gcn.completed).toBe(1);
    expect(gcn.percent).toBe(33);
    expect(gcn.missablesTotal).toBe(1);
    expect(gcn.missablesRemaining).toBe(1);
  });

  it('computes caravan gates accurately', () => {
    const gates = evaluateCaravanGates(
      { 'wt-01-river-belle': true },
      [
        { id: 'g1', label: 'Year 1 Started', requiredIds: ['wt-01-river-belle'] },
        { id: 'g2', label: 'Alchemist Secured', requiredIds: ['wt-01-river-belle', 'pk-alch-r11-force-ring'] },
      ],
    );
    expect(gates[0].satisfied).toBe(true);
    expect(gates[1].satisfied).toBe(false);
  });
});
