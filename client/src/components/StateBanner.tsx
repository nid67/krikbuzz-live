import { AlertTriangle, Inbox, RefreshCw, WifiOff } from 'lucide-react';

export type ViewState = 'normal' | 'loading' | 'empty' | 'error' | 'offline';

interface StateBannerProps {
  mode: ViewState;
  onRetry?: () => void;
}

export function StateBanner({ mode, onRetry }: StateBannerProps) {
  if (mode === 'normal') return null;

  if (mode === 'loading') {
    return (
      <div
        role="status"
        aria-label="Loading match data"
        className="space-y-3 rounded-3xl border border-[#1B2F13]/10 bg-white/75 p-6"
      >
        <div className="h-6 w-44 animate-pulse rounded-full bg-[#1B2F13]/10" />
        <div className="h-14 w-full animate-pulse rounded-2xl bg-[#1B2F13]/[0.07]" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="h-24 animate-pulse rounded-2xl bg-[#1B2F13]/[0.07]" />
          <div className="h-24 animate-pulse rounded-2xl bg-[#1B2F13]/[0.07]" />
          <div className="h-24 animate-pulse rounded-2xl bg-[#1B2F13]/[0.07]" />
        </div>
      </div>
    );
  }

  if (mode === 'empty') {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-[#1B2F13]/10 bg-white/75 px-6 py-12 text-center">
        <Inbox className="h-8 w-8 text-[#1B2F13]/45" aria-hidden="true" />
        <h2 className="font-display text-2xl font-medium text-[#1B2F13]">No deliveries yet</h2>
        <p className="max-w-sm text-sm text-[#1B2F13]/70">
          Waiting for the first ball of match <span className="font-mono font-semibold">demo</span>.
          Live commentary and predictions will appear here automatically.
        </p>
      </div>
    );
  }

  if (mode === 'offline') {
    return (
      <div
        role="status"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-700/25 bg-amber-100 px-4 py-3 text-xs font-medium text-amber-950"
      >
        <span className="inline-flex items-center gap-2">
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          Connection lost — showing cached mock state. Reconnecting...
        </span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[40px] rounded-full border border-amber-800/30 bg-white/60 px-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-950 hover:bg-white"
          >
            Reconnect
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-rose-700/25 bg-rose-50 px-6 py-10 text-center"
    >
      <AlertTriangle className="h-7 w-7 text-rose-700" aria-hidden="true" />
      <h2 className="font-display text-2xl font-medium text-[#1B2F13]">Could not load match state</h2>
      <p className="max-w-sm text-sm text-rose-900/75">
        Something went wrong while fetching live match data. Please try again.
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#223A18] px-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#AEF075]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}
