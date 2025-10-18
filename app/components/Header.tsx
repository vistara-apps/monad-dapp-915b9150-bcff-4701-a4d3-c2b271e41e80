'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { TrophyIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-600 p-2 rounded-lg">
              <TrophyIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Trader's Royale</h1>
              <p className="text-sm text-gray-400">Competitive Trading Arena</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-md"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                  <p className="text-sm text-gray-400">Connected</p>
                  <p className="text-sm font-mono text-white">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
