#!/usr/bin/env bash
# Stop infrastructure containers

source "$(dirname "$0")/lib/common.sh"

docker compose down
echo "Infrastructure stopped."
