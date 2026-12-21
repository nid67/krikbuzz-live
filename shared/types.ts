export type UserRole = 'fan' | 'admin';

export type ExtraType = 'none' | 'wide' | 'no_ball' | 'bye' | 'leg_bye';

export type PredictionBucket = '0-5' | '6-10' | '11+';

export interface Ball {
  id: number;
  matchId: string;
  cycle: number;
  seq: number;
  innings: number;
  overNumber: number;
  ballInOver: number;
  runsOffBat: number;
  extraRuns: number;
  extraType: ExtraType;
  isWicket: boolean;
  commentary: string | null;
  createdAt: string;
}

export interface MatchState {
  id: string;
  nextSeq: number;
  cycle: number;
  innings: number;
  totalRuns: number;
  wickets: number;
  legalBalls: number;
  status: string;
  updatedAt: string;
}

export type WsMessage =
  | { type: 'match_state'; payload: MatchState }
  | { type: 'ball_added'; payload: Ball }
  | { type: 'commentary_updated'; payload: { matchId: string; seq: number; commentary: string } }
  | { type: 'chat_message'; payload: { id: number; matchId: string; userId: string; message: string; createdAt: string } }
  | { type: 'error'; payload: { message: string } };
