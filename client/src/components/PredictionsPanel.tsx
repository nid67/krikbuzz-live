import { useState } from 'react';
import { Clock, Lock, Trophy } from 'lucide-react';
import type { PredictionBucket } from '@shared/types';
import type { LeaderboardRow, PredictionEntry } from '../data/mockMatch';

interface PredictionsPanelProps {
  nextOver: number;
  leaderboard: LeaderboardRow[];
  history: PredictionEntry[];
}

const BUCKETS: { value: PredictionBucket; label: string; hint: string }[] = [
  { value: '0-5', label: '0-5', hint: 'Quiet over' },
  { value: '6-10', label: '6-10', hint: 'Steady flow' },
  { value: '11+', label: '11+', hint: 'Big over' },
];

export function PredictionsPanel({ nextOver, leaderboard, history }: PredictionsPanelProps) {
  const [selected, setSelected] = useState<PredictionBucket | null>(null);
  const [locked, setLocked] = useState(false);

  const handleLock = () => {
    if (!selected) return;
    setLocked(true);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Lime Feature Prediction Card (Sportexa alternating surface rhythm) */}
      <section
        aria-label="Next over prediction"
        className="rounded-3xl bg-[#AEF075] p-4 text-[#1B2F13] sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#1B2F13]">
            Predict Over {nextOver}
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#1B2F13]/20 bg-[#1B2F13]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1B2F13] tabular-nums">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {locked ? 'LOCKED' : '00:18'}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#1B2F13]/75">
          How many total runs will be scored in over {nextOver}?
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {BUCKETS.map((b) => {
            const active = selected === b.value;
            return (
              <button
                key={b.value}
                type="button"
                disabled={locked}
                aria-pressed={active}
                onClick={() => setSelected(b.value)}
                className={`flex min-h-[68px] flex-col items-center justify-center rounded-2xl border px-2 py-2 text-center transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  active
                    ? 'border-[#1B2F13] bg-[#223A18] text-[#AEF075]'
                    : 'border-[#1B2F13]/20 bg-white/55 text-[#1B2F13] hover:bg-white/80'
                }`}
              >
                <span className="font-mono text-base font-bold tabular-nums">{b.label}</span>
                <span
                  className={`text-[10px] font-medium ${active ? 'text-[#F4F4EE]/80' : 'text-[#1B2F13]/65'}`}
                >
                  {b.hint}
                </span>
              </button>
            );
          })}
        </div>

        {locked ? (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-full border border-[#1B2F13]/25 bg-[#223A18] px-4 py-2.5 text-xs font-semibold text-[#AEF075]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Locked: {selected} (Ov {nextOver})
            </span>
            <button
              type="button"
              onClick={() => setLocked(false)}
              className="min-h-[32px] font-mono text-[10px] uppercase underline hover:text-white"
            >
              Reset
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={!selected}
            onClick={handleLock}
            className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#223A18] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#AEF075] transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-[#1B2F13]/20 disabled:text-[#1B2F13]/50"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {selected ? `Lock ${selected} Runs` : 'Select a bucket'}
          </button>
        )}

        {history.length > 0 && (
          <div className="mt-4 border-t border-[#1B2F13]/15 pt-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#1B2F13]/65">
              Recent Picks
            </p>
            <div className="flex flex-wrap gap-2">
              {history.map((item) => (
                <span
                  key={item.overNumber}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1B2F13]/15 bg-white/50 px-2.5 py-1 font-mono text-[11px] text-[#1B2F13]"
                >
                  <span>Ov {item.overNumber}: {item.bucket}</span>
                  <span className="font-bold">
                    {item.pointsAwarded !== null ? `+${item.pointsAwarded}` : 'pending'}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Leaderboard (Warm Cream Card) */}
      <section
        aria-label="Prediction leaderboard"
        className="rounded-3xl border border-[#1B2F13]/10 bg-white/75 p-4 sm:p-6"
      >
        <div className="mb-3 flex items-center gap-2">
          <Trophy className="h-4 w-4 text-[#223A18]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#1B2F13]">
            Leaderboard
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#1B2F13]/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1B2F13]/55">
                <th className="py-2 pr-2">Rank</th>
                <th className="py-2 pr-2">Fan</th>
                <th className="py-2 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2F13]/[0.07]">
              {leaderboard.map((row) => (
                <tr
                  key={row.userId}
                  className={
                    row.isCurrentUser ? 'bg-[#AEF075]/35 font-semibold text-[#1B2F13]' : 'text-[#1B2F13]/85'
                  }
                >
                  <td className="py-2.5 pr-2 font-mono font-bold tabular-nums text-[#1B2F13]/60">
                    #{row.rank}
                  </td>
                  <td className="py-2.5 pr-2">
                    <span className="truncate">{row.displayName}</span>
                    {row.isCurrentUser && (
                      <span className="ml-1.5 rounded-full bg-[#223A18] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#AEF075]">
                        You
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 text-right font-mono font-bold tabular-nums text-[#1B2F13]">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
