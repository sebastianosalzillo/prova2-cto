'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePlane } from '@react-three/cannon';
import { useGameStore } from '@/store/gameStore';
import * as THREE from 'three';
import OtherPlayer from './OtherPlayer';
import Enemy from './Enemy';
import Island from './Island';

export default function Scene() {
  const players = useGameStore((state) => state.players);
  const enemies = useGameStore((state) => state.enemies);
  const oceanRef = useRef<THREE.Mesh>(null);

  const [groundRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    material: {
      friction: 0.3,
      restitution: 0.3,
    },
  }));

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (oceanRef.current) {
      oceanRef.current.position.y = Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <>
      <mesh ref={groundRef} receiveShadow>
        <planeGeometry args={[1000, 1000]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0} />
      </mesh>

      <mesh ref={oceanRef} receiveShadow position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1000, 1000, 100, 100]} />
        <meshStandardMaterial
          color="#006994"
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Island position={[0, 0, 0]} size={40} type="starting" />
      <Island position={[100, 0, 50]} size={30} type="wilderness" />
      <Island position={[-80, 0, -60]} size={35} type="town" />
      <Island position={[150, 0, -100]} size={50} type="grandline" />

      {Array.from(players.values()).map((player) => (
        <OtherPlayer key={player.id} player={player} />
      ))}

      {Array.from(enemies.values()).map((enemy) => (
        <Enemy key={enemy.id} enemy={enemy} />
      ))}

      <fog attach="fog" args={['#87CEEB', 50, 300]} />
    </>
  );
}
