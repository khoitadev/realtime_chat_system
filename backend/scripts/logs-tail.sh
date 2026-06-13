#!/usr/bin/env bash
# Xem log realtime — một file hoặc tất cả service (có prefix tên)
#
# Usage:
#   bash scripts/logs-tail.sh              # tất cả service
#   bash scripts/logs-tail.sh gateway      # chỉ gateway
#   bash scripts/logs-tail.sh auth chat    # nhiều service

source "$(dirname "$0")/lib/common.sh"

SERVICES=(auth chat notification analytics gateway)

tail_one() {
  local name="$1"
  local file="$LOG_DIR/${name}.log"
  if [[ ! -f "$file" ]]; then
    echo "No log file: $file (service chưa chạy qua dev:all?)"
    return
  fi
  tail -f "$file" | sed -u "s/^/[${name}] /" &
}

cleanup() {
  jobs -p | xargs -r kill 2>/dev/null || true
}
trap cleanup EXIT INT TERM

if [[ $# -eq 0 ]]; then
  echo "Following all services (Ctrl+C to stop):"
  echo "  auth | chat | notification | analytics | gateway"
  echo ""
  for s in "${SERVICES[@]}"; do
    tail_one "$s"
  done
  wait
else
  for s in "$@"; do
    tail_one "$s"
  done
  wait
fi
