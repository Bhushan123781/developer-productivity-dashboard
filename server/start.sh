#!/bin/bash
set -e
echo "🔧 Installing Python dependencies..."
pip install -r requirements.txt

echo "🚀 Starting Flask backend on http://localhost:5000"
python app.py
