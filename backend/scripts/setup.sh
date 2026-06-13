#!/usr/bin/env bash
# First-time setup: env, docker, migrate, generate, install, build

source "$(dirname "$0")/lib/common.sh"

if [[ ! -f .env ]]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

require_docker

echo "=== Docker infrastructure ==="
docker compose up -d postgres redis rabbitmq

echo "Waiting for postgres..."
sleep 5

echo "=== Prisma migrate ==="
$PNPM prisma:deploy

echo "=== Prisma generate ==="
$PNPM prisma:generate

echo "=== pnpm install ==="
$PNPM install

echo "=== Build shared packages ==="
$PNPM --filter @pkg/contracts build
$PNPM --filter @pkg/config build
$PNPM --filter @pkg/common build

echo "=== Build all apps ==="
$PNPM -r run build

echo ""
echo "Setup complete. Run: bash scripts/dev-all.sh"
