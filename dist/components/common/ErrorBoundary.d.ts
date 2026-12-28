import { default as React } from 'react';
export interface ErrorBoundaryProps {
    children: React.ReactNode;
    /** Custom fallback element or render function receiving the error and reset callback. */
    fallback?: React.ReactNode | ((error: Error, reset: () => void) => React.ReactNode);
    /** Optional heading displayed in the default fallback UI. */
    title?: string;
    /** Optional description displayed in the default fallback UI. */
    description?: string;
    /** Optional error reporting callback invoked inside `componentDidCatch`. */
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}
interface ErrorBoundaryState {
    error: Error | null;
}
/**
 * Generic React Error Boundary preventing unhandled render errors from blanking the screen.
 * Provides retry and cache-clear recovery actions styled with `--eg-*` design tokens.
 *
 * @example
 * ```tsx
 * <ErrorBoundary onError={(err) => console.error(err)}>
 *   <App />
 * </ErrorBoundary>
 * ```
 */
export declare class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState;
    static getDerivedStateFromError(error: Error): ErrorBoundaryState;
    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void;
    private handleReset;
    private handleClearCacheReload;
    render(): React.ReactNode;
}
export {};
