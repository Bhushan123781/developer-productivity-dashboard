#!/bin/bash
set -e
echo "📦 Installing npm dependencies..."
npm install

echo "⚡ Starting React dev server on http://localhost:3000"
npm run dev
