#!/usr/bin/env bash
# Start all 5 microservices in background (logs in backend/logs/)

source "$(dirname "$0")/lib/common.sh"
require_env

if [[ -f "$PID_FILE" ]]; then
  echo "Warning: $PID_FILE exists. Run scripts/dev-stop.sh first or remove stale PIDs."
fi

: > "$PID_FILE"

start_one() {
  local name="$1"
  local filter="$2"
  local port="$3"
  local log="$LOG_DIR/${name}.log"

  echo "Starting $name (port $port) -> $log"
  $PNPM --filter "$filter" dev >>"$log" 2>&1 &
  local pid=$!
  echo "$pid $name $port" >> "$PID_FILE"
  sleep 2
}

echo "Building may take a moment on first start (nest build per service)..."
echo ""

start_one "auth"         "@app/auth-service"         3001
start_one "chat"         "@app/chat-service"         3002
start_one "notification" "@app/notification-service" 3003
start_one "analytics"    "@app/analytics-service"    3004
start_one "search"       "@app/search-service"       3006
start_one "gateway"      "@app/gateway"              3000

echo ""
echo "All services starting in background."
echo "  PIDs: $PID_FILE"
echo "  Logs: $LOG_DIR/*.log"
echo ""
echo "  (Search needs ES: pnpm docker:search  then ELASTICSEARCH_NODE in .env)"
echo "  tail -f logs/gateway.log"
echo "  curl http://localhost:3001/health"
echo ""
echo "Stop: bash scripts/dev-stop.sh"
