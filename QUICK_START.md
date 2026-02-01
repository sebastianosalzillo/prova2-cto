# 🚀 Quick Start Guide

Get your One Piece MMORPG running in minutes!

## ⚡ Fast Setup

### Option 1: Automatic (Recommended)
```bash
./start-game.sh
```

That's it! The script will:
1. Install server dependencies if needed
2. Start the game server on port 3001
3. Start the web client on port 3000

Open your browser to: **http://localhost:3000**

### Option 2: Manual
```bash
# Terminal 1 - Start Game Server
cd server
npm install  # first time only
npm start

# Terminal 2 - Start Web Client
npm run dev
```

## 🎮 How to Play

1. **Create Character**: Choose name, color, and Devil Fruit
2. **Move**: Use WASD or Arrow keys
3. **Jump**: Press Space
4. **Attack**: Press J or Click
5. **Abilities**: Press 1 and 2
6. **Special Move**: Press Q
7. **Chat**: Press T
8. **Explore**: Visit different islands!

## 🗺️ Islands

- **Green Island** (spawn): Safe starting area
- **Brown Island** (left): Town with buildings
- **Forest Island** (right): Wilderness with enemies
- **Red Island** (far): Grand Line with bosses

## 🍎 Devil Fruits

Choose one of 8 powers or go without:
- **Gomu Gomu** (Rubber) - Luffy's power
- **Mera Mera** (Fire) - Ace's power
- **Hie Hie** (Ice) - Aokiji's power
- **Pika Pika** (Light) - Kizaru's power
- **Magu Magu** (Magma) - Akainu's power
- **Goro Goro** (Lightning) - Enel's power
- **Yami Yami** (Darkness) - Blackbeard's power
- **Ope Ope** (Surgery) - Law's power

## 👥 Multiplayer

- Open multiple browser windows to test multiplayer
- Chat with other players
- See others fighting in real-time

## 🐛 Troubleshooting

**Game won't start?**
- Make sure Node.js 18+ is installed
- Run `npm install` in both root and server folders

**Can't connect to multiplayer?**
- Server must be running on port 3001
- Check firewall settings

**Performance issues?**
- Close other browser tabs
- Try Chrome or Firefox
- Lower number of enemies if needed

## 📚 More Info

- **Full Guide**: See GAME_GUIDE.md
- **Development**: See CONTRIBUTING.md
- **Deployment**: See DEPLOYMENT.md

## 🎯 Controls Summary

| Key | Action |
|-----|--------|
| W/A/S/D | Move |
| Space | Jump |
| J/Click | Attack |
| 1 | Ability 1 |
| 2 | Ability 2 |
| Q | Special Move |
| T | Chat |
| C | Character Menu |

---

**Ready to become the Pirate King? Start your adventure now! 🏴‍☠️**
