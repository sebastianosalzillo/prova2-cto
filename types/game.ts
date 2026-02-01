export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Rotation {
  x: number;
  y: number;
  z: number;
}

export type DevilFruitType = 
  | 'gomu-gomu' // Rubber (Luffy)
  | 'mera-mera' // Fire (Ace)
  | 'hie-hie' // Ice (Aokiji)
  | 'pika-pika' // Light (Kizaru)
  | 'magu-magu' // Magma (Akainu)
  | 'goro-goro' // Lightning (Enel)
  | 'yami-yami' // Darkness (Blackbeard)
  | 'ope-ope' // Surgery (Law)
  | 'none';

export interface DevilFruitPower {
  type: DevilFruitType;
  level: number;
  abilities: string[];
  specialMove: string;
}

export interface PlayerStats {
  health: number;
  maxHealth: number;
  stamina: number;
  maxStamina: number;
  attack: number;
  defense: number;
  speed: number;
  level: number;
  experience: number;
  experienceToNextLevel: number;
  bounty: number;
}

export interface Player {
  id: string;
  name: string;
  position: Position;
  rotation: Rotation;
  stats: PlayerStats;
  devilFruit: DevilFruitPower;
  crew: string;
  model: string;
  color: string;
  isAttacking: boolean;
  isMoving: boolean;
  animation: string;
  targetId?: string;
}

export interface Enemy {
  id: string;
  type: 'marine' | 'pirate' | 'seaking' | 'boss';
  name: string;
  position: Position;
  rotation: Rotation;
  stats: PlayerStats;
  isHostile: boolean;
  model: string;
  color: string;
  isAttacking: boolean;
  targetId?: string;
  bountyReward: number;
}

export interface Island {
  id: string;
  name: string;
  position: Position;
  size: number;
  type: 'starting' | 'town' | 'wilderness' | 'dungeon' | 'grandline';
  enemies: Enemy[];
  npcs: NPC[];
}

export interface NPC {
  id: string;
  name: string;
  position: Position;
  type: 'merchant' | 'questgiver' | 'trainer';
  dialogue: string[];
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  rewards: {
    experience: number;
    bounty: number;
    items?: string[];
  };
  completed: boolean;
}

export interface GameState {
  player: Player;
  players: Map<string, Player>;
  enemies: Map<string, Enemy>;
  currentIsland: string;
  islands: Island[];
  quests: Quest[];
  inventory: string[];
  isInCombat: boolean;
  chatMessages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  playerId: string;
  playerName: string;
  message: string;
  timestamp: number;
  type: 'general' | 'crew' | 'system';
}

export interface AttackData {
  attackerId: string;
  targetId: string;
  damage: number;
  abilityUsed?: string;
  position: Position;
}
