#!/bin/sh
# Installe une version du site : sh deploy/deploy.sh <image>. Lancé par GitHub Actions.
# Si elle ne démarre pas, la version précédente est remise en service.
set -e
cd "$(dirname "$0")/.."
image="${1:?Usage : sh deploy/deploy.sh <image>}"
compose="sh deploy/compose.sh"

value() { sed -n "s/^$1=//p" .env.production | tr -d '\r' | head -n 1; }
if [ "$(value SITE_ENV)" != "production" ] && [ -z "$(value PREVIEW_PASSWORD)" ]; then
  echo "PREVIEW_PASSWORD est vide dans .env.production : la préproduction serait ouverte à tous"; exit 1
fi
start="$compose up -d --remove-orphans --wait --wait-timeout 600"

# Sauvegarde avant les migrations, avec la version en service.
if [ -n "$($compose ps -q --status running app)" ]; then
  sh deploy/backup.sh
  cp .image.env .image.previous.env
fi

echo "APP_IMAGE=$image" > .image.env
# Base vide (première installation) : le contenu est créé avant d’ouvrir le site.
if ! { sh deploy/content.sh --si-vide && $start; }; then
  $compose logs --tail 80 app || true
  if [ -f .image.previous.env ]; then
    echo "Échec : retour à la version précédente."
    cp .image.previous.env .image.env
    $start
  fi
  exit 1
fi
docker image prune -af --filter "label=site=pinkpawpal" --filter "until=336h" >/dev/null
echo "En service : $image"
