import { io, Socket } from 'socket.io-client';
import { Player, AttackData, ChatMessage } from '@/types/game';

class SocketManager {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect(playerId: string, playerName: string) {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.socket.on('connect', () => {
      console.log('Connected to game server');
      this.reconnectAttempts = 0;
      this.socket?.emit('player:join', { id: playerId, name: playerName });
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from game server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.warn('Max reconnection attempts reached. Running in offline mode.');
      }
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  emitPlayerMove(position: { x: number; y: number; z: number }, rotation: { x: number; y: number; z: number }) {
    if (this.isConnected()) {
      this.socket?.emit('player:move', { position, rotation });
    }
  }

  emitPlayerAttack(attackData: AttackData) {
    if (this.isConnected()) {
      this.socket?.emit('player:attack', attackData);
    }
  }

  emitChatMessage(message: string, type: 'general' | 'crew' = 'general') {
    if (this.isConnected()) {
      this.socket?.emit('chat:message', { message, type });
    }
  }

  onPlayerJoined(callback: (player: Player) => void) {
    this.socket?.on('player:joined', callback);
  }

  onPlayerLeft(callback: (playerId: string) => void) {
    this.socket?.on('player:left', callback);
  }

  onPlayerMoved(callback: (data: { playerId: string; position: { x: number; y: number; z: number }; rotation: { x: number; y: number; z: number } }) => void) {
    this.socket?.on('player:moved', callback);
  }

  onPlayerAttacked(callback: (attackData: AttackData) => void) {
    this.socket?.on('player:attacked', callback);
  }

  onChatMessage(callback: (message: ChatMessage) => void) {
    this.socket?.on('chat:message', callback);
  }

  onEnemySpawned(callback: (enemy: { id: string; type: string; position: { x: number; y: number; z: number }; level: number }) => void) {
    this.socket?.on('enemy:spawned', callback);
  }

  onEnemyDefeated(callback: (enemyId: string) => void) {
    this.socket?.on('enemy:defeated', callback);
  }

  removeAllListeners() {
    this.socket?.removeAllListeners();
  }
}

export const socketManager = new SocketManager();
