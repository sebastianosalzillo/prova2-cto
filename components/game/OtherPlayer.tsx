'use client';

import { useRef } from 'react';
import { Player } from '@/types/game';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface OtherPlayerProps {
  player: Player;
}

export default function OtherPlayer({ player }: OtherPlayerProps) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group
      ref={groupRef}
      position={[player.position.x, player.position.y, player.position.z]}
      rotation={[player.rotation.x, player.rotation.y, player.rotation.z]}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={player.color} />
      </mesh>
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.6, 0.8, 0.4]} />
        <meshStandardMaterial color={player.color} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ffdbac" />
      </mesh>
      <mesh position={[-0.35, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial color={player.color} />
      </mesh>
      <mesh position={[0.35, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial color={player.color} />
      </mesh>
      <mesh position={[-0.2, -0.4, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.9]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      <mesh position={[0.2, -0.4, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.9]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>

      <Text
        position={[0, 2.5, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="black"
      >
        {player.name}
      </Text>

      <Text
        position={[0, 2.2, 0]}
        fontSize={0.15}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        Lv. {player.stats.level}
      </Text>

      {player.devilFruit.type !== 'none' && (
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color={getDevilFruitColor(player.devilFruit.type)}
            emissive={getDevilFruitColor(player.devilFruit.type)}
            emissiveIntensity={0.5}
            transparent
            opacity={0.3}
          />
        </mesh>
      )}

      {player.isAttacking && (
        <mesh position={[0, 1, -1]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial
            color={player.devilFruit.type !== 'none' ? getDevilFruitColor(player.devilFruit.type) : '#ffffff'}
            emissive={player.devilFruit.type !== 'none' ? getDevilFruitColor(player.devilFruit.type) : '#ffffff'}
            emissiveIntensity={2}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      <pointLight
        position={[0, 1, 0]}
        intensity={0.3}
        distance={5}
        color={player.color}
      />
    </group>
  );
}

function getDevilFruitColor(type: string): string {
  const colors: Record<string, string> = {
    'gomu-gomu': '#ff6b6b',
    'mera-mera': '#ff4500',
    'hie-hie': '#00bfff',
    'pika-pika': '#ffff00',
    'magu-magu': '#dc143c',
    'goro-goro': '#ffd700',
    'yami-yami': '#1a1a1a',
    'ope-ope': '#4b0082',
  };
  return colors[type] || '#ffffff';
}
