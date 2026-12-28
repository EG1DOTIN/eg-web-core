import { default as React } from 'react';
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
export declare const CommandPalette: React.FC<CommandPaletteProps>;
