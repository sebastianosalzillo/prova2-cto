'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { useSphere } from '@react-three/cannon';
import { useGameStore } from '@/store/gameStore';
import { socketManager } from '@/lib/socketManager';
import * as THREE from 'three';

const MOVE_SPEED = 8;
const JUMP_FORCE = 8;

export default function PlayerController() {
  const player = useGameStore((state) => state.player);
  const updatePlayerPosition = useGameStore((state) => state.updatePlayerPosition);
  const updatePlayer = useGameStore((state) => state.updatePlayer);
  const setIsInCombat = useGameStore((state) => state.setIsInCombat);

  const { camera } = useThree();
  const [, get] = useKeyboardControls();
  
  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [player.position.x, player.position.y, player.position.z],
    args: [0.5],
    material: {
      friction: 0.3,
    },
  }));

  const velocity = useRef([0, 0, 0]);
  const position = useRef([0, 1, 0]);
  const isGrounded = useRef(true);
  const lastAttackTime = useRef(0);
  const lastMoveEmit = useRef(0);

  useEffect(() => {
    const unsubscribeVel = api.velocity.subscribe((v) => (velocity.current = v));
    const unsubscribePos = api.position.subscribe((p) => (position.current = p));
    return () => {
      unsubscribeVel();
      unsubscribePos();
    };
  }, [api]);

  const handleAttack = (abilityUsed: string) => {
    updatePlayer({ isAttacking: true });
    setIsInCombat(true);

    const attackData = {
      attackerId: player.id,
      targetId: 'nearest-enemy',
      damage: player.stats.attack + (abilityUsed !== 'basic' ? player.devilFruit.level * 5 : 0),
      abilityUsed,
      position: player.position,
    };

    socketManager.emitPlayerAttack(attackData);

    setTimeout(() => {
      updatePlayer({ isAttacking: false });
      setIsInCombat(false);
    }, 300);
  };

  useFrame(() => {
    const { forward, backward, left, right, jump, attack, ability1, ability2, special } = get();

    const direction = new THREE.Vector3();
    const frontVector = new THREE.Vector3(0, 0, (backward ? 1 : 0) - (forward ? 1 : 0));
    const sideVector = new THREE.Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(MOVE_SPEED)
      .applyEuler(camera.rotation);

    api.velocity.set(direction.x, velocity.current[1], direction.z);

    if (jump && isGrounded.current) {
      api.velocity.set(velocity.current[0], JUMP_FORCE, velocity.current[2]);
      isGrounded.current = false;
    }

    if (Math.abs(velocity.current[1]) < 0.1 && position.current[1] < 2) {
      isGrounded.current = true;
    }

    const isMoving = forward || backward || left || right;
    if (isMoving !== player.isMoving) {
      updatePlayer({ isMoving });
    }

    const [x, y, z] = position.current;
    updatePlayerPosition(x, y, z);

    camera.position.set(x, y + 5, z + 10);
    camera.lookAt(x, y + 1, z);

    const now = Date.now();
    if (now - lastMoveEmit.current > 50 && socketManager.isConnected()) {
      socketManager.emitPlayerMove(
        { x, y, z },
        { x: camera.rotation.x, y: camera.rotation.y, z: camera.rotation.z }
      );
      lastMoveEmit.current = now;
    }

    if (attack && now - lastAttackTime.current > 500) {
      handleAttack('basic');
      lastAttackTime.current = now;
    }

    if (ability1 && now - lastAttackTime.current > 1000) {
      if (player.devilFruit.abilities[0]) {
        handleAttack(player.devilFruit.abilities[0]);
        lastAttackTime.current = now;
      }
    }

    if (ability2 && now - lastAttackTime.current > 1000) {
      if (player.devilFruit.abilities[1]) {
        handleAttack(player.devilFruit.abilities[1]);
        lastAttackTime.current = now;
      }
    }

    if (special && now - lastAttackTime.current > 5000) {
      if (player.devilFruit.specialMove) {
        handleAttack(player.devilFruit.specialMove);
        lastAttackTime.current = now;
      }
    }
  });

  return (
    <group ref={ref as React.MutableRefObject<THREE.Group>}>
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
        intensity={0.5}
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
