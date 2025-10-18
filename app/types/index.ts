export type TraderTier = 'Bronze' | 'Silver' | 'Gold' | 'Titan';

export interface TraderProfile {
  traderAddress: string;
  nickname: string;
  rankingScore: number;
  tier: TraderTier;
  winRate: number;
  totalPnL: number;
  competitionsEntered: number;
  competitionsWon: number;
}

export type CompetitionType = '1min Blitz' | '5min Blitz';
export type CompetitionStatus = 'Upcoming' | 'Active' | 'Completed';

export interface Competition {
  competitionId: string;
  name: string;
  type: CompetitionType;
  startTime: number;
  endTime: number;
  entryFee: string;
  prizePool: string;
  status: CompetitionStatus;
  participants: number;
  maxParticipants: number;
}

export interface PredictionMarket {
  marketId: string;
  competitionId?: string;
  predictionTopic: string;
  status: 'Open' | 'Closed' | 'Resolved';
  totalWagered: string;
  outcomes: {
    name: string;
    odds: number;
    wagered: string;
  }[];
}
