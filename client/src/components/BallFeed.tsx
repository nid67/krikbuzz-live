import { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { Ball } from '@shared/types';
import { MATCH_META, getBallChip } from '../data/mockMatch';

interface BallFeedProps {
  balls: Ball[];
}

const CHIP_STYLES = {
  neutral: 'border-[#1B2F13]/15 bg-[#EFEFE8] text-[#1B2F13]',
  four: 'border-[#223A18] bg-[#223A18] text-[#AEF075]',
  six: 'border-[#AEF075] bg-[#AEF075] text-[#1B2F13] font-bold',
  wicket: 'border-rose-700/30 bg-rose-100 text-rose-800 font-bold',
  extra: 'border-amber-700/30 bg-amber-100 text-amber-900',
} as const;

function describeBall(ball: Ball): string {
  if (ball.isWicket) return 'Wicket! Batter dismissed on this delivery.';
  if (ball.extraType === 'wide') return `Wide ball (+${ball.extraRuns} extra)`;
  if (ball.extraType === 'no_ball') return `No-ball (+${ball.extraRuns} extra, ${ball.runsOffBat} off bat)`;
  if (ball.extraType === 'bye') return `${ball.extraRuns} bye`;
  if (ball.extraType === 'leg_bye') return `${ball.extraRuns} leg bye`;
  if (ball.runsOffBat === 6) return 'Six runs off the bat';
  if (ball.runsOffBat === 4) return 'Four runs — boundary';
  if (ball.runsOffBat === 0) return 'Dot ball';
  return `${ball.runsOffBat} run${ball.runsOffBat === 1 ? '' : 's'} off the bat`;
}

export function BallFeed({ balls }: BallFeedProps) {
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <section
      aria-label="Ball by ball feed"
      className="flex flex-col gap-4 rounded-3xl border border-[#1B2F13]/10 bg-white/75 p-4 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[#1B2F13]">
          Ball-by-Ball
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1B2F13]/55">
          {balls.length} Deliveries
        </span>
      </div>

      {/* Collapsible Innings Summary slot */}
      <div className="rounded-2xl border border-[#1B2F13]/10 bg-[#EFEFE8]">
        <button
          type="button"
          onClick={() => setSummaryOpen((v) => !v)}
          aria-expanded={summaryOpen}
          className="flex min-h-[44px] w-full items-center justify-between px-4 text-left font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1B2F13]"
        >
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#223A18]" aria-hidden="true" />
            Innings Summary (3 Highlights)
          </span>
          {summaryOpen ? (
            <ChevronUp className="h-4 w-4 text-[#1B2F13]/60" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#1B2F13]/60" aria-hidden="true" />
          )}
        </button>
        {summaryOpen && (
          <ul className="space-y-2 border-t border-[#1B2F13]/10 px-4 py-3 text-xs leading-relaxed text-[#1B2F13]/80">
            {MATCH_META.inningsHighlights.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="font-mono font-semibold text-[#223A18]">0{idx + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Timeline list */}
      <ol className="space-y-3">
        {balls.map((ball) => {
          const chip = getBallChip(ball);
          return (
            <li
              key={ball.seq}
              className="rounded-2xl border border-[#1B2F13]/10 bg-[#F4F4EE] p-3.5 transition hover:border-[#223A18]/30"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex h-10 min-w-[44px] shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums ${CHIP_STYLES[chip.tone]}`}
                >
                  {chip.label}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#1B2F13] tabular-nums">
                      {ball.overNumber}.{ball.ballInOver}
                    </span>
                    <span className="rounded-full bg-[#1B2F13]/[0.07] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#1B2F13]/65 tabular-nums">
                      seq #{ball.seq}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#1B2F13]">{describeBall(ball)}</p>

                  {/* Separate async AI commentary line */}
                  <div className="mt-2 border-l-2 border-[#223A18]/40 pl-3">
                    {ball.commentary ? (
                      <p className="text-xs leading-relaxed text-[#1B2F13]/75">{ball.commentary}</p>
                    ) : (
                      <p className="font-mono text-[11px] italic text-[#1B2F13]/45">
                        AI commentary pending...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
