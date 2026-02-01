#!/bin/bash

echo "🏴‍☠️ Starting One Piece MMORPG..."
echo ""

# Check if server dependencies are installed
if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing server dependencies..."
    cd server && npm install && cd ..
fi

# Start the game server in the background
echo "🎮 Starting game server on port 3001..."
cd server && npm start &
SERVER_PID=$!
cd ..

# Wait a bit for server to start
sleep 3

# Start the Next.js client
echo "🌐 Starting web client on port 3000..."
echo ""
echo "✨ Game will be available at: http://localhost:3000"
echo "🎯 Game server running at: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both server and client"
echo ""

npm run dev

# When npm run dev is stopped, also stop the server
kill $SERVER_PID
