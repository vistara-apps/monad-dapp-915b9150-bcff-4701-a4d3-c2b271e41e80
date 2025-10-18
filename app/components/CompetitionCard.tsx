'use client';

import { Competition } from '../types';
import { ClockIcon, UserGroupIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { FireIcon } from '@heroicons/react/24/solid';

interface CompetitionCardProps {
  competition: Competition;
  onEnter?: (competitionId: string) => void;
}

export function CompetitionCard({ competition, onEnter }: CompetitionCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-900 text-green-400';
      case 'Upcoming':
        return 'bg-blue-900 text-blue-400';
      default:
        return 'bg-gray-700 text-gray-400';
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-600 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-bold text-white">{competition.name}</h3>
            {competition.status === 'Active' && (
              <FireIcon className="h-5 w-5 text-red-500 animate-pulse" />
            )}
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(competition.status)}`}>
              {competition.status}
            </span>
            <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-900 text-purple-400">
              {competition.type}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="flex items-center space-x-1 text-gray-400 mb-1">
            <CurrencyDollarIcon className="h-4 w-4" />
            <p className="text-xs">Prize Pool</p>
          </div>
          <p className="text-sm font-bold text-yellow-400">{competition.prizePool} MON</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="flex items-center space-x-1 text-gray-400 mb-1">
            <UserGroupIcon className="h-4 w-4" />
            <p className="text-xs">Traders</p>
          </div>
          <p className="text-sm font-bold text-white">
            {competition.participants}/{competition.maxParticipants}
          </p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="flex items-center space-x-1 text-gray-400 mb-1">
            <ClockIcon className="h-4 w-4" />
            <p className="text-xs">Start</p>
          </div>
          <p className="text-sm font-bold text-white">{formatTime(competition.startTime)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
        <div>
          <p className="text-xs text-gray-400">Entry Fee</p>
          <p className="text-lg font-bold text-white">{competition.entryFee} MON</p>
        </div>
        {competition.status !== 'Completed' && onEnter && (
          <button
            onClick={() => onEnter(competition.competitionId)}
            disabled={competition.status === 'Active'}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              competition.status === 'Active'
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700'
            }`}
          >
            {competition.status === 'Active' ? 'In Progress' : 'Enter Competition'}
          </button>
        )}
      </div>
    </div>
  );
}
