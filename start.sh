#!/bin/bash

# Start script for the mobile app project

echo "🚀 Starting Mobile App Project..."

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if Node.js is installed
if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command_exists python3; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Start the Flask server in the background
echo "🔧 Starting Flask server..."
cd server
source venv/bin/activate
python main.py &
SERVER_PID=$!
cd ..

# Wait a moment for the server to start
sleep 2

# Start the React Native app
echo "📱 Starting React Native app..."
cd client
npm start

# Cleanup function
cleanup() {
    echo "🛑 Stopping server..."
    kill $SERVER_PID 2>/dev/null
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Wait for the server process
wait $SERVER_PID



