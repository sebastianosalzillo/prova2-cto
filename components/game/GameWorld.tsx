'use client';

import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Sky, KeyboardControls } from '@react-three/drei';
import { useGameStore } from '@/store/gameStore';
import { socketManager } from '@/lib/socketManager';
import Scene from './Scene';
import PlayerController from './PlayerController';
import UI from './UI';
import CharacterCreation from './CharacterCreation';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'attack', keys: ['KeyJ', 'Mouse0'] },
  { name: 'ability1', keys: ['Digit1'] },
  { name: 'ability2', keys: ['Digit2'] },
  { name: 'special', keys: ['KeyQ'] },
];

export default function GameWorld() {
  const [characterCreated, setCharacterCreated] = useState(false);
  const player = useGameStore((state) => state.player);
  const setPlayer = useGameStore((state) => state.setPlayer);
  const addPlayer = useGameStore((state) => state.addPlayer);
  const removePlayer = useGameStore((state) => state.removePlayer);
  const updateOtherPlayer = useGameStore((state) => state.updateOtherPlayer);
  const addChatMessage = useGameStore((state) => state.addChatMessage);

  useEffect(() => {
    if (!characterCreated) return;

    const playerId = Math.random().toString(36).substring(7);
    const currentPlayer = { ...player, id: playerId };
    setPlayer(currentPlayer);

    socketManager.connect(playerId, player.name);

    socketManager.onPlayerJoined((newPlayer) => {
      addPlayer(newPlayer);
      addChatMessage({
        id: Math.random().toString(36),
        playerId: newPlayer.id,
        playerName: newPlayer.name,
        message: `${newPlayer.name} has joined the adventure!`,
        timestamp: Date.now(),
        type: 'system',
      });
    });

    socketManager.onPlayerLeft((playerId) => {
      removePlayer(playerId);
    });

    socketManager.onPlayerMoved((data) => {
      updateOtherPlayer(data.playerId, {
        position: data.position,
        rotation: data.rotation,
        isMoving: true,
      });
    });

    socketManager.onChatMessage((message) => {
      addChatMessage(message);
    });

    return () => {
      socketManager.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [characterCreated]);

  if (!characterCreated) {
    return <CharacterCreation onComplete={() => setCharacterCreated(true)} />;
  }

  return (
    <div className="w-full h-screen relative">
      <KeyboardControls map={keyboardMap}>
        <Canvas
          shadows
          camera={{ position: [0, 5, 10], fov: 75 }}
          gl={{ antialias: true }}
        >
          <Sky sunPosition={[100, 20, 100]} />
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[50, 50, 25]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <Physics gravity={[0, -30, 0]}>
            <Scene />
            <PlayerController />
          </Physics>
        </Canvas>
      </KeyboardControls>
      <UI />
    </div>
  );
}
