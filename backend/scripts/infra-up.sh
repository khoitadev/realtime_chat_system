#!/usr/bin/env bash
# Start Postgres (5433), Redis, RabbitMQ

source "$(dirname "$0")/lib/common.sh"
require_env
require_docker

echo "Starting infrastructure..."
docker compose up -d postgres redis rabbitmq
docker compose ps

echo ""
echo "Done. Postgres host port: 5433 (see .env)"
