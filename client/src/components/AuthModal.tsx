import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onMockSubmit: (payload: { mode: 'login' | 'signup'; name?: string; email: string }) => void;
}

export function AuthModal({ open, onClose, onMockSubmit }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onMockSubmit({
      mode: tab,
      name: tab === 'signup' ? name.trim() : undefined,
      email: email.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2F13]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl border border-[#1B2F13]/10 bg-[#F4F4EE] p-6 text-[#1B2F13] shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <h2 id="auth-modal-title" className="font-display text-2xl font-medium text-[#1B2F13]">
            Krikbuzz Live Account
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1B2F13]/65 hover:bg-[#1B2F13]/10 hover:text-[#1B2F13]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Authentication mode"
          className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-[#1B2F13]/[0.08] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            onClick={() => setTab('login')}
            className={`min-h-[44px] rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
              tab === 'login' ? 'bg-[#223A18] text-[#AEF075]' : 'text-[#1B2F13]/70 hover:text-[#1B2F13]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'signup'}
            onClick={() => setTab('signup')}
            className={`min-h-[44px] rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
              tab === 'signup' ? 'bg-[#223A18] text-[#AEF075]' : 'text-[#1B2F13]/70 hover:text-[#1B2F13]'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {tab === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#1B2F13]/70">
                Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Patel"
                className="min-h-[44px] w-full rounded-full border border-[#1B2F13]/20 bg-white px-4 text-sm text-[#1B2F13]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#1B2F13]/70">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="fan@krikbuzz.local"
              className="min-h-[44px] w-full rounded-full border border-[#1B2F13]/20 bg-white px-4 text-sm text-[#1B2F13]"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#1B2F13]/70">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="min-h-[44px] w-full rounded-full border border-[#1B2F13]/20 bg-white px-4 text-sm text-[#1B2F13]"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#AEF075] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B2F13] transition hover:brightness-95"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B2F13]" aria-hidden="true" />
            {tab === 'login' ? 'Login (Mock)' : 'Create Account (Mock)'}
          </button>
        </form>
      </div>
    </div>
  );
}
