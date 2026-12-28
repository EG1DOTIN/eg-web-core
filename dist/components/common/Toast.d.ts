import { default as React } from 'react';
export type ToastVariant = 'info' | 'success' | 'warning' | 'error';
export type ToastPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
export interface ToastOptions {
    /** Primary message displayed inside the toast. */
    message: string;
    /** Optional bold heading above the message. */
    title?: string;
    /** Visual semantic variant (default: 'info'). */
    variant?: ToastVariant;
    /** Auto-dismiss delay in milliseconds; pass `0` to persist until dismissed (default: 4000). */
    duration?: number;
}
export interface ToastContextValue {
    /** Enqueues a toast notification and returns its generated ID. */
    showToast: (options: ToastOptions | string) => string;
    /** Dismisses a specific toast by ID. */
    dismissToast: (id: string) => void;
    /** Clears all currently visible toasts. */
    clearToasts: () => void;
}
export interface ToastProviderProps {
    children: React.ReactNode;
    /** Viewport corner where toasts stack (default: 'bottom-right'). */
    position?: ToastPosition;
    /** Maximum number of simultaneous toasts (default: 5). */
    maxToasts?: number;
}
/**
 * Accessible toast notification provider (`aria-live="polite"`) supporting auto-dismiss,
 * hover pause, semantic variants, and stacked notifications.
 *
 * @param props ToastProvider configuration
 * @returns Context provider wrapping application children and toast viewport
 *
 * @example
 * ```tsx
 * <ToastProvider position="bottom-right">
 *   <App />
 * </ToastProvider>
 * ```
 */
export declare const ToastProvider: React.FC<ToastProviderProps>;
/**
 * Hook to trigger and dismiss accessible toast notifications from any child of `<ToastProvider />`.
 *
 * @returns Toast control helpers (`showToast`, `dismissToast`, `clearToasts`)
 *
 * @example
 * ```tsx
 * const { showToast } = useToast();
 * showToast({ message: 'Saved successfully!', variant: 'success' });
 * ```
 */
export declare function useToast(): ToastContextValue;
