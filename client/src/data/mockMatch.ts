import type { Ball, MatchState, PredictionBucket, UserRole } from '@shared/types';

export interface MockUser {
  id: number;
  displayName: string;
  email: string;
  role: UserRole;
}

export interface LeaderboardRow {
  rank: number;
  userId: number;
  displayName: string;
  points: number;
  isCurrentUser?: boolean;
}

export interface PredictionEntry {
  overNumber: number;
  bucket: PredictionBucket;
  status: 'locked' | 'pending' | 'won' | 'lost';
  pointsAwarded: number | null;
}

export interface ChatItem {
  id: number;
  matchId: string;
  userId: number;
  displayName: string;
  role: UserRole;
  message: string;
  createdAt: string;
}

export interface AskAnswer {
  id: string;
  question: string;
  answer: string;
  refused: boolean;
  sourceLabel?: string;
}

export const MATCH_META = {
  title: 'Mumbai Mavericks vs Bengaluru Strikers',
  shortTitle: 'MUM vs BLR',
  venue: 'Wankhede Stadium, Mumbai',
  battingTeam: 'Mumbai Mavericks',
  battingShort: 'MUM',
  bowlingTeam: 'Bengaluru Strikers',
  bowlingShort: 'BLR',
  inningsHighlights: [
    'MUM crossed 100 in 11.4 overs with disciplined strike rotation through the middle overs.',
    'Over 14 shifted momentum: a six over long-on followed by a no-ball free hit.',
    'Two wickets fell inside the powerplay, both caught behind off hard-length seam.',
  ],
};

export const MOCK_USER: MockUser = {
  id: 2,
  displayName: 'Aarav Patel',
  email: 'fan@krikbuzz.local',
  role: 'fan',
};

export const MOCK_MATCH_STATE: MatchState = {
  id: 'demo',
  nextSeq: 91,
  cycle: 1,
  innings: 1,
  totalRuns: 132,
  wickets: 4,
  legalBalls: 86, // 14.2 overs
  status: 'live',
  updatedAt: '2026-12-21T16:40:00.000Z',
};

export const MOCK_BALLS: Ball[] = [
  {
    id: 90,
    matchId: 'demo',
    cycle: 1,
    seq: 90,
    innings: 1,
    overNumber: 15,
    ballInOver: 2,
    runsOffBat: 4,
    extraRuns: 0,
    extraType: 'none',
    isWicket: false,
    commentary: 'Crisp drive through extra cover — the gap opens wide and it races to the fence.',
    createdAt: '2026-12-21T16:39:42.000Z',
  },
  {
    id: 89,
    matchId: 'demo',
    cycle: 1,
    seq: 89,
    innings: 1,
    overNumber: 15,
    ballInOver: 1,
    runsOffBat: 0,
    extraRuns: 1,
    extraType: 'wide',
    isWicket: false,
    commentary: 'Dragged down the leg side past the batter; umpire stretches both arms for a wide.',
    createdAt: '2026-12-21T16:39:15.000Z',
  },
  {
    id: 88,
    matchId: 'demo',
    cycle: 1,
    seq: 88,
    innings: 1,
    overNumber: 14,
    ballInOver: 6,
    runsOffBat: 0,
    extraRuns: 0,
    extraType: 'none',
    isWicket: true,
    commentary: 'Big wicket! Leading edge balloons toward mid-off and the skipper settles under it cleanly.',
    createdAt: '2026-12-21T16:38:30.000Z',
  },
  {
    id: 87,
    matchId: 'demo',
    cycle: 1,
    seq: 87,
    innings: 1,
    overNumber: 14,
    ballInOver: 5,
    runsOffBat: 6,
    extraRuns: 0,
    extraType: 'none',
    isWicket: false,
    commentary: 'Picked up effortlessly off the pads and launched deep into the second tier at deep square.',
    createdAt: '2026-12-21T16:37:52.000Z',
  },
  {
    id: 86,
    matchId: 'demo',
    cycle: 1,
    seq: 86,
    innings: 1,
    overNumber: 14,
    ballInOver: 4,
    runsOffBat: 1,
    extraRuns: 1,
    extraType: 'no_ball',
    isWicket: false,
    commentary: 'Overstepped at the popping crease! Single taken and a free hit coming up.',
    createdAt: '2026-12-21T16:37:10.000Z',
  },
  {
    id: 85,
    matchId: 'demo',
    cycle: 1,
    seq: 85,
    innings: 1,
    overNumber: 14,
    ballInOver: 3,
    runsOffBat: 2,
    extraRuns: 0,
    extraType: 'none',
    isWicket: false,
    commentary: null,
    createdAt: '2026-12-21T16:36:35.000Z',
  },
];

export const MOCK_LEADERBOARD: LeaderboardRow[] = [
  { rank: 1, userId: 7, displayName: 'Meera Nair', points: 48 },
  { rank: 2, userId: 2, displayName: 'Aarav Patel', points: 41, isCurrentUser: true },
  { rank: 3, userId: 11, displayName: 'Kabir Shah', points: 36 },
  { rank: 4, userId: 4, displayName: 'Zoya Khan', points: 29 },
  { rank: 5, userId: 9, displayName: 'Rohan Das', points: 22 },
];

export const MOCK_PREDICTIONS: PredictionEntry[] = [
  { overNumber: 14, bucket: '11+', status: 'won', pointsAwarded: 10 },
  { overNumber: 13, bucket: '6-10', status: 'lost', pointsAwarded: 0 },
];

export const MOCK_CHAT: ChatItem[] = [
  {
    id: 1,
    matchId: 'demo',
    userId: 7,
    displayName: 'Meera Nair',
    role: 'fan',
    message: 'That six off ball 14.5 sounded pure off the bat.',
    createdAt: '16:38',
  },
  {
    id: 2,
    matchId: 'demo',
    userId: 1,
    displayName: 'Demo Admin',
    role: 'admin',
    message: 'Over 15 predictions lock in 18 seconds.',
    createdAt: '16:39',
  },
  {
    id: 3,
    matchId: 'demo',
    userId: 11,
    displayName: 'Kabir Shah',
    role: 'fan',
    message: 'Going 11+ for over 15 with this outfield speed.',
    createdAt: '16:39',
  },
];

export const STARTER_QUESTIONS = [
  'Who is the top scorer?',
  'How many extras so far?',
  'Summarize over 14',
];

export const MOCK_ASK_HISTORY: AskAnswer[] = [
  {
    id: 'a1',
    question: 'Who is the top scorer?',
    answer: 'Per current mock match state, Mumbai Mavericks are on 132/4 in 14.2 overs. Individual batter totals will appear once scorecard rows are wired in.',
    refused: false,
    sourceLabel: 'From match data',
  },
  {
    id: 'a2',
    question: 'How many extras so far?',
    answer: 'In the latest 6 deliveries shown, there are 2 extra runs: 1 wide (seq 89) and 1 no-ball (seq 86).',
    refused: false,
    sourceLabel: 'From match data',
  },
  {
    id: 'a3',
    question: 'Who won the match last season?',
    answer: 'I can only answer questions grounded in the live match data for match "demo". I cannot verify historical results outside this feed.',
    refused: true,
  },
];

export function formatOvers(legalBalls: number): string {
  const completed = Math.floor(legalBalls / 6);
  const remainder = legalBalls % 6;
  return `${completed}.${remainder}`;
}

export function formatRunRate(runs: number, legalBalls: number): string {
  if (legalBalls === 0) return '0.00';
  return ((runs / legalBalls) * 6).toFixed(2);
}

export function getBallChip(ball: Ball): { label: string; tone: 'neutral' | 'four' | 'six' | 'wicket' | 'extra' } {
  if (ball.isWicket) return { label: 'W', tone: 'wicket' };
  if (ball.extraType === 'wide') return { label: `${ball.extraRuns}wd`, tone: 'extra' };
  if (ball.extraType === 'no_ball') return { label: `${ball.runsOffBat + ball.extraRuns}nb`, tone: 'extra' };
  if (ball.extraType === 'bye') return { label: `${ball.extraRuns}b`, tone: 'extra' };
  if (ball.extraType === 'leg_bye') return { label: `${ball.extraRuns}lb`, tone: 'extra' };
  if (ball.runsOffBat === 6) return { label: '6', tone: 'six' };
  if (ball.runsOffBat === 4) return { label: '4', tone: 'four' };
  return { label: String(ball.runsOffBat), tone: 'neutral' };
}
