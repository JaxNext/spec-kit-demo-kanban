#!/bin/bash

# Kill any existing background processes on exit
trap "exit" INT TERM
trap "kill 0" EXIT

echo "🚀 Starting Taskify Core Development Environment..."

# 1. Start Prisma Dev server in the background
# We use & to run it in the background
echo "📦 Starting Prisma Dev Database..."
npx prisma dev &

# 2. Give it a few seconds to initialize
sleep 5

# 3. Start Next.js application
echo "💻 Starting Next.js App..."
pnpm dev
