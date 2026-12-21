import { Play, ShieldCheck } from 'lucide-react';

interface AdminSimulateBarProps {
  onSimulate: () => void;
}

export function AdminSimulateBar({ onSimulate }: AdminSimulateBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#223A18]/20 bg-[#AEF075]/35 px-4 py-2">
      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B2F13]">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Admin Mode</span>
        <span className="hidden text-[#1B2F13]/65 sm:inline">· Mock control shell</span>
      </div>

      <button
        type="button"
        onClick={onSimulate}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#223A18] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AEF075] transition hover:brightness-110"
      >
        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
        Simulate Ball
      </button>
    </div>
  );
}
