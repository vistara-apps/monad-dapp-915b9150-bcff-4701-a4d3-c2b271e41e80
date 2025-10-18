'use client';

import { useState } from 'react';
import { useAccount, useSwitchChain, useSendTransaction } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from './providers';
import { Header } from './components/Header';
import { TraderCard } from './components/TraderCard';
import { CompetitionCard } from './components/CompetitionCard';
import { PredictionMarketWidget } from './components/PredictionMarketWidget';
import { TraderProfile, Competition, PredictionMarket } from './types';
import { TrophyIcon, FireIcon, ChartBarIcon } from '@heroicons/react/24/outline';

// Mock data
const mockTraders: TraderProfile[] = [
  {
    traderAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1',
    nickname: 'CryptoKing',
    rankingScore: 9850,
    tier: 'Titan',
    winRate: 78.5,
    totalPnL: 1245.67,
    competitionsEntered: 156,
    competitionsWon: 42,
  },
  {
    traderAddress: '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199',
    nickname: 'DiamondHands',
    rankingScore: 8420,
    tier: 'Gold',
    winRate: 72.3,
    totalPnL: 892.34,
    competitionsEntered: 134,
    competitionsWon: 31,
  },
  {
    traderAddress: '0xdD2FD4581271e230360230F9337D5c0430Bf44C0',
    nickname: 'MoonShot',
    rankingScore: 6890,
    tier: 'Silver',
    winRate: 65.8,
    totalPnL: 456.12,
    competitionsEntered: 98,
    competitionsWon: 18,
  },
];

const mockCompetitions: Competition[] = [
  {
    competitionId: '1',
    name: 'ETH Blitz Championship',
    type: '5min Blitz',
    startTime: Date.now() + 3600000,
    endTime: Date.now() + 3900000,
    entryFee: '10',
    prizePool: '500',
    status: 'Upcoming',
    participants: 24,
    maxParticipants: 50,
  },
  {
    competitionId: '2',
    name: 'Quick Fire Trading',
    type: '1min Blitz',
    startTime: Date.now() - 60000,
    endTime: Date.now() + 240000,
    entryFee: '5',
    prizePool: '250',
    status: 'Active',
    participants: 38,
    maxParticipants: 40,
  },
];

const mockMarkets: PredictionMarket[] = [
  {
    marketId: '1',
    competitionId: '1',
    predictionTopic: 'Will CryptoKing win ETH Blitz Championship?',
    status: 'Open',
    totalWagered: '125.5',
    outcomes: [
      { name: 'Yes', odds: 2.5, wagered: '75.3' },
      { name: 'No', odds: 1.8, wagered: '50.2' },
    ],
  },
  {
    marketId: '2',
    predictionTopic: 'Will DiamondHands reach Titan tier this month?',
    status: 'Open',
    totalWagered: '89.2',
    outcomes: [
      { name: 'Yes', odds: 3.2, wagered: '34.1' },
      { name: 'No', odds: 1.5, wagered: '55.1' },
    ],
  },
];

export default function Page() {
  const { address, isConnected, chain } = useAccount();
  const { switchChain } = useSwitchChain();
  const { sendTransaction } = useSendTransaction();
  const [activeTab, setActiveTab] = useState<'competitions' | 'leaderboard' | 'markets'>('competitions');

  const handleEnterCompetition = async (competitionId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    const competition = mockCompetitions.find(c => c.competitionId === competitionId);
    if (!competition) return;

    sendTransaction({
      to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1',
      value: parseEther(competition.entryFee),
    });
  };

  const handlePlaceBet = async (marketId: string, outcome: string, amount: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    sendTransaction({
      to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1',
      value: parseEther(amount),
    });
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-900 to-purple-700 rounded-lg p-8 mb-8 border border-purple-600">
          <h2 className="text-3xl font-bold text-white mb-3">Competitive Trading Arena</h2>
          <p className="text-purple-200 text-lg mb-6">
            Prove your trading skills in high-stakes competitions. Compete for prizes, build your reputation, and dominate the leaderboard.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-purple-800 bg-opacity-50 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Total Prize Pool</p>
              <p className="text-2xl font-bold text-white">750 MON</p>
            </div>
            <div className="bg-purple-800 bg-opacity-50 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Active Traders</p>
              <p className="text-2xl font-bold text-white">1,247</p>
            </div>
            <div className="bg-purple-800 bg-opacity-50 rounded-lg p-4">
              <p className="text-purple-300 text-sm mb-1">Live Competitions</p>
              <p className="text-2xl font-bold text-white">8</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mb-6 bg-gray-900 p-1 rounded-lg border border-gray-800">
          <button
            onClick={() => setActiveTab('competitions')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'competitions'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FireIcon className="h-5 w-5" />
            <span>Competitions</span>
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'leaderboard'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <TrophyIcon className="h-5 w-5" />
            <span>Leaderboard</span>
          </button>
          <button
            onClick={() => setActiveTab('markets')}
            className={`flex-1 flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'markets'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ChartBarIcon className="h-5 w-5" />
            <span>Prediction Markets</span>
          </button>
        </div>

        {/* Content Sections */}
        {activeTab === 'competitions' && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Active & Upcoming Competitions</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockCompetitions.map((competition) => (
                <CompetitionCard
                  key={competition.competitionId}
                  competition={competition}
                  onEnter={handleEnterCompetition}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Top Traders</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTraders.map((trader) => (
                <TraderCard key={trader.traderAddress} trader={trader} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'markets' && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Prediction Markets</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockMarkets.map((market) => (
                <PredictionMarketWidget
                  key={market.marketId}
                  market={market}
                  onPlaceBet={handlePlaceBet}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
