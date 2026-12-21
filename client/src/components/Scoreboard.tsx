import type { Ball, MatchState } from '@shared/types';
import { MATCH_META, formatOvers, formatRunRate, getBallChip } from '../data/mockMatch';

interface ScoreboardProps {
  match: MatchState;
  recentBalls: Ball[];
}

const CHIP_TONES = {
  neutral: 'border-white/20 bg-[#1B2F13]/80 text-[#F4F4EE]',
  four: 'border-[#AEF075]/50 bg-[#AEF075]/20 text-[#AEF075]',
  six: 'border-[#AEF075] bg-[#AEF075] text-[#1B2F13] font-bold',
  wicket: 'border-rose-300/60 bg-rose-500/25 text-rose-100 font-bold',
  extra: 'border-amber-300/50 bg-amber-400/20 text-amber-100',
} as const;

export function Scoreboard({ match, recentBalls }: ScoreboardProps) {
  const overs = formatOvers(match.legalBalls);
  const crr = formatRunRate(match.totalRuns, match.legalBalls);
  const strip = recentBalls.slice(0, 6).reverse();

  return (
    <section
      aria-label="Live scoreboard"
      className="relative overflow-hidden rounded-3xl bg-[#223A18] p-5 text-[#F4F4EE] sm:p-8"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {MATCH_META.battingTeam} {match.totalRuns} for {match.wickets} in {overs} overs. Current run rate {crr}.
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        {/* Left: Editorial headline + lime highlighted score */}
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F4EE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#AEF075]" aria-hidden="true" />
              Innings {match.innings}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              {match.id} · Cycle {match.cycle}
            </span>
          </div>

          <h1 className="font-display text-2xl leading-tight font-medium tracking-tight text-[#F4F4EE] sm:text-4xl">
            {MATCH_META.battingTeam}{' '}
            <span className="italic text-white/75">vs</span>{' '}
            {MATCH_META.bowlingTeam}
          </h1>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
            {MATCH_META.venue}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="inline-block rounded-lg bg-[#AEF075] px-3 py-1 font-display text-4xl font-semibold tracking-tight text-[#1B2F13] tabular-nums sm:text-5xl">
              {match.totalRuns}/{match.wickets}
            </span>
            <span className="font-mono text-base font-medium text-[#F4F4EE] tabular-nums sm:text-xl">
              {overs} <span className="text-xs uppercase text-white/65">ov</span>
            </span>
            <span className="rounded-full border border-white/20 bg-[#1B2F13]/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#AEF075] tabular-nums">
              CRR {crr}
            </span>
          </div>
        </div>

        {/* Right: Recent 6-ball strip */}
        <div className="flex flex-col gap-2.5 border-t border-white/15 pt-4 lg:border-t-0 lg:pt-0 lg:text-right">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
            Last 6 Deliveries
          </span>
          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            {strip.map((ball) => {
              const chip = getBallChip(ball);
              return (
                <span
                  key={ball.seq}
                  title={`seq ${ball.seq} · Over ${ball.overNumber}.${ball.ballInOver}`}
                  className={`inline-flex h-10 min-w-[40px] items-center justify-center rounded-full border px-2 font-mono text-xs tabular-nums ${CHIP_TONES[chip.tone]}`}
                >
                  {chip.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
