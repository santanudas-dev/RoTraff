#!/usr/bin/env bash
set -euo pipefail

echo "Smart Traffic Platform — local setup"

if ! command -v pnpm &> /dev/null; then
  echo "pnpm is required. Install it first: https://pnpm.io/installation"
  exit 1
fi

if ! command -v docker &> /dev/null; then
  echo "Docker is required. Install it first: https://docs.docker.com/get-docker/"
  exit 1
fi

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example — fill in Supabase, Google OAuth, and Gemini keys before running auth-dependent features."
fi

echo "Installing dependencies..."
pnpm install

echo "Starting Postgres and Redis..."
docker compose -f docker/docker-compose.yml up -d postgres redis

echo "Waiting for Postgres to be ready..."
until docker compose -f docker/docker-compose.yml exec -T postgres pg_isready -U smarttraffic &> /dev/null; do
  sleep 1
done

echo "Generating Prisma client and running migrations..."
cd apps/api
pnpm prisma:generate
pnpm prisma:migrate
cd ../..

echo "Setup complete. Run 'pnpm dev' to start the API and web app."
