#!/bin/sh
# Démarrage du conteneur du site : migrations, pages statiques, serveur.
set -e

echo "[1/3] Migrations de la base"
npx payload migrate
npx tsx scripts/ensure-admin.ts

# Les pages ne sont générées qu’une fois par conteneur ; ensuite, chaque publication les met à jour.
if [ ! -f .next/.pages-generees ]; then
  echo "[2/3] Génération des pages"
  PAYLOAD_DISABLE_AUTORUN=true npx next build --experimental-build-mode generate
  touch .next/.pages-generees
else
  echo "[2/3] Pages déjà générées"
fi

echo "[3/3] Démarrage du serveur"
exec npx next start -H 0.0.0.0 -p 3000
