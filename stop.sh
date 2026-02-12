#!/bin/bash
# Stop Mission Control servers

echo "🛑 Stopping Mission Control..."

cd "$(dirname "$0")"

# Kill processes by PID if files exist
if [ -f .vite.pid ]; then
    kill $(cat .vite.pid) 2>/dev/null || true
    rm .vite.pid
fi

if [ -f .convex.pid ]; then
    kill $(cat .convex.pid) 2>/dev/null || true
    rm .convex.pid
fi

# Fallback: kill by port
lsof -ti:5173 | xargs kill -9 2>/dev/null || true
lsof -ti:3210 | xargs kill -9 2>/dev/null || true

echo "✅ Mission Control stopped"
