#!/bin/sh
# Sauvegarde : bases du site et de Matomo, médiathèque. Garde 30 jours.
# Tous les jours à 2 h 30 (crontab -e) : 30 2 * * * sh /opt/pinkpawpal/deploy/backup.sh
set -e
cd "$(dirname "$0")/.."
compose="sh deploy/compose.sh"
umask 077
date="$(date +%Y-%m-%d_%H%M%S)"
tmp="backups/.en-cours-$date"
mkdir -p "$tmp"
trap 'rm -rf "$tmp"' EXIT

$compose exec -T postgres pg_dump -U pinkpawpal -Fc pinkpawpal > "$tmp/site.dump"
$compose exec -T matomo-db sh -c 'mariadb-dump --single-transaction -u"$MARIADB_USER" -p"$MARIADB_PASSWORD" "$MARIADB_DATABASE"' > "$tmp/matomo.sql"
gzip "$tmp/matomo.sql"
$compose run --rm --no-deps -T --entrypoint tar app -C /app -czf - media > "$tmp/media.tar.gz"

# Le dossier n’apparaît sous son nom définitif que si tout a réussi.
mv "$tmp" "backups/$date"
find backups -mindepth 1 -maxdepth 1 -type d -name '20*' -mtime +30 -exec rm -rf {} +

remote="$(sed -n 's/^BACKUP_REMOTE=//p' .env.production)"
if [ -n "$remote" ]; then rclone copy "backups/$date" "$remote/$date"; fi
echo "Sauvegarde : backups/$date"
