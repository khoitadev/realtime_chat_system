#!/usr/bin/env bash
# Shared helpers — source từ các script khác: source "$(dirname "$0")/lib/common.sh"

set -euo pipefail

# File nằm tại scripts/lib/ → backend root = hai cấp lên
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
PID_FILE="$BACKEND_ROOT/.dev-pids"
LOG_DIR="$BACKEND_ROOT/logs"
PNPM="${PNPM:-npx pnpm@9.15.0}"

cd "$BACKEND_ROOT"

require_env() {
  if [[ ! -f "$BACKEND_ROOT/.env" ]]; then
    echo "Missing .env — run: cp .env.example .env"
    exit 1
  fi
}

require_docker() {
  if ! docker info >/dev/null 2>&1; then
    echo "Docker is not running. Start Docker Desktop first."
    exit 1
  fi
}

mkdir -p "$LOG_DIR"
