#!/usr/bin/env sh
set -eu

BACKUP_DIR="${BACKUP_DIR:-/var/backups/gaoge-news/postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-7}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"
pg_dump "$DATABASE_URL" --format=custom --file="$BACKUP_DIR/gaoge-news-$TIMESTAMP.dump"
find "$BACKUP_DIR" -name 'gaoge-news-*.dump' -mtime +"$RETENTION_DAYS" -delete
