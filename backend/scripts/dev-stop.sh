#!/usr/bin/env bash
# Stop services started by dev-all.sh

source "$(dirname "$0")/lib/common.sh"

if [[ ! -f "$PID_FILE" ]]; then
  echo "No $PID_FILE — nothing to stop."
  exit 0
fi

echo "Stopping dev services..."
while read -r pid name port _; do
  [[ -z "${pid:-}" ]] && continue
  if kill -0 "$pid" 2>/dev/null; then
    echo "  Stopping $name (PID $pid, port $port)"
  # Kill process tree on Windows Git Bash (node + children)
    taskkill //PID "$pid" //T //F 2>/dev/null || kill "$pid" 2>/dev/null || true
  else
    echo "  $name (PID $pid) already stopped"
  fi
done < "$PID_FILE"

rm -f "$PID_FILE"
echo "Done."
