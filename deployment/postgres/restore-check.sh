#!/usr/bin/env sh
set -eu

if [ "$#" -ne 1 ]; then
  echo "usage: restore-check.sh /path/to/backup.dump" >&2
  exit 1
fi

CHECK_DATABASE_URL="${CHECK_DATABASE_URL:?CHECK_DATABASE_URL is required}"
pg_restore --clean --if-exists --dbname="$CHECK_DATABASE_URL" "$1"
psql "$CHECK_DATABASE_URL" -c 'select 1 as restore_check;'
