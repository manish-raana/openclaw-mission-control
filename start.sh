#!/bin/bash
# Start Mission Control servers

echo "🚀 Starting Mission Control..."

cd "$(dirname "$0")"

# Kill any existing processes on these ports
lsof -ti:5173 | xargs kill -9 2>/dev/null || true
lsof -ti:3210 | xargs kill -9 2>/dev/null || true

# Start Vite in background
echo "Starting frontend (Vite)..."
npx vite > vite.log 2>&1 &
VITE_PID=$!

# Start Convex in background
echo "Starting backend (Convex)..."
npx convex dev > convex.log 2>&1 &
CONVEX_PID=$!

# Save PIDs
echo $VITE_PID > .vite.pid
echo $CONVEX_PID > .convex.pid

sleep 3

echo ""
echo "✅ Mission Control is running!"
echo ""
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://127.0.0.1:3210"
echo ""
echo "   Logs: tail -f vite.log convex.log"
echo "   Stop: ./stop.sh"
echo ""
