#!/usr/bin/env bash
set -e

# ==============================================================
# CampusConnect - Event & Club Management Web Application
# NPTEL / SWAYAM Summer Training Project (ES-453)
# Author: Ansh Rai (Roll: 161154802723)
# ==============================================================

echo "=============================================================="
echo "🎓 Starting CampusConnect Web Application..."
echo "=============================================================="

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

# 1. Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Error: Node.js is not installed. Please install Node.js (v18+) to run this project."
  exit 1
fi

echo "📦 Node version: $(node -v)"

# 2. Check dependencies
if [ ! -d "backend/node_modules" ]; then
  echo "📥 Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "📥 Installing frontend dependencies..."
  cd frontend && npm install && cd ..
fi

# 3. Ensure frontend build exists in backend/public
if [ ! -d "backend/public" ] || [ ! -f "backend/public/index.html" ]; then
  echo "🔨 Compiling React frontend production build..."
  cd frontend && npm run build && cd ..
fi

# 4. Optional: Run database seed if needed
if [ "$1" == "--seed" ]; then
  echo "🌱 Seeding sample college data..."
  cd backend && node src/utils/seedData.js && cd ..
fi

# 5. Start Server
echo ""
echo "🚀 Launching CampusConnect server on http://localhost:5050"
echo "👉 Press Ctrl+C to terminate."
echo "=============================================================="

cd backend && npm start

