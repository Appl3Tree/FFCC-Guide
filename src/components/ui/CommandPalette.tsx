import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CORE_SEARCH_DOCS,
  loadExtendedSearchDocs,
  mergeSearchDocs,
  searchDocs,
  type SearchDoc,
} from '../../data/searchIndex';
import type { EditionMode, NavTabId } from '../../types/guide';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  editionMode,
  spoilerSafe,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extendedDocs, setExtendedDocs] = useState<SearchDoc[]>([]);
  const [loadingExt, setLoadingExt] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    setActiveIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(focusTimer);
      window.setTimeout(() => {
        if (previousFocusRef.current?.isConnected) {
          previousFocusRef.current.focus();
        } else {
          document.getElementById('main-content')?.focus();
        }
      }, 0);
    };
  }, [open]);

  useEffect(() => {
    if (!open || extendedDocs.length > 0) return;
    let cancelled = false;
    setLoadingExt(true);
    void loadExtendedSearchDocs()
      .then((docs) => {
        if (!cancelled) setExtendedDocs(docs);
      })
      .catch(() => {
        // Offline or rotated chunk hash: core search remains functional
      })
      .finally(() => {
        if (!cancelled) setLoadingExt(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, extendedDocs.length]);

  const allDocs = useMemo(
    () =>
      extendedDocs.length > 0
        ? mergeSearchDocs(CORE_SEARCH_DOCS, extendedDocs)
        : CORE_SEARCH_DOCS,
    [extendedDocs],
  );

  const results = useMemo(() => {
    if (!query.trim()) {
      return allDocs
        .filter((d) => editionMode !== 'gcn-2003' || d.editionOnly !== 'remastered')
        .slice(0, 12);
    }
    return searchDocs(allDocs, query, { spoilerSafe, editionMode, limit: 20 });
  }, [allDocs, query, spoilerSafe, editionMode]);

  useEffect(() => {
    if (!open || !results[activeIndex]) return;
    document.getElementById(`cmd-opt-${results[activeIndex].id}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex, results]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (results.length > 0 ? (idx + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) =>
          results.length > 0 ? (idx - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const chosen = results[activeIndex];
        const target = chosen.stopId !== undefined ? chosen.stopId || undefined : chosen.id;
        onNavigate(chosen.tab, target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onNavigate, onClose]);

  if (!open) return null;
  const activeDescendantId = results[activeIndex] ? `cmd-opt-${results[activeIndex].id}` : undefined;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center p-4 pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Global guide search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className="ffcc-card w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-myrrh)]">
            ⌘K
          </span>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="cmd-palette-listbox"
            aria-activedescendant={activeDescendantId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search Unknown Element, Alchemist, Force Ring, Rainy Ruins, Holy, Moogle Stamp…"
            aria-label="Search Crystal Chronicles guide"
            className="w-full rounded-lg bg-transparent px-1 py-0.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-lg px-2 py-1 font-mono text-xs"
            aria-label="Close search (Esc)"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p
              role="status"
              aria-live="polite"
              className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]"
            >
              No matches for &ldquo;{query}&rdquo;. Try &ldquo;Lynari&rdquo;, &ldquo;Alchemist&rdquo;,
              &ldquo;Meteor Ring&rdquo;, &ldquo;Holy&rdquo;, or &ldquo;Missing Princess&rdquo;.
            </p>
          )}
          <ul
            id="cmd-palette-listbox"
            role="listbox"
            aria-label="Search results"
            className={results.length === 0 ? 'hidden' : 'space-y-1'}
          >
            {results.map((doc, idx) => {
              const displayTitle = spoilerSafe ? doc.safeTitle : doc.fullTitle;
              const displaySubtitle = spoilerSafe ? doc.safeSubtitle : doc.fullSubtitle;
              const isSelected = idx === activeIndex;
              const target = doc.stopId !== undefined ? doc.stopId || undefined : doc.id;
              return (
                <li
                  key={doc.id}
                  id={`cmd-opt-${doc.id}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onNavigate(doc.tab, target);
                    onClose();
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'ffcc-callout-myrrh text-[var(--ink-primary)]'
                      : 'hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                      {displayTitle}
                    </p>
                    <p className="truncate text-xs text-[var(--ink-secondary)]">
                      {displaySubtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--accent-chalice)]">
                    {doc.tab}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
          <span>
            {loadingExt
              ? 'Loading Artifacts, Spell Fusions, Trades & Bosses…'
              : `${allDocs.length} indexed entries`}
          </span>
          <span className="font-mono">↑↓ navigate · Enter open</span>
        </div>
      </div>
    </div>
  );
}
