import { ShieldCheck, UserRound } from 'lucide-react';
import type { MockUser } from '../data/mockMatch';

export type ConnectionStatus = 'live' | 'reconnecting' | 'offline';

interface HeaderProps {
  matchId: string;
  connection: ConnectionStatus;
  user: MockUser | null;
  onOpenAuth: () => void;
}

const STATUS_STYLES: Record<ConnectionStatus, { label: string; dot: string; text: string }> = {
  live: { label: 'Live', dot: 'bg-[#AEF075]', text: 'text-[#AEF075]' },
  reconnecting: { label: 'Reconnecting', dot: 'bg-amber-300', text: 'text-amber-200' },
  offline: { label: 'Offline', dot: 'bg-rose-300', text: 'text-rose-200' },
};

export function Header({ matchId, connection, user, onOpenAuth }: HeaderProps) {
  const status = STATUS_STYLES[connection];

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.14] bg-[#223A18]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
        {/* Editorial Serif Brand Mark */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#AEF075]" aria-hidden="true" />
          <p className="truncate font-display text-xl font-medium tracking-tight text-[#F4F4EE] sm:text-2xl">
            Krikbuzz<span className="italic text-[#AEF075]">.</span>
          </p>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 sm:inline">
            Live
          </span>
        </div>

        {/* Center Floating Pill Nav Container (Desktop) */}
        <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-[#1B2F13]/70 px-3 py-1.5 md:flex">
          <span
            className={`inline-flex items-center gap-1.5 px-2 font-mono text-[11px] uppercase tracking-[0.14em] ${status.text}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
            {status.label}
          </span>
          <span className="h-3 w-px bg-white/20" aria-hidden="true" />
          <label className="sr-only" htmlFor="match-selector">
            Select match
          </label>
          <select
            id="match-selector"
            defaultValue={matchId}
            aria-label="Select match"
            className="bg-transparent pr-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F4EE] outline-none"
          >
            <option value="demo" className="bg-[#1B2F13] text-[#F4F4EE]">
              Match: demo
            </option>
          </select>
        </div>

        {/* Right Primary Pill CTA / User Badge */}
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#1B2F13]/70 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] md:hidden ${status.text}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
            {status.label}
          </span>

          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#AEF075] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1B2F13] transition hover:brightness-95"
          >
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <UserRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span className="hidden max-w-[96px] truncate sm:inline">{user.displayName}</span>
                <span>{user.role}</span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-[#1B2F13]" aria-hidden="true" />
                <span>Sign In</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
