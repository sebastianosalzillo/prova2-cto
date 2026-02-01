import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-700 to-orange-500 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-9xl animate-bounce">🏴‍☠️</div>
        <div className="absolute top-20 right-20 text-9xl animate-bounce delay-100">⚓</div>
        <div className="absolute bottom-20 left-20 text-9xl animate-bounce delay-200">⛵</div>
        <div className="absolute bottom-10 right-10 text-9xl animate-bounce delay-300">🌊</div>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-4xl">
        <h1 className="text-8xl font-black text-white mb-4 drop-shadow-2xl animate-pulse">
          ONE PIECE
        </h1>
        <h2 className="text-5xl font-bold text-yellow-400 drop-shadow-lg">
          MMORPG
        </h2>
        
        <p className="text-2xl text-white font-semibold drop-shadow-lg px-8">
          Embark on an epic adventure across the Grand Line!
          <br />
          Fight enemies, collect Devil Fruits, and become the Pirate King!
        </p>

        <div className="flex flex-col gap-4 mt-12">
          <Link
            href="/game"
            className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white text-3xl font-bold py-6 px-12 rounded-2xl transform hover:scale-110 transition-all duration-300 shadow-2xl"
          >
            🎮 START ADVENTURE 🎮
          </Link>
          
          <div className="bg-black bg-opacity-50 text-white p-6 rounded-xl backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">⚔️ Game Features ⚔️</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-2xl">🌊</span>
                  <span>Explore multiple islands</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">👥</span>
                  <span>Multiplayer online world</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <span>8 unique Devil Fruits</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">⚔️</span>
                  <span>Real-time combat system</span>
                </p>
              </div>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-2xl">👹</span>
                  <span>Fight Marines & Pirates</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  <span>Quests & missions</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  <span>Level up system</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  <span>Earn bounty rewards</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-400 bg-opacity-90 text-black p-4 rounded-xl font-bold text-lg">
            🎮 Controls: WASD to move • Space to jump • J to attack • 1-2 for abilities • Q for special move
          </div>
        </div>

        <div className="mt-8 text-white text-sm opacity-75">
          <p>© 2024 One Piece MMORPG - Fan Game inspired by Eiichiro Oda&apos;s masterpiece</p>
        </div>
      </div>
    </div>
  );
}
