#!/usr/bin/env bash
# Run Prisma migrate against Postgres inside the Compose network.
# Usage (from backend/): bash scripts/docker-migrate.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -f .env ]]; then
  echo "Missing backend/.env — copy from .env.example first."
  exit 1
fi

# shellcheck disable=SC1091
set -a
# Only load keys we need (avoid breaking on odd values)
source <(grep -E '^(POSTGRES_USER|POSTGRES_PASSWORD)=' .env | sed 's/\r$//')
set +a

USER_NAME="${POSTGRES_USER:-chat}"
PASS="${POSTGRES_PASSWORD:-chat_secret}"

# Default Compose project name = directory name ("backend")
NETWORK="${COMPOSE_NETWORK:-backend_backend-net}"
if ! docker network inspect "$NETWORK" >/dev/null 2>&1; then
  # fallback: find a network containing "backend" and "backend-net"
  NETWORK="$(docker network ls --format '{{.Name}}' | grep -E 'backend.*backend-net' | head -n1 || true)"
fi
if [[ -z "${NETWORK}" ]]; then
  echo "Compose network not found. Start stack first:"
  echo "  docker compose --profile apps up -d"
  exit 1
fi

echo "Using network: $NETWORK"

docker run --rm \
  --network "$NETWORK" \
  -e AUTH_DATABASE_URL="postgresql://${USER_NAME}:${PASS}@postgres:5432/auth_db" \
  -e CHAT_DATABASE_URL="postgresql://${USER_NAME}:${PASS}@postgres:5432/chat_db" \
  -e ANALYTICS_DATABASE_URL="postgresql://${USER_NAME}:${PASS}@postgres:5432/analytics_db" \
  -v "$ROOT:/work" \
  -w /work \
  node:20-alpine \
  sh -c 'corepack enable && corepack prepare pnpm@9.15.0 --activate && pnpm install && pnpm prisma:deploy'

echo "Migrations applied."
