#!/bin/sh
# Restaure la base et la médiathèque du site : sh deploy/restore.sh backups/2027-01-15_023000
# REMPLACE le contenu actuel. Matomo : voir le README.
set -e
cd "$(dirname "$0")/.."
dir="$1"
[ -f "$dir/site.dump" ] && [ -f "$dir/media.tar.gz" ] || { echo "Usage : sh deploy/restore.sh backups/<date>"; exit 1; }
compose="sh deploy/compose.sh"
if [ "$2" != "--oui" ]; then
  printf 'Remplacer le contenu actuel du site par %s ? (oui/non) ' "$dir"
  read -r answer
  [ "$answer" = "oui" ] || exit 1
fi

$compose up -d --wait postgres
$compose rm -sf app
$compose exec -T postgres pg_restore -U pinkpawpal -d pinkpawpal --clean --if-exists --no-owner --single-transaction < "$dir/site.dump"
$compose run --rm --no-deps -T --entrypoint tar app -C /app -xzf - < "$dir/media.tar.gz"
# Nouveau conteneur : les pages sont régénérées à partir des données restaurées.
$compose up -d --wait --wait-timeout 600 app
echo "Restauration terminée."
