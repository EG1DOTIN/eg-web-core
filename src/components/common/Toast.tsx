import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import './Toast.css';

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

interface ToastItem extends ToastOptions {
  id: string;
  variant: ToastVariant;
  duration: number;
}

export interface ToastContextValue {
  /** Enqueues a toast notification and returns its generated ID. */
  showToast: (options: ToastOptions | string) => string;
  /** Dismisses a specific toast by ID. */
  dismissToast: (id: string) => void;
  /** Clears all currently visible toasts. */
  clearToasts: () => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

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
export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = 'bottom-right',
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const counterRef = useRef(0);

  const dismissToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scheduleDismiss = useCallback(
    (id: string, duration: number) => {
      if (duration <= 0) return;
      const existing = timersRef.current.get(id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => dismissToast(id), duration);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const pauseDismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    (options: ToastOptions | string): string => {
      const normalized: ToastOptions = typeof options === 'string' ? { message: options } : options;
      const id = `eg_toast_${++counterRef.current}`;
      const duration = normalized.duration ?? 4000;
      const item: ToastItem = {
        id,
        message: normalized.message,
        title: normalized.title,
        variant: normalized.variant || 'info',
        duration,
      };
      setToasts((prev) => [...prev.slice(-(maxToasts - 1)), item]);
      scheduleDismiss(id, duration);
      return id;
    },
    [maxToasts, scheduleDismiss]
  );

  const clearToasts = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ showToast, dismissToast, clearToasts }),
    [showToast, dismissToast, clearToasts]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={`eg-toast-container eg-toast-container--${position}`}
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.variant === 'error' ? 'alert' : 'status'}
            className={`eg-toast eg-toast--${toast.variant}`}
            onMouseEnter={() => pauseDismiss(toast.id)}
            onMouseLeave={() => scheduleDismiss(toast.id, toast.duration)}
          >
            <div className="eg-toast__body">
              {toast.title && <div className="eg-toast__title">{toast.title}</div>}
              <div>{toast.message}</div>
            </div>
            <button
              type="button"
              className="eg-toast__close"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(toast.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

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
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
