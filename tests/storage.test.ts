import { describe, expect, it } from 'vitest';
import {
  MAX_NOTES_LENGTH,
  createDefaultState,
  parseBackupJson,
  sanitizeGuideState,
  serializeBackupJson,
} from '../src/lib/storage';

const ALLOWED = new Set(['wt-01-river-belle', 'ms-01', 'art-08']);

describe('storage sanitization and JSON backup', () => {
  it('strips unknown IDs and prototype-pollution keys safely', () => {
    const raw = JSON.parse(
      '{"version":2,"checked":{"wt-01-river-belle":true,"__proto__":true,"evil":true},"preferences":{"theme":"light","editionMode":"gcn-2003","guideMode":"story","spoilerSafe":false},"notes":"Test\\u0000note","updatedAt":1700000000000}',
    );
    const cleaned = sanitizeGuideState(raw, ALLOWED);
    expect(cleaned).not.toBeNull();
    expect(cleaned!.checked).toEqual({ 'wt-01-river-belle': true });
    expect(Object.prototype.hasOwnProperty.call(cleaned!.checked, '__proto__')).toBe(false);
    expect(cleaned!.preferences.editionMode).toBe('gcn-2003');
    expect(cleaned!.preferences.theme).toBe('light');
    expect(cleaned!.notes).toBe('Testnote');
  });

  it('round-trips valid export/import and rejects oversized or malformed payloads', () => {
    const state = {
      ...createDefaultState(),
      checked: { 'ms-01': true },
      notes: 'Alchemist Year 11 Force Ring secured.',
    };
    const json = serializeBackupJson(state);
    const imported = parseBackupJson(json, ALLOWED);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.state.checked['ms-01']).toBe(true);
      expect(imported.state.notes).toBe('Alchemist Year 11 Force Ring secured.');
    }

    expect(parseBackupJson('{bad json', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('x'.repeat(600_000), ALLOWED).ok).toBe(false);
  });

  it('truncates excessively long notes cleanly', () => {
    const cleaned = sanitizeGuideState({ notes: 'a'.repeat(MAX_NOTES_LENGTH + 500) }, ALLOWED);
    expect(cleaned!.notes.length).toBe(MAX_NOTES_LENGTH);
  });
});
