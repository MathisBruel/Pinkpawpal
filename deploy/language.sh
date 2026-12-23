#!/bin/sh
# Met une langue, ou toutes, en ligne (validated) ou hors ligne (machine) :
#   sh deploy/language.sh it validated
#   sh deploy/language.sh toutes validated
set -e
cd "$(dirname "$0")/.."
case "$1" in en|it|es|de) languages="$1" ;; toutes) languages="en it es de" ;; *) echo "Langue : en, it, es, de ou toutes"; exit 1 ;; esac
case "$2" in validated|machine) ;; *) echo "État : validated ou machine"; exit 1 ;; esac
compose="sh deploy/compose.sh"
for l in $languages; do
  $compose run --rm --no-deps -T app npm run locale:status -- "--locale=$l" "--status=$2"
done
# Nouveau conteneur : menus, sitemaps et pages sont régénérés.
$compose up -d --no-deps --force-recreate --wait --wait-timeout 600 app
echo "Langue $1 : $2"
