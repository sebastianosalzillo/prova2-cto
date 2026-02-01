# 🏴‍☠️ One Piece MMORPG

A complete 3D MMORPG game inspired by One Piece, built with Next.js, Three.js, and Socket.IO.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.0.7-black)
![Three.js](https://img.shields.io/badge/Three.js-0.182.0-green)
![License](https://img.shields.io/badge/license-Fan%20Project-orange)

🎮 **[Quick Start Guide](QUICK_START.md)** | 📖 **[Game Guide](GAME_GUIDE.md)** | 🚀 **[Deployment](DEPLOYMENT.md)** | 🤝 **[Contributing](CONTRIBUTING.md)**

## 🎮 Features

### Core Gameplay
- **3D Open World**: Explore multiple islands across the Grand Line
- **Real-time Multiplayer**: Play with other pirates in real-time using WebSocket
- **Combat System**: Engage in dynamic battles with Marines, Pirates, Sea Kings, and Bosses
- **Devil Fruit Powers**: Choose from 8 unique Devil Fruits with special abilities
- **Character Progression**: Level up, gain experience, and increase your bounty
- **Quest System**: Complete missions to earn rewards
- **Chat System**: Communicate with other players

### Devil Fruits Available
1. **Gomu Gomu no Mi** (Rubber) - Like Luffy
2. **Mera Mera no Mi** (Fire) - Like Ace
3. **Hie Hie no Mi** (Ice) - Like Aokiji
4. **Pika Pika no Mi** (Light) - Like Kizaru
5. **Magu Magu no Mi** (Magma) - Like Akainu
6. **Goro Goro no Mi** (Lightning) - Like Enel
7. **Yami Yami no Mi** (Darkness) - Like Blackbeard
8. **Ope Ope no Mi** (Surgery) - Like Law

### Island Types
- **Starting Island**: Dawn Island - Begin your adventure
- **Town Islands**: Trade and interact with NPCs
- **Wilderness Islands**: Hunt enemies and level up
- **Grand Line Islands**: Face powerful enemies and bosses

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Install server dependencies**:
```bash
cd server
npm install
cd ..
```

### Running the Game

1. **Start the game server** (in one terminal):
```bash
cd server
npm start
```
The game server will run on `http://localhost:3001`

2. **Start the web client** (in another terminal):
```bash
npm run dev
```
The game will be available at `http://localhost:3000`

3. **Open your browser** and navigate to `http://localhost:3000`

## 🎯 Controls

- **WASD / Arrow Keys**: Move your character
- **Space**: Jump
- **J / Left Click**: Basic attack
- **1**: Use first Devil Fruit ability
- **2**: Use second Devil Fruit ability
- **Q**: Special move (Devil Fruit ultimate)
- **T**: Open chat
- **C**: Open character menu
- **Q**: Open quests

## 🏗️ Project Structure

```
├── app/
│   ├── game/           # Game page
│   ├── page.tsx        # Home page
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── components/
│   └── game/
│       ├── GameWorld.tsx           # Main game component
│       ├── CharacterCreation.tsx   # Character creation screen
│       ├── PlayerController.tsx    # Player controls and physics
│       ├── OtherPlayer.tsx         # Other player rendering
│       ├── Enemy.tsx               # Enemy rendering and AI
│       ├── Island.tsx              # Island generation
│       ├── Scene.tsx               # 3D scene setup
│       └── UI.tsx                  # Game UI overlay
├── store/
│   └── gameStore.ts    # Zustand state management
├── lib/
│   └── socketManager.ts # Socket.IO client manager
├── types/
│   └── game.ts         # TypeScript game types
└── server/
    ├── gameServer.js   # Socket.IO game server
    └── package.json    # Server dependencies
```

## 🎨 Technologies Used

- **Next.js 16**: React framework for the web application
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: 3D graphics library
- **@react-three/drei**: Useful helpers for R3F
- **@react-three/cannon**: Physics engine for React Three Fiber
- **Socket.IO**: Real-time multiplayer communication
- **Zustand**: State management
- **Tailwind CSS**: Styling framework
- **TypeScript**: Type-safe development

## 🌊 Game Mechanics

### Combat System
- Basic attacks deal damage based on your attack stat
- Devil Fruit abilities deal bonus damage
- Special moves have longer cooldowns but deal massive damage
- Enemies have different AI behaviors based on their type

### Leveling System
- Defeat enemies to gain experience
- Level up to increase stats (HP, Attack, Defense)
- Higher level enemies give more experience and bounty

### Multiplayer
- See other players in real-time
- Chat with other players
- Synchronized combat and movement
- Player names and levels visible above characters

## 🐛 Known Limitations

- This is a demo/fan game for educational purposes
- Server runs locally (can be deployed for online play)
- No account system (characters are session-based)
- Limited quest content (expandable)

## 🔮 Future Enhancements

- Persistent player accounts and database
- More islands and areas to explore
- Trading system between players
- Crew/Guild system
- PvP arenas
- More Devil Fruits and abilities
- Boss raids with multiple players
- Equipment and inventory system
- Haki system (Observation, Armament, Conqueror's)

## 📝 Credits

Inspired by **One Piece** by Eiichiro Oda

This is a fan-made game created for educational purposes and is not affiliated with or endorsed by Shueisha, Toei Animation, or Eiichiro Oda.

## 📄 License

This project is for educational purposes only. One Piece and all related characters and elements are © & ™ of Eiichiro Oda/Shueisha.

---

**Enjoy your adventure on the Grand Line! 🏴‍☠️⚓🌊**
