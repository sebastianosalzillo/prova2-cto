'use client';

import dynamic from 'next/dynamic';

const GameWorld = dynamic(() => import('@/components/game/GameWorld'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-sky-400 to-blue-600">
      <div className="text-white text-2xl font-bold animate-pulse">
        Loading One Piece MMORPG...
      </div>
    </div>
  ),
});

export default function GamePage() {
  return <GameWorld />;
}
