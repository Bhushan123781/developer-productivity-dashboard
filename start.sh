#!/bin/bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "========================================"
echo "  Developer Productivity Dashboard"
echo "========================================"
echo ""

# ── 1. Install Python deps ──────────────────
echo "📦 Installing Python dependencies..."
cd "$ROOT/server"
pip install -r requirements.txt -q

# ── 2. Install Node deps ────────────────────
echo "📦 Installing Node dependencies..."
cd "$ROOT/client"
npm install --silent

# ── 3. Start Flask in background ───────────
echo ""
echo "🚀 Starting Flask backend on http://localhost:5000 ..."
cd "$ROOT/server"
python app.py &
FLASK_PID=$!

# Give Flask a moment to boot
sleep 2

# ── 4. Start Vite dev server ────────────────
echo "⚡ Starting React frontend on http://localhost:3000 ..."
echo ""
echo "  ✅ Open http://localhost:3000 in your browser"
echo "  Press Ctrl+C to stop both servers"
echo ""
cd "$ROOT/client"

# Kill Flask when this script exits
trap "kill $FLASK_PID 2>/dev/null; echo 'Servers stopped.'" EXIT

npm run dev
