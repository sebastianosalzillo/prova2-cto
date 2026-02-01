'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Enemy as EnemyType } from '@/types/game';
import { Text } from '@react-three/drei';
import { useGameStore } from '@/store/gameStore';
import * as THREE from 'three';

interface EnemyProps {
  enemy: EnemyType;
}

export default function Enemy({ enemy }: EnemyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const player = useGameStore((state) => state.player);
  const updateEnemy = useGameStore((state) => state.updateEnemy);
  const removeEnemy = useGameStore((state) => state.removeEnemy);
  const gainExperience = useGameStore((state) => state.gainExperience);

  useFrame(() => {
    if (!groupRef.current || !enemy.isHostile) return;

    const distance = Math.sqrt(
      Math.pow(player.position.x - enemy.position.x, 2) +
      Math.pow(player.position.z - enemy.position.z, 2)
    );

    if (distance < 15) {
      const direction = new THREE.Vector3(
        player.position.x - enemy.position.x,
        0,
        player.position.z - enemy.position.z
      ).normalize();

      const newX = enemy.position.x + direction.x * 0.03;
      const newZ = enemy.position.z + direction.z * 0.03;

      updateEnemy(enemy.id, {
        position: { ...enemy.position, x: newX, z: newZ },
        targetId: player.id,
      });

      groupRef.current.position.set(newX, enemy.position.y, newZ);
      groupRef.current.lookAt(player.position.x, enemy.position.y, player.position.z);
    }

    if (player.isAttacking && distance < 3) {
      const newHealth = enemy.stats.health - player.stats.attack;
      
      if (newHealth <= 0) {
        removeEnemy(enemy.id);
        gainExperience(enemy.bountyReward);
      } else {
        updateEnemy(enemy.id, {
          stats: { ...enemy.stats, health: newHealth },
        });
      }
    }
  });

  const getEnemyColor = () => {
    switch (enemy.type) {
      case 'marine': return '#0000ff';
      case 'pirate': return '#ff0000';
      case 'seaking': return '#00ff00';
      case 'boss': return '#800080';
      default: return '#808080';
    }
  };

  const getEnemySize = () => {
    switch (enemy.type) {
      case 'seaking': return 2;
      case 'boss': return 3;
      default: return 1;
    }
  };

  const size = getEnemySize();
  const color = getEnemyColor();

  return (
    <group
      ref={groupRef}
      position={[enemy.position.x, enemy.position.y, enemy.position.z]}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.5 * size, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.8 * size, 0]} castShadow>
        <boxGeometry args={[0.6 * size, 0.8 * size, 0.4 * size]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 1.6 * size, 0]} castShadow>
        <sphereGeometry args={[0.3 * size, 16, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      <mesh position={[-0.15 * size, 1.65 * size, 0.25 * size]}>
        <sphereGeometry args={[0.08 * size, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.15 * size, 1.65 * size, 0.25 * size]}>
        <sphereGeometry args={[0.08 * size, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>

      <Text
        position={[0, 2.5 * size, 0]}
        fontSize={0.3 * size}
        color="red"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="black"
      >
        {enemy.name}
      </Text>

      <Text
        position={[0, 2.2 * size, 0]}
        fontSize={0.15 * size}
        color="#ffff00"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        Lv. {enemy.stats.level} | HP: {enemy.stats.health}
      </Text>

      <mesh position={[0, 2.8 * size, 0]}>
        <boxGeometry args={[1 * size, 0.1 * size, 0.05]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[(-0.5 + (enemy.stats.health / enemy.stats.maxHealth) * 0.5) * size, 2.8 * size, 0.03]}>
        <boxGeometry args={[(enemy.stats.health / enemy.stats.maxHealth) * size, 0.08 * size, 0.05]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>

      {enemy.isAttacking && (
        <mesh position={[0, 1 * size, -1 * size]}>
          <sphereGeometry args={[0.5 * size, 16, 16]} />
          <meshStandardMaterial
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={2}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      <pointLight
        position={[0, 1, 0]}
        intensity={0.5 * size}
        distance={5 * size}
        color={color}
      />
    </group>
  );
}
