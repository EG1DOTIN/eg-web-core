import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from './Modal';
import './CommandPalette.css';

export interface CommandPaletteItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandPaletteProps {
  items: CommandPaletteItem[];
  /** Controlled open state. */
  isOpen?: boolean;
  /** Callback when palette requests open/close state change. */
  onOpenChange?: (open: boolean) => void;
  /** Enable global `Ctrl+K` / `Cmd+K` shortcut listener (default: true). */
  enableShortcut?: boolean;
  /** Search input placeholder (default: 'Search commands, pages, or docs...'). */
  placeholder?: string;
  /** Empty state message when no items match. */
  emptyMessage?: string;
}

/**
 * Keyboard-driven command palette (`Ctrl+K` / `Cmd+K`) built on top of `<Modal />`.
 * Supports fuzzy substring search across label, description, group, and keywords,
 * plus ArrowUp/ArrowDown/Enter navigation.
 *
 * @param props CommandPalette configuration
 * @returns Command palette dialog when open
 *
 * @example
 * ```tsx
 * <CommandPalette
 *   items={[
 *     { id: 'home', label: 'Go to Home', group: 'Navigation', onSelect: () => navigate('/') },
 *     { id: 'theme', label: 'Toggle Theme', group: 'Actions', onSelect: toggleTheme },
 *   ]}
 * />
 * ```
 */
export const CommandPalette: React.FC<CommandPaletteProps> = ({
  items,
  isOpen: controlledOpen,
  onOpenChange,
  enableShortcut = true,
  placeholder = 'Search commands, pages, or docs...',
  emptyMessage = 'No matching commands found.',
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
    if (!next) {
      setQuery('');
      setActiveIndex(0);
    }
  };

  useEffect(() => {
    if (!enableShortcut) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableShortcut, open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = [
        item.label,
        item.description || '',
        item.group || '',
        ...(item.keywords || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  const handleSelect = (item: CommandPaletteItem) => {
    setOpen(false);
    item.onSelect();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[activeIndex];
      if (target) handleSelect(target);
    }
  };

  return (
    <Modal isOpen={open} onClose={() => setOpen(false)} ariaLabel="Command palette" maxWidth="580px">
      <input
        type="text"
        className="eg-cmd-input"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Search commands"
      />
      <div className="eg-cmd-list" role="listbox" aria-label="Command results">
        {filtered.length === 0 ? (
          <div className="eg-cmd-empty">{emptyMessage}</div>
        ) : (
          filtered.map((item, idx) => {
            const prevGroup = idx > 0 ? filtered[idx - 1].group : undefined;
            const showGroup = item.group && item.group !== prevGroup;
            return (
              <React.Fragment key={item.id}>
                {showGroup && <div className="eg-cmd-group">{item.group}</div>}
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  className={`eg-cmd-item ${idx === activeIndex ? 'eg-cmd-item--active' : ''}`.trim()}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                >
                  <span>
                    <span>{item.label}</span>
                    {item.description && <span className="eg-cmd-item__desc">{item.description}</span>}
                  </span>
                </button>
              </React.Fragment>
            );
          })
        )}
      </div>
    </Modal>
  );
};
