import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const players = new Map();
const enemies = new Map();

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.on('player:join', (data) => {
    const player = {
      id: data.id,
      name: data.name,
      socketId: socket.id,
      position: { x: 0, y: 1, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    };

    players.set(socket.id, player);

    socket.broadcast.emit('player:joined', player);

    Array.from(players.values())
      .filter((p) => p.socketId !== socket.id)
      .forEach((p) => {
        socket.emit('player:joined', p);
      });

    console.log(`Player ${data.name} joined. Total players: ${players.size}`);
  });

  socket.on('player:move', (data) => {
    const player = players.get(socket.id);
    if (player) {
      player.position = data.position;
      player.rotation = data.rotation;

      socket.broadcast.emit('player:moved', {
        playerId: player.id,
        position: data.position,
        rotation: data.rotation,
      });
    }
  });

  socket.on('player:attack', (attackData) => {
    socket.broadcast.emit('player:attacked', attackData);

    if (attackData.targetId && attackData.targetId !== 'nearest-enemy') {
      const targetSocket = Array.from(players.values()).find(
        (p) => p.id === attackData.targetId
      )?.socketId;
      
      if (targetSocket) {
        io.to(targetSocket).emit('player:damaged', {
          damage: attackData.damage,
          attackerId: attackData.attackerId,
        });
      }
    }
  });

  socket.on('chat:message', (data) => {
    const player = players.get(socket.id);
    if (player) {
      const message = {
        id: Math.random().toString(36),
        playerId: player.id,
        playerName: player.name,
        message: data.message,
        timestamp: Date.now(),
        type: data.type || 'general',
      };

      io.emit('chat:message', message);
    }
  });

  socket.on('enemy:defeated', (enemyId) => {
    enemies.delete(enemyId);
    io.emit('enemy:defeated', enemyId);
  });

  socket.on('disconnect', () => {
    const player = players.get(socket.id);
    if (player) {
      console.log(`Player ${player.name} disconnected`);
      players.delete(socket.id);
      io.emit('player:left', player.id);
    }
  });
});

setInterval(() => {
  if (Math.random() > 0.7 && enemies.size < 20) {
    const enemy = {
      id: `enemy-${Date.now()}-${Math.random()}`,
      type: Math.random() > 0.5 ? 'marine' : 'pirate',
      position: {
        x: (Math.random() - 0.5) * 200,
        y: 1,
        z: (Math.random() - 0.5) * 200,
      },
      level: Math.floor(Math.random() * 5) + 1,
    };

    enemies.set(enemy.id, enemy);
    io.emit('enemy:spawned', enemy);
  }
}, 5000);

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Game server running on port ${PORT}`);
  console.log('Waiting for players to connect...');
});
