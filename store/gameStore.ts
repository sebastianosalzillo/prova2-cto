import { create } from 'zustand';
import { Player, Enemy, GameState, ChatMessage, Island, Quest, DevilFruitType, DevilFruitPower } from '@/types/game';

interface GameStore extends GameState {
  setPlayer: (player: Player) => void;
  updatePlayer: (updates: Partial<Player>) => void;
  updatePlayerPosition: (x: number, y: number, z: number) => void;
  updatePlayerRotation: (x: number, y: number, z: number) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (playerId: string) => void;
  updateOtherPlayer: (playerId: string, updates: Partial<Player>) => void;
  addEnemy: (enemy: Enemy) => void;
  removeEnemy: (enemyId: string) => void;
  updateEnemy: (enemyId: string, updates: Partial<Enemy>) => void;
  takeDamage: (damage: number) => void;
  heal: (amount: number) => void;
  gainExperience: (amount: number) => void;
  setDevilFruit: (type: DevilFruitType) => void;
  addChatMessage: (message: ChatMessage) => void;
  setIsInCombat: (inCombat: boolean) => void;
  addQuest: (quest: Quest) => void;
  completeQuest: (questId: string) => void;
}

const STARTING_ISLAND: Island = {
  id: 'dawn-island',
  name: 'Dawn Island',
  position: { x: 0, y: 0, z: 0 },
  size: 100,
  type: 'starting',
  enemies: [],
  npcs: [
    {
      id: 'npc-shanks',
      name: 'Shanks',
      position: { x: 10, y: 1, z: 10 },
      type: 'questgiver',
      dialogue: ['Welcome to the Grand Line!', 'Are you ready to become a pirate?'],
    },
  ],
};

export const useGameStore = create<GameStore>((set) => ({
  player: {
    id: '',
    name: '',
    position: { x: 0, y: 1, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    stats: {
      health: 100,
      maxHealth: 100,
      stamina: 100,
      maxStamina: 100,
      attack: 10,
      defense: 5,
      speed: 5,
      level: 1,
      experience: 0,
      experienceToNextLevel: 100,
      bounty: 0,
    },
    devilFruit: {
      type: 'none',
      level: 0,
      abilities: [],
      specialMove: '',
    },
    crew: 'Straw Hat Pirates',
    model: 'player',
    color: '#ff0000',
    isAttacking: false,
    isMoving: false,
    animation: 'idle',
  },
  players: new Map(),
  enemies: new Map(),
  currentIsland: 'dawn-island',
  islands: [STARTING_ISLAND],
  quests: [],
  inventory: [],
  isInCombat: false,
  chatMessages: [],

  setPlayer: (player) => set({ player }),

  updatePlayer: (updates) =>
    set((state) => ({
      player: { ...state.player, ...updates },
    })),

  updatePlayerPosition: (x, y, z) =>
    set((state) => ({
      player: {
        ...state.player,
        position: { x, y, z },
        isMoving: true,
      },
    })),

  updatePlayerRotation: (x, y, z) =>
    set((state) => ({
      player: {
        ...state.player,
        rotation: { x, y, z },
      },
    })),

  addPlayer: (player) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      newPlayers.set(player.id, player);
      return { players: newPlayers };
    }),

  removePlayer: (playerId) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      newPlayers.delete(playerId);
      return { players: newPlayers };
    }),

  updateOtherPlayer: (playerId, updates) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      const player = newPlayers.get(playerId);
      if (player) {
        newPlayers.set(playerId, { ...player, ...updates });
      }
      return { players: newPlayers };
    }),

  addEnemy: (enemy) =>
    set((state) => {
      const newEnemies = new Map(state.enemies);
      newEnemies.set(enemy.id, enemy);
      return { enemies: newEnemies };
    }),

  removeEnemy: (enemyId) =>
    set((state) => {
      const newEnemies = new Map(state.enemies);
      newEnemies.delete(enemyId);
      return { enemies: newEnemies };
    }),

  updateEnemy: (enemyId, updates) =>
    set((state) => {
      const newEnemies = new Map(state.enemies);
      const enemy = newEnemies.get(enemyId);
      if (enemy) {
        newEnemies.set(enemyId, { ...enemy, ...updates });
      }
      return { enemies: newEnemies };
    }),

  takeDamage: (damage) =>
    set((state) => {
      const newHealth = Math.max(0, state.player.stats.health - damage);
      return {
        player: {
          ...state.player,
          stats: {
            ...state.player.stats,
            health: newHealth,
          },
        },
      };
    }),

  heal: (amount) =>
    set((state) => {
      const newHealth = Math.min(
        state.player.stats.maxHealth,
        state.player.stats.health + amount
      );
      return {
        player: {
          ...state.player,
          stats: {
            ...state.player.stats,
            health: newHealth,
          },
        },
      };
    }),

  gainExperience: (amount) =>
    set((state) => {
      const newExp = state.player.stats.experience + amount;
      let newLevel = state.player.stats.level;
      let expToNext = state.player.stats.experienceToNextLevel;
      let remainingExp = newExp;

      while (remainingExp >= expToNext) {
        remainingExp -= expToNext;
        newLevel++;
        expToNext = Math.floor(expToNext * 1.5);
      }

      return {
        player: {
          ...state.player,
          stats: {
            ...state.player.stats,
            level: newLevel,
            experience: remainingExp,
            experienceToNextLevel: expToNext,
            maxHealth: 100 + (newLevel - 1) * 20,
            attack: 10 + (newLevel - 1) * 2,
            defense: 5 + (newLevel - 1) * 1,
          },
        },
      };
    }),

  setDevilFruit: (type) =>
    set((state) => {
      const devilFruits: Record<DevilFruitType, DevilFruitPower> = {
        'gomu-gomu': {
          type: 'gomu-gomu' as const,
          level: 1,
          abilities: ['Gomu Gomu no Pistol', 'Gomu Gomu no Bazooka'],
          specialMove: 'Gear Second',
        },
        'mera-mera': {
          type: 'mera-mera' as const,
          level: 1,
          abilities: ['Fire Fist', 'Flame Pillar'],
          specialMove: 'Fire Emperor',
        },
        'hie-hie': {
          type: 'hie-hie' as const,
          level: 1,
          abilities: ['Ice Saber', 'Ice Age'],
          specialMove: 'Frozen Time',
        },
        'pika-pika': {
          type: 'pika-pika' as const,
          level: 1,
          abilities: ['Light Speed Kick', 'Light Beam'],
          specialMove: 'Yasakani no Magatama',
        },
        'magu-magu': {
          type: 'magu-magu' as const,
          level: 1,
          abilities: ['Magma Fist', 'Meteor Volcano'],
          specialMove: 'Great Eruption',
        },
        'goro-goro': {
          type: 'goro-goro' as const,
          level: 1,
          abilities: ['Thunder Strike', 'Lightning Storm'],
          specialMove: 'Raigo',
        },
        'yami-yami': {
          type: 'yami-yami' as const,
          level: 1,
          abilities: ['Black Hole', 'Liberation'],
          specialMove: 'Kurouzu',
        },
        'ope-ope': {
          type: 'ope-ope' as const,
          level: 1,
          abilities: ['Room', 'Shambles'],
          specialMove: 'Gamma Knife',
        },
        none: {
          type: 'none' as const,
          level: 0,
          abilities: [],
          specialMove: '',
        },
        };

      return {
        player: {
          ...state.player,
          devilFruit: devilFruits[type],
        },
      };
    }),

  addChatMessage: (message) =>
    set((state) => ({
      chatMessages: [...state.chatMessages.slice(-50), message],
    })),

  setIsInCombat: (inCombat) => set({ isInCombat: inCombat }),

  addQuest: (quest) =>
    set((state) => ({
      quests: [...state.quests, quest],
    })),

  completeQuest: (questId) =>
    set((state) => ({
      quests: state.quests.map((q) =>
        q.id === questId ? { ...q, completed: true } : q
      ),
    })),
}));
