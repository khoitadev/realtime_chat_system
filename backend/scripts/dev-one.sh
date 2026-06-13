#!/usr/bin/env bash
# Run a single service in foreground (for debugging)
# Usage: bash scripts/dev-one.sh auth|chat|notification|analytics|gateway

source "$(dirname "$0")/lib/common.sh"
require_env

SERVICE="${1:-}"

case "$SERVICE" in
  auth)         FILTER="@app/auth-service" ;;
  chat)         FILTER="@app/chat-service" ;;
  notification) FILTER="@app/notification-service" ;;
  analytics)    FILTER="@app/analytics-service" ;;
  gateway)      FILTER="@app/gateway" ;;
  *)
    echo "Usage: bash scripts/dev-one.sh <auth|chat|notification|analytics|gateway>"
    exit 1
    ;;
esac

echo "Starting $SERVICE (foreground)..."
exec $PNPM --filter "$FILTER" dev
