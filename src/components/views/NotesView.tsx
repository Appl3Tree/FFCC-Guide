import { useEffect, useRef, useState } from 'react';
import { isFirebaseConfigured } from '../../lib/firebase';
import {
  MAX_IMPORT_BYTES,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeCompanionText,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2 } from '../../types/guide';

const ROSTER_STORAGE_KEY = 'ff-guides:caravan-roster:ffcc';
const FORBIDDEN_ROSTER_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function rosterKeyForUid(uid: string | null): string {
  return uid ? `${ROSTER_STORAGE_KEY}:uid:${uid}` : `${ROSTER_STORAGE_KEY}:guest`;
}

interface CaravanRoster {
  currentYear: string;
  mainTribe: string;
  alchemistRank: string;
  artifactsCount: string;
  targetDungeon: string;
}

const DEFAULT_ROSTER: CaravanRoster = {
  currentYear: '',
  mainTribe: '',
  alchemistRank: '',
  artifactsCount: '',
  targetDungeon: '',
};

function sanitizeRoster(input: Partial<CaravanRoster>): CaravanRoster {
  return {
    currentYear: typeof input.currentYear === 'string' ? sanitizeCompanionText(input.currentYear, 64, 64) : '',
    mainTribe: typeof input.mainTribe === 'string' ? sanitizeCompanionText(input.mainTribe, 64, 64) : '',
    alchemistRank: typeof input.alchemistRank === 'string' ? sanitizeCompanionText(input.alchemistRank, 64, 64) : '',
    artifactsCount: typeof input.artifactsCount === 'string' ? sanitizeCompanionText(input.artifactsCount, 64, 64) : '',
    targetDungeon: typeof input.targetDungeon === 'string' ? sanitizeCompanionText(input.targetDungeon, 96, 96) : '',
  };
}

function loadRoster(uid: string | null): CaravanRoster {
  try {
    const raw = window.localStorage.getItem(rosterKeyForUid(uid));
    if (!raw) return { ...DEFAULT_ROSTER };
    const parsed: unknown = JSON.parse(raw, (key, value) =>
      FORBIDDEN_ROSTER_KEYS.has(key) ? undefined : value,
    );
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return { ...DEFAULT_ROSTER };
    }
    return sanitizeRoster(parsed as Partial<CaravanRoster>);
  } catch {
    return { ...DEFAULT_ROSTER };
  }
}

interface NotesViewProps {
  state: GuideStateV2;
  ownerUid: string | null;
  allowedIds: Set<string>;
  onUpdateNotes: (notes: string, expectedUid?: string | null) => void;
  onReplaceState: (next: GuideStateV2, expectedUid?: string | null) => void;
  onResetProgress: () => void;
  onOpenAuthModal: () => void;
}

export function NotesView({
  state,
  ownerUid,
  allowedIds,
  onUpdateNotes,
  onReplaceState,
  onResetProgress,
  onOpenAuthModal,
}: NotesViewProps) {
  const [roster, setRoster] = useState<CaravanRoster>(() => loadRoster(ownerUid));
  const [notesDraft, setNotesDraft] = useState(state.notes);

  useEffect(() => {
    setRoster(loadRoster(ownerUid));
  }, [ownerUid]);

  const updateRoster = (patch: Partial<CaravanRoster>) => {
    setRoster((prev) => {
      const next = sanitizeRoster({ ...prev, ...patch });
      try {
        window.localStorage.setItem(rosterKeyForUid(ownerUid), JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notesDraftRef = useRef(notesDraft);
  notesDraftRef.current = notesDraft;
  const committedNotesRef = useRef(state.notes);
  committedNotesRef.current = state.notes;
  const onUpdateNotesRef = useRef(onUpdateNotes);
  onUpdateNotesRef.current = onUpdateNotes;
  const ownerUidRef = useRef(ownerUid);
  ownerUidRef.current = ownerUid;
  const lastOwnerUidRef = useRef(ownerUid);

  useEffect(() => {
    setNotesDraft(state.notes);
  }, [state.notes]);

  useEffect(() => {
    if (lastOwnerUidRef.current !== ownerUid) {
      lastOwnerUidRef.current = ownerUid;
      setNotesDraft(state.notes);
      return;
    }
    const timer = window.setTimeout(() => {
      if (notesDraft !== state.notes) {
        onUpdateNotes(notesDraft, ownerUid);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [notesDraft, state.notes, ownerUid, onUpdateNotes]);

  useEffect(() => {
    const capturedOwner = ownerUid;
    return () => {
      if (
        ownerUidRef.current === capturedOwner &&
        notesDraftRef.current !== committedNotesRef.current
      ) {
        onUpdateNotesRef.current(notesDraftRef.current, capturedOwner);
      }
    };
  }, [ownerUid]);

  const handleExport = () => {
    setErrorMessage(null);
    const json = serializeBackupJson({ ...state, notes: notesDraft });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ffcc-caravan-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage('Backup file saved.');
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setStatusMessage(null);
    setErrorMessage(null);
    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMessage('The backup file is too large. Choose a file no larger than 512 KB.');
      return;
    }
    try {
      const importOwnerUid = ownerUid;
      const raw = await file.text();
      if (ownerUidRef.current !== importOwnerUid) return;
      const result = parseBackupJson(raw, allowedIds);
      if (!result.ok) {
        setErrorMessage('Invalid backup file. Choose a backup saved from this guide.');
        return;
      }
      onReplaceState(result.state, importOwnerUid);
      setNotesDraft(result.state.notes);
      setStatusMessage(
        `Backup loaded. Checked items: ${Object.keys(result.state.checked).length}.`,
      );
    } catch {
      setErrorMessage('Could not read the selected backup file.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="ffcc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-myrrh)]">
          Tipa Year, Alchemist Rank &amp; Artifact Tracker
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Caravan Diary
        </h1>
      </div>

      <section className="ffcc-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Caravan Tracker (Saved on This Device)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Current Year</span>
            <input
              type="text"
              maxLength={64}
              value={roster.currentYear}
              onChange={(e) => updateRoster({ currentYear: e.target.value })}
              placeholder="e.g. Year 5"
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Main Tribe</span>
            <input
              type="text"
              maxLength={64}
              value={roster.mainTribe}
              onChange={(e) => updateRoster({ mainTribe: e.target.value })}
              placeholder="Clavat / Yuke / Lilty / Selkie"
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Alchemist Rank (0–12)</span>
            <input
              type="text"
              maxLength={64}
              value={roster.alchemistRank}
              onChange={(e) => updateRoster({ alchemistRank: e.target.value })}
              placeholder="e.g. Rank 1"
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Artifacts Held</span>
            <input
              type="text"
              maxLength={64}
              value={roster.artifactsCount}
              onChange={(e) => updateRoster({ artifactsCount: e.target.value })}
              placeholder="e.g. 54 / 79"
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">What to Find Next</span>
            <input
              type="text"
              maxLength={96}
              value={roster.targetDungeon}
              onChange={(e) => updateRoster({ targetDungeon: e.target.value })}
              placeholder="e.g. River Belle Path stamp"
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
            />
          </label>
        </div>
      </section>

      <section className="ffcc-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Caravan Notes
          </h2>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {notesDraft.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          {isFirebaseConfigured ? 'Notes sync when you sign in.' : 'Notes stay on this device.'}
        </p>
        <textarea
          value={notesDraft}
          onChange={(e) => setNotesDraft(e.target.value.slice(0, MAX_NOTES_LENGTH))}
          onBlur={() => {
            if (notesDraft !== state.notes) onUpdateNotes(notesDraft, ownerUid);
          }}
          rows={6}
          placeholder="Write down what you’ve found and where you want to go next…"
          aria-label="Caravan Notes"
          className="ffcc-input mt-3 w-full rounded-xl p-3 text-sm"
        />
      </section>

      <section className="ffcc-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Backup Files &amp; Account
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          A backup file saves your checklist, notes, and guide settings, not your Caravan Tracker.
          Loading a backup replaces your current checklist, notes, and guide settings.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Save Backup File
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Load Backup File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void handleImportFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Account &amp; Sync
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="ffcc-btn-danger-soft rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setNotesDraft('');
                  setRoster({ ...DEFAULT_ROSTER });
                  try {
                    window.localStorage.removeItem(rosterKeyForUid(ownerUid));
                  } catch {
                    // ignore
                  }
                  setConfirmReset(false);
                  setStatusMessage('Guide progress, notes, and Caravan Tracker cleared.');
                }}
                className="ffcc-btn-danger-solid rounded-xl px-4 py-2 text-xs font-bold"
              >
                Confirm Permanent Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {statusMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-myrrh)]" role="status">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-danger)]" role="alert">
            {errorMessage}
          </p>
        )}
      </section>
    </div>
  );
}
