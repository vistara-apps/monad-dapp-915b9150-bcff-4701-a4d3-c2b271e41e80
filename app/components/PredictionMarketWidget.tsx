'use client';

import { PredictionMarket } from '../types';
import { ChartBarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

interface PredictionMarketWidgetProps {
  market: PredictionMarket;
  onPlaceBet?: (marketId: string, outcome: string, amount: string) => void;
}

export function PredictionMarketWidget({ market, onPlaceBet }: PredictionMarketWidgetProps) {
  const [selectedOutcome, setSelectedOutcome] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState('');

  const handlePlaceBet = () => {
    if (selectedOutcome && betAmount && onPlaceBet) {
      onPlaceBet(market.marketId, selectedOutcome, betAmount);
      setBetAmount('');
      setSelectedOutcome(null);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-2">{market.predictionTopic}</h3>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded text-xs font-semibold ${
              market.status === 'Open' ? 'bg-green-900 text-green-400' : 'bg-gray-700 text-gray-400'
            }`}>
              {market.status}
            </span>
          </div>
        </div>
        <div className="bg-purple-900 p-2 rounded-lg">
          <ChartBarIcon className="h-6 w-6 text-purple-400" />
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-3 mb-4">
        <div className="flex items-center space-x-2 text-gray-400 mb-1">
          <CurrencyDollarIcon className="h-4 w-4" />
          <p className="text-xs">Total Wagered</p>
        </div>
        <p className="text-xl font-bold text-white">{market.totalWagered} MON</p>
      </div>

      <div className="space-y-2 mb-4">
        {market.outcomes.map((outcome, index) => (
          <button
            key={index}
            onClick={() => setSelectedOutcome(outcome.name)}
            disabled={market.status !== 'Open'}
            className={`w-full p-4 rounded-lg border-2 transition-all ${
              selectedOutcome === outcome.name
                ? 'border-purple-600 bg-purple-900'
                : 'border-gray-700 bg-gray-900 hover:border-gray-600'
            } ${market.status !== 'Open' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{outcome.name}</span>
              <div className="text-right">
                <p className="text-sm font-bold text-purple-400">{outcome.odds.toFixed(2)}x</p>
                <p className="text-xs text-gray-400">{outcome.wagered} MON</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {market.status === 'Open' && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Bet Amount (MON)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-600"
            />
          </div>
          <button
            onClick={handlePlaceBet}
            disabled={!selectedOutcome || !betAmount}
            className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            Place Bet
          </button>
        </div>
      )}
    </div>
  );
}
