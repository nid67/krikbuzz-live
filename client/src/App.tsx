import { useState } from 'react';
import { MessageSquare, Radio, Sparkles, Target } from 'lucide-react';
import {
  MOCK_ASK_HISTORY,
  MOCK_BALLS,
  MOCK_CHAT,
  MOCK_LEADERBOARD,
  MOCK_MATCH_STATE,
  MOCK_PREDICTIONS,
  MOCK_USER,
  type ChatItem,
  type MockUser,
} from './data/mockMatch';
import { Header, type ConnectionStatus } from './components/Header';
import { Scoreboard } from './components/Scoreboard';
import { BallFeed } from './components/BallFeed';
import { PredictionsPanel } from './components/PredictionsPanel';
import { ChatPanel } from './components/ChatPanel';
import { AskMatchPanel } from './components/AskMatchPanel';
import { AuthModal } from './components/AuthModal';
import { StateBanner, type ViewState } from './components/StateBanner';
import { AdminSimulateBar } from './components/AdminSimulateBar';

type MobileTab = 'live' | 'predict' | 'chat' | 'ask';

const MOBILE_TABS: { id: MobileTab; label: string; icon: typeof Radio }[] = [
  { id: 'live', label: 'Live', icon: Radio },
  { id: 'predict', label: 'Predict', icon: Target },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'ask', label: 'Ask', icon: Sparkles },
];

const DEV_STATES: { id: ViewState; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Empty' },
  { id: 'error', label: 'Error' },
  { id: 'offline', label: 'Offline' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MobileTab>('live');
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [user, setUser] = useState<MockUser>(MOCK_USER);
  const [authOpen, setAuthOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatItem[]>(MOCK_CHAT);
  const [simNotice, setSimNotice] = useState<string | null>(null);

  const connection: ConnectionStatus =
    viewState === 'offline' ? 'offline' : viewState === 'error' ? 'reconnecting' : 'live';

  const nextOver = Math.floor(MOCK_MATCH_STATE.legalBalls / 6) + 2;

  const handleSendChat = (text: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setChatMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        matchId: MOCK_MATCH_STATE.id,
        userId: user.id,
        displayName: user.displayName,
        role: user.role,
        message: text,
        createdAt: hhmm,
      },
    ]);
  };

  const handleToggleRole = () => {
    setUser((prev) => ({
      ...prev,
      role: prev.role === 'admin' ? 'fan' : 'admin',
      displayName: prev.role === 'admin' ? 'Aarav Patel' : 'Demo Admin',
    }));
  };

  const handleSimulateBall = () => {
    setSimNotice('Mock Simulate Ball clicked — backend wiring comes in the next milestone.');
    window.setTimeout(() => setSimNotice(null), 2600);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4F4EE] pb-24 text-[#1B2F13]">
      <Header
        matchId={MOCK_MATCH_STATE.id}
        connection={connection}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-3 py-4 sm:px-6 sm:py-6">
        {user.role === 'admin' && <AdminSimulateBar onSimulate={handleSimulateBall} />}

        {simNotice && (
          <div
            role="status"
            className="rounded-full border border-[#223A18]/20 bg-[#AEF075]/45 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1B2F13]"
          >
            {simNotice}
          </div>
        )}

        {viewState === 'offline' && (
          <StateBanner mode="offline" onRetry={() => setViewState('normal')} />
        )}

        {viewState === 'loading' || viewState === 'empty' || viewState === 'error' ? (
          <StateBanner mode={viewState} onRetry={() => setViewState('normal')} />
        ) : (
          <>
            <Scoreboard match={MOCK_MATCH_STATE} recentBalls={MOCK_BALLS} />

            {/* Mobile Tab Navigation */}
            <nav
              aria-label="Match centre sections"
              role="tablist"
              className="grid grid-cols-4 gap-1 rounded-full border border-[#1B2F13]/15 bg-[#EFEFE8] p-1 lg:hidden"
            >
              {MOBILE_TABS.map(({ id, label, icon: Icon }) => {
                const selected = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(id)}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
                      selected
                        ? 'bg-[#223A18] text-[#AEF075]'
                        : 'text-[#1B2F13]/65 hover:text-[#1B2F13]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Multi-Column Match Centre (lg+) & Mobile Active Tab */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
              <div className={`min-w-0 lg:col-span-5 ${activeTab === 'live' ? 'block' : 'hidden lg:block'}`}>
                <BallFeed balls={MOCK_BALLS} />
              </div>

              <div className={`min-w-0 lg:col-span-4 ${activeTab === 'predict' ? 'block' : 'hidden lg:block'}`}>
                <PredictionsPanel
                  nextOver={nextOver}
                  leaderboard={MOCK_LEADERBOARD}
                  history={MOCK_PREDICTIONS}
                />
              </div>

              <div className={`min-w-0 flex-col gap-5 lg:col-span-3 lg:flex ${activeTab === 'chat' || activeTab === 'ask' ? 'flex' : 'hidden'}`}>
                <div className={activeTab === 'chat' ? 'block' : 'hidden lg:block'}>
                  <ChatPanel messages={chatMessages} onSendMessage={handleSendChat} />
                </div>
                <div className={activeTab === 'ask' ? 'block' : 'hidden lg:block'}>
                  <AskMatchPanel answers={MOCK_ASK_HISTORY} />
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Dev-only floating state switcher (mock mode inspection) */}
      <aside
        aria-label="Dev state switcher"
        className="fixed bottom-3 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-[#1B2F13]/95 p-1.5 shadow-2xl backdrop-blur-md"
      >
        <span className="shrink-0 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
          Dev
        </span>
        {DEV_STATES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setViewState(s.id)}
            className={`min-h-[36px] shrink-0 rounded-full px-3 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
              viewState === s.id
                ? 'bg-[#AEF075] text-[#1B2F13]'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            {s.label}
          </button>
        ))}
        <span className="mx-1 h-4 w-px shrink-0 bg-white/20" aria-hidden="true" />
        <button
          type="button"
          onClick={handleToggleRole}
          className={`min-h-[36px] shrink-0 rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
            user.role === 'admin'
              ? 'bg-[#AEF075]/20 text-[#AEF075] ring-1 ring-[#AEF075]/40'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
        >
          Role: {user.role}
        </button>
      </aside>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onMockSubmit={({ name, email }) =>
          setUser((prev) => ({
            ...prev,
            displayName: name || prev.displayName,
            email: email || prev.email,
          }))
        }
      />
    </div>
  );
}
