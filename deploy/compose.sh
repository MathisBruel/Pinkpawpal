#!/bin/sh
# Docker Compose de production avec les bons réglages, ex. : sh deploy/compose.sh logs -f app
cd "$(dirname "$0")/.." || exit 1
[ -f .env.production ] || { echo "Fichier .env.production manquant (modèle : deploy/env.production.example)" >&2; exit 1; }
# Version du site en service, écrite par deploy.sh.
[ -f .image.env ] || echo "APP_IMAGE=pinkpawpal-site" > .image.env
exec docker compose --env-file .env.production --env-file .image.env -f docker-compose.prod.yml "$@"
