import React, { useState } from 'react';
import { DataCache } from '../../services/DataCache';
import './CacheBuster.css';

export interface CacheBusterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  /** Optional extra storage keys to purge on refresh */
  customKeys?: string[];
  /** Whether to also clear saved analytics consent/opt-out choices (default: false to preserve user privacy choice) */
  resetConsent?: boolean;
  /** Optional custom callback invoked before reload */
  onRefreshComplete?: () => void;
}

/**
 * Maintenance button component to purge local caches, CacheStorage, and Service Workers,
 * triggering a clean hard reload of application assets.
 *
 * @example
 * ```tsx
 * <CacheBuster size="md" showLabel={true} />
 * ```
 */
export const CacheBuster: React.FC<CacheBusterProps> = ({
  className = '',
  size = 'md',
  showLabel = false,
  customKeys,
  resetConsent = false,
  onRefreshComplete,
}) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleHardRefresh = async () => {
    if (refreshing || typeof window === 'undefined') return;
    setRefreshing(true);

    try {
      // 1. Clear DataCache in memory & local storage (cleans all registered prefixes/keys)
      DataCache.clearCache('ALL');

      // 2. Preserve user analytics consent/opt-out preferences unless resetConsent is explicitly true
      try {
        const savedConsent = !resetConsent ? localStorage.getItem('analytics_consent') : null;
        const savedOptout = !resetConsent ? localStorage.getItem('analytics_optout') : null;

        localStorage.removeItem('analytics_session');
        if (resetConsent) {
          localStorage.removeItem('analytics_consent');
          localStorage.removeItem('analytics_optout');
        } else {
          if (savedConsent !== null) localStorage.setItem('analytics_consent', savedConsent);
          if (savedOptout !== null) localStorage.setItem('analytics_optout', savedOptout);
        }
        if (customKeys && Array.isArray(customKeys)) {
          customKeys.forEach((k) => localStorage.removeItem(k));
        }
        sessionStorage.clear();
      } catch (storageErr) {
        console.warn('[CacheBuster] Storage reset error:', storageErr);
      }

      // 3. Clear browser CacheStorage if available
      if ('caches' in window) {
        const cacheKeys = await window.caches.keys();
        await Promise.all(cacheKeys.map((key) => window.caches.delete(key)));
      }

      // 4. Unregister service workers if any
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
    } catch (e) {
      console.warn('[CacheBuster] Cache clearance error:', e);
    }

    if (onRefreshComplete) {
      onRefreshComplete();
    } else {
      // Force clean reload with cache-busting query parameter
      const url = new URL(window.location.href);
      url.searchParams.set('reload', Date.now().toString());
      window.location.href = url.toString();
    }
  };

  const pxSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 18;

  return (
    <button
      type="button"
      id="headerCacheRefreshBtn"
      onClick={handleHardRefresh}
      disabled={refreshing}
      title="Clear cache and reload latest version"
      aria-label="Clear cache and reload latest version"
      className={`eg-cache-buster ${className}`}
      style={{
        padding: size === 'sm' ? '6px' : '8px',
      }}
    >
      <svg
        width={pxSize}
        height={pxSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={refreshing ? 'eg-cache-buster__icon--spinning' : undefined}
      >
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
      </svg>
      {showLabel && (
        <span style={{ fontSize: '13px', fontWeight: 500 }}>
          {refreshing ? 'Refreshing...' : 'Clear Cache'}
        </span>
      )}
    </button>
  );
};
