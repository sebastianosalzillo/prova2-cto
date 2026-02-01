'use client';

import { useMemo, useEffect } from 'react';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';
import { useGameStore } from '@/store/gameStore';

interface IslandProps {
  position: [number, number, number];
  size: number;
  type: 'starting' | 'town' | 'wilderness' | 'grandline' | 'dungeon';
}

export default function Island({ position, size, type }: IslandProps) {
  const addEnemy = useGameStore((state) => state.addEnemy);

  const [ref] = useBox(() => ({
    type: 'Static',
    position: [position[0], position[1] - 1, position[2]],
    args: [size, 2, size],
  }));

  useEffect(() => {
    if (type === 'wilderness' || type === 'grandline') {
      const enemyCount = type === 'grandline' ? 8 : 5;
      
      for (let i = 0; i < enemyCount; i++) {
        const angle = (Math.PI * 2 * i) / enemyCount;
        const radius = size * 0.3;
        const x = position[0] + Math.cos(angle) * radius;
        const z = position[2] + Math.sin(angle) * radius;

        const enemyType = type === 'grandline' 
          ? (i === 0 ? 'boss' : Math.random() > 0.7 ? 'seaking' : 'pirate')
          : Math.random() > 0.5 ? 'marine' : 'pirate';

        const level = type === 'grandline' ? 5 + i : 1 + i;

        addEnemy({
          id: `enemy-${type}-${i}-${Math.random()}`,
          type: enemyType,
          name: getEnemyName(enemyType, level),
          position: { x, y: 1, z },
          rotation: { x: 0, y: 0, z: 0 },
          stats: {
            health: 50 * level,
            maxHealth: 50 * level,
            stamina: 100,
            maxStamina: 100,
            attack: 5 * level,
            defense: 2 * level,
            speed: 3,
            level,
            experience: 0,
            experienceToNextLevel: 100,
            bounty: 0,
          },
          isHostile: true,
          model: 'enemy',
          color: getEnemyColor(enemyType),
          isAttacking: false,
          bountyReward: 10 * level,
        });
      }
    }
  }, [type, position, size, addEnemy]);

  const getIslandColor = () => {
    switch (type) {
      case 'starting': return '#90EE90';
      case 'town': return '#DEB887';
      case 'wilderness': return '#228B22';
      case 'grandline': return '#8B4513';
      case 'dungeon': return '#696969';
      default: return '#8B4513';
    }
  };

  const geometry = useMemo(() => {
    return new THREE.CylinderGeometry(size / 2, size / 2 - 2, 2, 32);
  }, [size]);

  const trees = useMemo(() => {
    const treeCount = Math.floor(size / 8);
    const generatedTrees = [];
    for (let i = 0; i < treeCount; i++) {
      generatedTrees.push({
        id: i,
        x: (Math.random() - 0.5) * size * 0.7,
        z: (Math.random() - 0.5) * size * 0.7,
        height: 3 + Math.random() * 4,
      });
    }
    return generatedTrees;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <group position={position}>
      <mesh ref={ref as React.MutableRefObject<THREE.Mesh>} receiveShadow castShadow>
        <primitive object={geometry} />
        <meshStandardMaterial color={getIslandColor()} />
      </mesh>

      {type === 'town' && (
        <>
          {[...Array(5)].map((_, i) => {
            const angle = (Math.PI * 2 * i) / 5;
            const radius = size * 0.25;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * radius, 2, Math.sin(angle) * radius]}
                castShadow
              >
                <boxGeometry args={[3, 4, 3]} />
                <meshStandardMaterial color="#8B4513" />
                <mesh position={[0, 2.5, 0]}>
                  <coneGeometry args={[2.5, 2, 4]} />
                  <meshStandardMaterial color="#DC143C" />
                </mesh>
              </mesh>
            );
          })}
        </>
      )}

      {(type === 'starting' || type === 'wilderness' || type === 'grandline') && (
        <>
          {trees.map((tree) => (
            <group key={tree.id} position={[tree.x, 0, tree.z]}>
              <mesh castShadow position={[0, tree.height / 2, 0]}>
                <cylinderGeometry args={[0.3, 0.4, tree.height, 8]} />
                <meshStandardMaterial color="#8B4513" />
              </mesh>
              <mesh position={[0, tree.height + 1, 0]}>
                <sphereGeometry args={[1.5, 8, 8]} />
                <meshStandardMaterial color="#228B22" />
              </mesh>
            </group>
          ))}
        </>
      )}

      {type === 'grandline' && (
        <pointLight
          position={[0, 10, 0]}
          intensity={2}
          distance={size}
          color="#ff0000"
        />
      )}
    </group>
  );
}

function getEnemyName(type: string, level: number): string {
  const names: Record<string, string[]> = {
    marine: ['Marine Soldier', 'Captain', 'Vice Admiral', 'Admiral'],
    pirate: ['Pirate Grunt', 'Pirate Captain', 'Notorious Pirate', 'Yonko Commander'],
    seaking: ['Sea King', 'Giant Sea King', 'Ancient Sea King'],
    boss: ['Warlord', 'Yonko', 'Fleet Admiral', 'Pirate King Candidate'],
  };
  
  const nameList = names[type] || ['Enemy'];
  const index = Math.min(Math.floor(level / 3), nameList.length - 1);
  return `${nameList[index]} (Lv.${level})`;
}

function getEnemyColor(type: string): string {
  const colors: Record<string, string> = {
    marine: '#0000ff',
    pirate: '#ff0000',
    seaking: '#00ff00',
    boss: '#800080',
  };
  return colors[type] || '#808080';
}
