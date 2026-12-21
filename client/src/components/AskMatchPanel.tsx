import { useState, type FormEvent } from 'react';
import { Mic, Send, ShieldBan, Sparkles } from 'lucide-react';
import { STARTER_QUESTIONS, type AskAnswer } from '../data/mockMatch';

interface AskMatchPanelProps {
  answers: AskAnswer[];
}

export function AskMatchPanel({ answers }: AskMatchPanelProps) {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setQuestion('');
  };

  return (
    <section
      aria-label="Ask the match"
      className="flex flex-col gap-3 rounded-3xl bg-[#223A18] p-4 text-[#F4F4EE] sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#AEF075]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#F4F4EE]">
            Ask the Match
          </h2>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#AEF075]">
          Mock AI
        </span>
      </div>

      {/* Starter chips */}
      <div className="flex flex-wrap gap-2">
        {STARTER_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setQuestion(q)}
            className="min-h-[36px] rounded-full border border-white/20 bg-[#1B2F13]/70 px-3 text-[11px] font-medium text-[#F4F4EE] transition hover:border-[#AEF075]/60 hover:text-[#AEF075]"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Answer list */}
      <div className="space-y-2.5">
        {answers.map((item) => (
          <article
            key={item.id}
            className={`rounded-2xl border p-3.5 text-xs ${
              item.refused
                ? 'border-amber-300/35 bg-amber-500/10'
                : 'border-white/15 bg-[#1B2F13]/80'
            }`}
          >
            <p className="font-semibold text-[#F4F4EE]">{item.question}</p>
            <p className="mt-1.5 leading-relaxed text-white/75">{item.answer}</p>
            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
              {item.refused ? (
                <span className="inline-flex items-center gap-1 text-amber-200">
                  <ShieldBan className="h-3 w-3" aria-hidden="true" />
                  Refused — outside match data
                </span>
              ) : (
                <span className="rounded-full bg-[#AEF075]/15 px-2 py-0.5 text-[#AEF075]">
                  {item.sourceLabel ?? 'From match data'}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Input + disabled Voice Ask shell */}
      <form onSubmit={handleSubmit} className="mt-1 flex items-center gap-2">
        <label htmlFor="ask-input" className="sr-only">
          Ask a question about the match
        </label>
        <input
          id="ask-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about runs, extras, overs..."
          className="min-h-[44px] min-w-0 flex-1 rounded-full border border-white/20 bg-[#1B2F13] px-4 text-xs text-[#F4F4EE] placeholder:text-white/45"
        />
        <button
          type="button"
          disabled
          aria-label="Voice Ask (coming soon)"
          title="Voice Ask (coming soon)"
          className="inline-flex h-11 w-11 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-white/15 bg-[#1B2F13]/60 text-white/35"
        >
          <Mic className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="submit"
          aria-label="Ask question"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#AEF075] text-[#1B2F13] transition hover:brightness-95"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
      <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
        Voice Ask button is a UI placeholder.
      </p>
    </section>
  );
}
