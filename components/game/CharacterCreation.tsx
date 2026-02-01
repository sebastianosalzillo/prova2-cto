'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { DevilFruitType } from '@/types/game';

interface CharacterCreationProps {
  onComplete: () => void;
}

const devilFruits: { type: DevilFruitType; name: string; description: string; color: string }[] = [
  { type: 'none', name: 'No Devil Fruit', description: 'Rely on pure combat skills and Haki', color: '#808080' },
  { type: 'gomu-gomu', name: 'Gomu Gomu no Mi', description: 'Rubber powers like Luffy', color: '#ff6b6b' },
  { type: 'mera-mera', name: 'Mera Mera no Mi', description: 'Fire powers like Ace', color: '#ff4500' },
  { type: 'hie-hie', name: 'Hie Hie no Mi', description: 'Ice powers like Aokiji', color: '#00bfff' },
  { type: 'pika-pika', name: 'Pika Pika no Mi', description: 'Light powers like Kizaru', color: '#ffff00' },
  { type: 'magu-magu', name: 'Magu Magu no Mi', description: 'Magma powers like Akainu', color: '#dc143c' },
  { type: 'goro-goro', name: 'Goro Goro no Mi', description: 'Lightning powers like Enel', color: '#ffd700' },
  { type: 'yami-yami', name: 'Yami Yami no Mi', description: 'Darkness powers like Blackbeard', color: '#1a1a1a' },
  { type: 'ope-ope', name: 'Ope Ope no Mi', description: 'Surgery powers like Law', color: '#4b0082' },
];

const characterColors = [
  { name: 'Red', value: '#ff0000' },
  { name: 'Blue', value: '#0000ff' },
  { name: 'Green', value: '#00ff00' },
  { name: 'Yellow', value: '#ffff00' },
  { name: 'Purple', value: '#800080' },
  { name: 'Orange', value: '#ff8800' },
  { name: 'Pink', value: '#ff69b4' },
  { name: 'Cyan', value: '#00ffff' },
];

export default function CharacterCreation({ onComplete }: CharacterCreationProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedFruit, setSelectedFruit] = useState<DevilFruitType>('none');
  const [selectedColor, setSelectedColor] = useState('#ff0000');
  const [crewName, setCrewName] = useState('Straw Hat Pirates');

  const updatePlayer = useGameStore((state) => state.updatePlayer);
  const setDevilFruit = useGameStore((state) => state.setDevilFruit);

  const handleComplete = () => {
    updatePlayer({
      name,
      color: selectedColor,
      crew: crewName,
    });
    setDevilFruit(selectedFruit);
    onComplete();
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 text-9xl">🏴‍☠️</div>
        <div className="absolute bottom-20 right-10 text-9xl">⚓</div>
        <div className="absolute top-40 right-20 text-6xl">🌊</div>
        <div className="absolute bottom-40 left-20 text-6xl">⛵</div>
      </div>

      <div className="bg-white bg-opacity-95 rounded-3xl shadow-2xl p-8 max-w-4xl w-full mx-4 relative z-10">
        <h1 className="text-5xl font-bold text-center mb-2 bg-gradient-to-r from-orange-500 to-red-600 text-transparent bg-clip-text">
          One Piece MMORPG
        </h1>
        <p className="text-center text-gray-600 mb-8 text-lg">
          Begin your journey to become the Pirate King!
        </p>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Choose Your Identity</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pirate Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your pirate name..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                maxLength={20}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crew Name
              </label>
              <input
                type="text"
                value={crewName}
                onChange={(e) => setCrewName(e.target.value)}
                placeholder="Enter your crew name..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                maxLength={30}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Character Color
              </label>
              <div className="grid grid-cols-4 gap-3">
                {characterColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`p-4 rounded-lg border-4 transition-all ${
                      selectedColor === color.value
                        ? 'border-gray-800 scale-110'
                        : 'border-gray-300 hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: color.value }}
                  >
                    <span className="text-white font-bold text-shadow">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-bold text-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              Next: Choose Devil Fruit
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Choose Your Devil Fruit</h2>
            <p className="text-gray-600 mb-4">
              Select a Devil Fruit to gain incredible powers, or go without to master combat skills!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {devilFruits.map((fruit) => (
                <button
                  key={fruit.type}
                  onClick={() => setSelectedFruit(fruit.type)}
                  className={`p-4 rounded-lg border-4 text-left transition-all ${
                    selectedFruit === fruit.type
                      ? 'border-gray-800 shadow-xl scale-105'
                      : 'border-gray-300 hover:border-gray-500'
                  }`}
                  style={{
                    backgroundColor: fruit.color + '20',
                    borderColor: selectedFruit === fruit.type ? fruit.color : undefined,
                  }}
                >
                  <h3 className="font-bold text-lg mb-1" style={{ color: fruit.color }}>
                    {fruit.name}
                  </h3>
                  <p className="text-sm text-gray-700">{fruit.description}</p>
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 bg-gray-300 text-gray-800 rounded-lg font-bold text-xl hover:bg-gray-400 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-bold text-xl hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105"
              >
                Start Adventure! 🏴‍☠️
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
