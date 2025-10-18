'use client';

import { TraderProfile } from '../types';
import { TrophyIcon, ChartBarIcon, FireIcon } from '@heroicons/react/24/solid';

interface TraderCardProps {
  trader: TraderProfile;
  variant?: 'ranking' | 'competitor';
}

export function TraderCard({ trader, variant = 'ranking' }: TraderCardProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Titan':
        return 'text-purple-400 bg-purple-900';
      case 'Gold':
        return 'text-yellow-400 bg-yellow-900';
      case 'Silver':
        return 'text-gray-300 bg-gray-700';
      default:
        return 'text-orange-400 bg-orange-900';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-bold text-white">{trader.nickname}</h3>
            <span className={`px-2 py-1 rounded text-xs font-semibold ${getTierColor(trader.tier)}`}>
              {trader.tier}
            </span>
          </div>
          <p className="text-sm text-gray-400 font-mono">
            {trader.traderAddress.slice(0, 8)}...{trader.traderAddress.slice(-6)}
          </p>
        </div>
        <div className="bg-purple-900 p-2 rounded-lg">
          <TrophyIcon className="h-6 w-6 text-purple-400" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">Win Rate</p>
          <p className="text-lg font-bold text-green-400">{trader.winRate}%</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">Total PnL</p>
          <p className={`text-lg font-bold ${trader.totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trader.totalPnL >= 0 ? '+' : ''}{trader.totalPnL.toFixed(2)} MON
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-1 text-gray-400">
          <ChartBarIcon className="h-4 w-4" />
          <span>{trader.competitionsEntered} Entered</span>
        </div>
        <div className="flex items-center space-x-1 text-purple-400">
          <FireIcon className="h-4 w-4" />
          <span>{trader.competitionsWon} Won</span>
        </div>
      </div>
    </div>
  );
}
