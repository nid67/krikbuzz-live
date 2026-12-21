import { useState, type FormEvent } from 'react';
import { AlertCircle, Send, ShieldAlert } from 'lucide-react';
import type { ChatItem } from '../data/mockMatch';

interface ChatPanelProps {
  messages: ChatItem[];
  onSendMessage: (text: string) => void;
}

export function ChatPanel({ messages, onSendMessage }: ChatPanelProps) {
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState<'none' | 'rate_limit' | 'moderated'>('none');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
    setNotice('none');
  };

  return (
    <section
      aria-label="Fan chat"
      className="flex flex-col rounded-3xl border border-[#1B2F13]/10 bg-white/75 p-4 sm:p-5"
    >
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[#1B2F13]">
          Fan Chat
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1B2F13]/55">
          5 msgs / 10s
        </span>
      </div>

      {notice === 'rate_limit' && (
        <div
          role="alert"
          className="mb-3 flex items-start gap-2 rounded-2xl border border-amber-700/25 bg-amber-100 px-3 py-2 text-xs text-amber-950"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>429 Rate limit reached: max 5 messages every 10 seconds. Please slow down.</span>
        </div>
      )}

      {notice === 'moderated' && (
        <div
          role="alert"
          className="mb-3 flex items-start gap-2 rounded-2xl border border-rose-700/25 bg-rose-50 px-3 py-2 text-xs text-rose-900"
        >
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>422 Message blocked by moderation filter. Keep chat respectful.</span>
        </div>
      )}

      <ul className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <li
            key={msg.id}
            className="rounded-2xl border border-[#1B2F13]/[0.08] bg-[#F4F4EE] px-3 py-2.5 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-[#1B2F13]">
                <span>{msg.displayName}</span>
                {msg.role === 'admin' && (
                  <span className="rounded-full bg-[#223A18] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#AEF075]">
                    Admin
                  </span>
                )}
              </span>
              <span className="font-mono text-[10px] text-[#1B2F13]/45 tabular-nums">
                {msg.createdAt}
              </span>
            </div>
            <p className="mt-1 leading-relaxed text-[#1B2F13]/80">{msg.message}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
        <label htmlFor="chat-input" className="sr-only">
          Send a chat message
        </label>
        <input
          id="chat-input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Say something about the match..."
          className="min-h-[44px] min-w-0 flex-1 rounded-full border border-[#1B2F13]/15 bg-[#F4F4EE] px-4 text-xs text-[#1B2F13] placeholder:text-[#1B2F13]/45"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#223A18] text-[#AEF075] transition hover:brightness-110"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-2.5 flex flex-wrap gap-2 text-[10px]">
        <button
          type="button"
          onClick={() => setNotice((n) => (n === 'rate_limit' ? 'none' : 'rate_limit'))}
          className="rounded-full border border-[#1B2F13]/15 px-2.5 py-1 font-mono uppercase tracking-wider text-[#1B2F13]/65 hover:bg-[#1B2F13]/5"
        >
          Preview 429
        </button>
        <button
          type="button"
          onClick={() => setNotice((n) => (n === 'moderated' ? 'none' : 'moderated'))}
          className="rounded-full border border-[#1B2F13]/15 px-2.5 py-1 font-mono uppercase tracking-wider text-[#1B2F13]/65 hover:bg-[#1B2F13]/5"
        >
          Preview 422
        </button>
      </div>
    </section>
  );
}
