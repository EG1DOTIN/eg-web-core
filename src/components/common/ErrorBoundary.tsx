import React from 'react';
import { DataCache } from '../../services/DataCache';
import './ErrorBoundary.css';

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
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { error: null };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ error: null });
  };

  private handleClearCacheReload = (): void => {
    try {
      DataCache.clearCache('ALL');
    } catch {
      // Non-blocking
    }
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  public render(): React.ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;

    const { fallback, title, description } = this.props;
    if (typeof fallback === 'function') {
      return fallback(error, this.handleReset);
    }
    if (fallback !== undefined) {
      return fallback;
    }

    return (
      <div role="alert" className="eg-error-boundary">
        <h2 className="eg-error-boundary__title">{title || 'Something went wrong'}</h2>
        <p className="eg-error-boundary__message">
          {description || 'An unexpected rendering error occurred. You can retry or clear cached data and reload.'}
        </p>
        <div className="eg-error-boundary__actions">
          <button
            type="button"
            className="eg-error-boundary__btn eg-error-boundary__btn--primary"
            onClick={this.handleReset}
          >
            Try Again
          </button>
          <button
            type="button"
            className="eg-error-boundary__btn"
            onClick={this.handleClearCacheReload}
          >
            Clear Cache &amp; Reload
          </button>
        </div>
      </div>
    );
  }
}
