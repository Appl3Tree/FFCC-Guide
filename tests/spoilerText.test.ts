import { describe, expect, it } from 'vitest';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('spoilerText', () => {
  it('redacts [[SPOILER:alias|secret]] when spoilerSafe is true and reveals when false', () => {
    const input = 'Defeat [[SPOILER:True Final Boss|Raem]] at [[SPOILER:the endgame dungeon|Mount Vellenge]].';
    expect(resolveSpoilerString(input, true)).toBe('Defeat True Final Boss at the endgame dungeon.');
    expect(resolveSpoilerString(input, false)).toBe('Defeat Raem at Mount Vellenge.');

    const segments = parseSpoilerSegments(input);
    expect(segments.filter((s) => s.spoiler).length).toBe(2);
  });
});
