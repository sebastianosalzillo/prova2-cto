'use client';

import { useState, useRef, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { socketManager } from '@/lib/socketManager';

export default function UI() {
  const player = useGameStore((state) => state.player);
  const chatMessages = useGameStore((state) => state.chatMessages);
  const quests = useGameStore((state) => state.quests);
  const isInCombat = useGameStore((state) => state.isInCombat);
  const addChatMessage = useGameStore((state) => state.addChatMessage);

  const [chatOpen, setChatOpen] = useState(false);
  const [questsOpen, setQuestsOpen] = useState(false);
  const [characterOpen, setCharacterOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    socketManager.emitChatMessage(chatInput);
    
    addChatMessage({
      id: Math.random().toString(36),
      playerId: player.id,
      playerName: player.name,
      message: chatInput,
      timestamp: Date.now(),
      type: 'general',
    });

    setChatInput('');
  };

  const healthPercent = (player.stats.health / player.stats.maxHealth) * 100;
  const staminaPercent = (player.stats.stamina / player.stats.maxStamina) * 100;
  const expPercent = (player.stats.experience / player.stats.experienceToNextLevel) * 100;

  return (
    <>
      <div className="absolute top-4 left-4 space-y-2">
        <div className="bg-black bg-opacity-70 text-white p-4 rounded-lg min-w-64">
          <h2 className="text-2xl font-bold mb-2">{player.name}</h2>
          <p className="text-sm text-gray-300 mb-3">{player.crew}</p>
          
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>HP</span>
                <span>{player.stats.health}/{player.stats.maxHealth}</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
                  style={{ width: `${healthPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Stamina</span>
                <span>{player.stats.stamina}/{player.stats.maxStamina}</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-600 to-green-400 transition-all duration-300"
                  style={{ width: `${staminaPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Level {player.stats.level}</span>
                <span>{player.stats.experience}/{player.stats.experienceToNextLevel} XP</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
                  style={{ width: `${expPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-600 text-xs space-y-1">
            <div className="flex justify-between">
              <span>Bounty:</span>
              <span className="text-yellow-400 font-bold">⭐ {player.stats.bounty.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Attack:</span>
              <span>{player.stats.attack}</span>
            </div>
            <div className="flex justify-between">
              <span>Defense:</span>
              <span>{player.stats.defense}</span>
            </div>
          </div>
        </div>

        {player.devilFruit.type !== 'none' && (
          <div className="bg-gradient-to-br from-purple-900 to-purple-700 text-white p-3 rounded-lg">
            <h3 className="font-bold text-sm mb-2">Devil Fruit Power</h3>
            <p className="text-xs text-purple-200 mb-2">{getDevilFruitName(player.devilFruit.type)}</p>
            <div className="space-y-1 text-xs">
              {player.devilFruit.abilities.map((ability, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="bg-purple-500 px-2 py-0.5 rounded">{i + 1}</span>
                  <span>{ability}</span>
                </div>
              ))}
              {player.devilFruit.specialMove && (
                <div className="flex items-center gap-2 text-yellow-300">
                  <span className="bg-yellow-600 px-2 py-0.5 rounded">Q</span>
                  <span>{player.devilFruit.specialMove}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          onClick={() => setCharacterOpen(!characterOpen)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold transition-all"
        >
          Character (C)
        </button>
        <button
          onClick={() => setQuestsOpen(!questsOpen)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-bold transition-all"
        >
          Quests (Q) {quests.filter(q => !q.completed).length > 0 && `(${quests.filter(q => !q.completed).length})`}
        </button>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold transition-all"
        >
          Chat (T)
        </button>
      </div>

      {questsOpen && (
        <div className="absolute top-20 right-4 bg-black bg-opacity-90 text-white p-4 rounded-lg w-96 max-h-96 overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Active Quests</h2>
          {quests.length === 0 ? (
            <p className="text-gray-400">No active quests. Explore and talk to NPCs!</p>
          ) : (
            <div className="space-y-3">
              {quests.map((quest) => (
                <div
                  key={quest.id}
                  className={`p-3 rounded-lg ${
                    quest.completed ? 'bg-green-900' : 'bg-gray-800'
                  }`}
                >
                  <h3 className="font-bold mb-1">{quest.title}</h3>
                  <p className="text-sm text-gray-300 mb-2">{quest.description}</p>
                  <div className="text-xs space-y-1">
                    {quest.objectives.map((obj, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span>{quest.completed ? '✓' : '○'}</span>
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-700 text-xs text-yellow-400">
                    Reward: {quest.rewards.experience} XP, {quest.rewards.bounty} Bounty
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {chatOpen && (
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-90 text-white p-4 rounded-lg w-96">
          <h2 className="text-xl font-bold mb-2">Chat</h2>
          <div className="h-48 overflow-y-auto mb-2 space-y-1 text-sm">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-1 rounded ${
                  msg.type === 'system'
                    ? 'text-yellow-400 italic'
                    : msg.playerId === player.id
                    ? 'text-green-400'
                    : 'text-white'
                }`}
              >
                <span className="font-bold">{msg.playerName}:</span> {msg.message}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={100}
            />
            <button
              onClick={handleSendMessage}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-all"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white px-6 py-3 rounded-lg">
        <div className="flex gap-4 text-sm">
          <span>WASD/Arrows: Move</span>
          <span>Space: Jump</span>
          <span>J/Click: Attack</span>
          <span>1-2: Abilities</span>
          <span>Q: Special</span>
        </div>
      </div>

      {isInCombat && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="text-6xl font-bold text-red-600 animate-pulse">
            ⚔️ COMBAT ⚔️
          </div>
        </div>
      )}
    </>
  );
}

function getDevilFruitName(type: string): string {
  const names: Record<string, string> = {
    'gomu-gomu': 'Gomu Gomu no Mi (Rubber)',
    'mera-mera': 'Mera Mera no Mi (Fire)',
    'hie-hie': 'Hie Hie no Mi (Ice)',
    'pika-pika': 'Pika Pika no Mi (Light)',
    'magu-magu': 'Magu Magu no Mi (Magma)',
    'goro-goro': 'Goro Goro no Mi (Lightning)',
    'yami-yami': 'Yami Yami no Mi (Darkness)',
    'ope-ope': 'Ope Ope no Mi (Surgery)',
  };
  return names[type] || 'Unknown';
}
