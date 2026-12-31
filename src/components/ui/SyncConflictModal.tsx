import { useEffect, useRef } from 'react';
import { EDITION_META } from '../../data/guideMeta';
import { TRACKABLE_MAP } from '../../data/trackables';
import type { SyncConflict } from '../../types/guide';

interface SyncConflictModalProps {
  conflict: SyncConflict | null;
  spoilerSafe: boolean;
  onResolve: (choice: 'local' | 'cloud' | 'merge') => void;
}

export function SyncConflictModal({
  conflict,
  spoilerSafe,
  onResolve,
}: SyncConflictModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const mergeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!conflict) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => mergeBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => {
        if (previousFocusRef.current?.isConnected) {
          previousFocusRef.current.focus();
        } else {
          document.getElementById('main-content')?.focus();
        }
      }, 0);
    };
  }, [conflict]);

  if (!conflict) return null;

  const getTrackableLabel = (id: string): string => {
    const item = TRACKABLE_MAP[id];
    if (!item) return id;
    return spoilerSafe && item.spoilerLabel ? item.spoilerLabel : item.label;
  };

  const localCount = Object.values(conflict.localState.checked).filter(Boolean).length;
  const cloudCount = Object.values(conflict.cloudState.checked).filter(Boolean).length;
  const notesDiffer = conflict.localState.notes.trim() !== conflict.cloudState.notes.trim();
  const editionDiffers =
    conflict.localState.preferences.editionMode !== conflict.cloudState.preferences.editionMode;
  const guideModeDiffers =
    conflict.localState.preferences.guideMode !== conflict.cloudState.preferences.guideMode;
  const spoilerDiffers =
    conflict.localState.preferences.spoilerSafe !== conflict.cloudState.preferences.spoilerSafe;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="conflict-modal-title"
      aria-describedby="conflict-modal-desc"
    >
      <div
        ref={dialogRef}
        className="ffcc-card max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-chalice)]">
          Different Progress Found
        </p>
        <h2 id="conflict-modal-title" className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Which Progress Do You Want to Keep?
        </h2>
        <p id="conflict-modal-desc" className="mt-1 text-sm text-[var(--ink-secondary)]">
          Your progress on this device differs from the progress saved to your account.
          Combining them keeps every checked item and the notes from both saves.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">This Device</h3>
            <p className="mt-1 font-mono text-xs text-[var(--accent-myrrh)]">{localCount} items checked</p>
            <p className="text-[11px] text-[var(--ink-muted)]">
              Updated:{' '}
              {conflict.localState.updatedAt > 0
                ? new Date(conflict.localState.updatedAt).toLocaleString()
                : 'Unknown'}
            </p>
            {conflict.onlyLocalIds.length > 0 && (
              <ul className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                {conflict.onlyLocalIds.slice(0, 5).map((id) => (
                  <li key={id} className="truncate">
                    + {getTrackableLabel(id)}
                  </li>
                ))}
                {conflict.onlyLocalIds.length > 5 && (
                  <li className="text-[var(--ink-muted)]">+{conflict.onlyLocalIds.length - 5} more…</li>
                )}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">Account Save</h3>
            <p className="mt-1 font-mono text-xs text-[var(--accent-magicite)]">{cloudCount} items checked</p>
            <p className="text-[11px] text-[var(--ink-muted)]">
              Updated:{' '}
              {conflict.cloudState.updatedAt > 0
                ? new Date(conflict.cloudState.updatedAt).toLocaleString()
                : 'Unknown'}
            </p>
            {conflict.onlyCloudIds.length > 0 && (
              <ul className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                {conflict.onlyCloudIds.slice(0, 5).map((id) => (
                  <li key={id} className="truncate">
                    + {getTrackableLabel(id)}
                  </li>
                ))}
                {conflict.onlyCloudIds.length > 5 && (
                  <li className="text-[var(--ink-muted)]">+{conflict.onlyCloudIds.length - 5} more…</li>
                )}
              </ul>
            )}
          </div>
        </div>

        {(notesDiffer || editionDiffers || guideModeDiffers || spoilerDiffers) && (
          <div className="ffcc-callout-chalice mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-secondary)]">
            <strong className="text-[var(--ink-primary)]">Other differences: </strong>
            {[
              notesDiffer ? 'Caravan Diary notes differ' : null,
              editionDiffers
                ? `Edition (${EDITION_META[conflict.localState.preferences.editionMode].shortLabel} vs ${EDITION_META[conflict.cloudState.preferences.editionMode].shortLabel})`
                : null,
              guideModeDiffers ? 'Playstyle mode differs' : null,
              spoilerDiffers ? 'Spoiler settings differ' : null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </div>
        )}

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" onClick={() => onResolve('cloud')} className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold">
            Keep Account Save
          </button>
          <button type="button" onClick={() => onResolve('local')} className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold">
            Keep This Device’s Save
          </button>
          <button ref={mergeBtnRef} type="button" onClick={() => onResolve('merge')} className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold">
            Combine Both (Recommended)
          </button>
        </div>
      </div>
    </div>
  );
}
