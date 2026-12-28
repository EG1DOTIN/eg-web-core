import React, { useState } from 'react';
import {
  Button,
  CardSkeleton,
  ErrorBoundary,
  Skeleton,
  TableSkeleton,
  useToast,
} from '../../index';

const CrashableWidget: React.FC<{ shouldThrow: boolean }> = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error('Simulated render failure from ErrorBoundary demo.');
  }
  return (
    <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--eg-text-secondary, #475569)' }}>
      Widget rendered cleanly. Click &ldquo;Trigger Error&rdquo; to test fallback recovery.
    </p>
  );
};

export interface V13PrimitivesDemoProps {
  onOpenPalette: () => void;
}

export const V13PrimitivesDemo: React.FC<V13PrimitivesDemoProps> = ({ onOpenPalette }) => {
  const { showToast, clearToasts } = useToast();
  const [showSkeletons, setShowSkeletons] = useState(true);
  const [triggerCrash, setTriggerCrash] = useState(false);

  return (
    <div style={{ marginTop: '36px' }}>
      <h3
        style={{
          margin: '0 0 8px',
          fontSize: '20px',
          fontWeight: 700,
          color: 'var(--eg-text-primary, #0f172a)',
        }}
      >
        v1.3.0 UI Primitives (Toast, ErrorBoundary, Skeleton &amp; CommandPalette)
      </h3>
      <p style={{ margin: '0 0 20px', fontSize: '14px', color: 'var(--eg-text-secondary, #64748b)' }}>
        Interactive demos for the new accessible feedback, loading, resilience, and keyboard navigation components.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {/* Toast Demo */}
        <div
          style={{
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
            background: 'var(--eg-bg-surface, #ffffff)',
          }}
        >
          <h4 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: 700 }}>Toast Notifications</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => showToast({ title: 'Info', message: 'Syncing documentation preview.', variant: 'info' })}
            >
              Info
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => showToast({ title: 'Saved', message: 'Settings persisted cleanly.', variant: 'success' })}
            >
              Success
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => showToast({ title: 'Heads up', message: 'API rate limit approaching.', variant: 'warning' })}
            >
              Warning
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => showToast({ title: 'Error', message: 'Could not reach remote endpoint.', variant: 'error' })}
            >
              Error
            </Button>
            <Button size="sm" variant="secondary" onClick={clearToasts}>
              Clear All
            </Button>
          </div>
        </div>

        {/* CommandPalette Demo */}
        <div
          style={{
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
            background: 'var(--eg-bg-surface, #ffffff)',
          }}
        >
          <h4 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: 700 }}>Command Palette</h4>
          <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--eg-text-secondary, #64748b)' }}>
            Press <code>Ctrl+K</code> / <code>Cmd+K</code> anywhere, or click below to search sections and actions.
          </p>
          <Button size="sm" variant="primary" onClick={onOpenPalette}>
            Open Command Palette
          </Button>
        </div>

        {/* ErrorBoundary Demo */}
        <div
          style={{
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
            background: 'var(--eg-bg-surface, #ffffff)',
          }}
        >
          <h4 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: 700 }}>ErrorBoundary</h4>
          <ErrorBoundary
            key={triggerCrash ? 'crash' : 'ok'}
            title="Demo Error Caught"
            description="ErrorBoundary isolated the failure. Click Try Again to recover."
            fallback={(_err, reset) => (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: '#ef4444', fontWeight: 600 }}>
                  Caught simulated render error!
                </span>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    setTriggerCrash(false);
                    reset();
                  }}
                >
                  Recover Widget
                </Button>
              </div>
            )}
          >
            <CrashableWidget shouldThrow={triggerCrash} />
          </ErrorBoundary>
          {!triggerCrash && (
            <div style={{ marginTop: '12px' }}>
              <Button size="sm" variant="secondary" onClick={() => setTriggerCrash(true)}>
                Trigger Error
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Skeleton Demo */}
      <div
        style={{
          marginTop: '20px',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid var(--eg-border-default, rgba(0, 0, 0, 0.1))',
          background: 'var(--eg-bg-surface, #ffffff)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
          <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>Skeleton Loaders</h4>
          <Button size="sm" variant="secondary" onClick={() => setShowSkeletons((prev) => !prev)}>
            {showSkeletons ? 'Show Loaded State' : 'Show Skeletons'}
          </Button>
        </div>
        {showSkeletons ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', alignItems: 'start' }}>
            <CardSkeleton lines={3} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Skeleton circle width={36} height={36} />
                <Skeleton width="60%" height={16} />
              </div>
              <TableSkeleton rows={3} columns={3} />
            </div>
          </div>
        ) : (
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--eg-text-secondary, #475569)' }}>
            Content finished loading! Toggle back to inspect <code>CardSkeleton</code>, <code>TableSkeleton</code>, and circular <code>Skeleton</code> placeholders.
          </p>
        )}
      </div>
    </div>
  );
};
