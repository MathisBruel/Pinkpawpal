#!/bin/sh
# Applique le contenu écrit dans le code (src/seed) à la base du serveur.
#   sh deploy/content.sh --si-vide     première installation : ne fait rien si le site a déjà des produits
#   sh deploy/content.sh --remplacer   réécrit les textes, après une sauvegarde
set -e
cd "$(dirname "$0")/.."
compose="sh deploy/compose.sh"
[ "$1" = "--si-vide" ] || [ "$1" = "--remplacer" ] || { echo "Usage : sh deploy/content.sh --si-vide | --remplacer"; exit 1; }

$compose up -d --wait postgres
# Table absente = base neuve. Toute autre erreur arrête le script.
table="$($compose exec -T postgres psql -U pinkpawpal -tAc "select to_regclass('public.products') is not null")"
count=0
if [ "$table" = "t" ]; then count="$($compose exec -T postgres psql -U pinkpawpal -tAc 'select count(*) from products')"; fi
if [ "$1" = "--si-vide" ] && [ "$count" != "0" ]; then exit 0; fi

# Base vide : l’anglais est mis en ligne. Sinon, chaque langue garde son statut.
en=keep
if [ "$count" = "0" ]; then en=validated; echo "Base vide : création du contenu (quelques minutes)"; fi
if [ "$1" = "--remplacer" ]; then sh deploy/backup.sh; fi

$compose run --rm --no-deps -T app sh -ec "
  npx payload migrate
  npm run import:images
  npm run seed
  npm run seed:translations -- --locale=en --status=$en
  for l in it es de; do npm run seed:translations -- --locale=\$l --status=keep; done
"
# Nouveau conteneur : toutes les pages sont régénérées.
if [ "$1" = "--remplacer" ]; then $compose up -d --no-deps --force-recreate --wait --wait-timeout 600 app; fi
echo "Contenu appliqué."
