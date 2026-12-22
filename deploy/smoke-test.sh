#!/bin/sh
# Essai complet de l’installation de production sur une machine jetable (GitHub Actions) :
# démarrage, HTTPS, redirections, Matomo, sauvegarde, restauration, nouveau déploiement.
set -e
cd "$(dirname "$0")/.."
[ "$CI" = "true" ] || { echo "Réservé à l’intégration continue : ce script efface les volumes à la fin."; exit 1; }
image="${1:?Usage : sh deploy/smoke-test.sh <image>}"
compose="sh deploy/compose.sh"

cat > .env.production <<ENV
SITE_DOMAIN=site.localhost
STATS_DOMAIN=stats.localhost
SITE_ALIASES=www.site.localhost, autre.localhost
DOMAINS_IT=it.localhost
SITE_ENV=staging
PREVIEW_PASSWORD=essai
PAYLOAD_SECRET=essai-secret
POSTGRES_PASSWORD=essaipostgres
MATOMO_DB_PASSWORD=essaimatomo
ENV
finish() { code=$?; [ $code -eq 0 ] || $compose logs --tail 60; $compose down -v --remove-orphans; exit $code; }
trap finish EXIT

fail() { echo "ÉCHEC : $1"; exit 1; }
status() { curl -sk --max-time 30 -o /dev/null -w '%{http_code} %{redirect_url}' "$@"; }
expect() { [ "$2" = "$3" ] && echo "ok : $1" || fail "$1 (attendu « $3 », obtenu « $2 »)"; }
products() { $compose exec -T postgres psql -U pinkpawpal -tAc 'select count(*) from products'; }

echo "APP_IMAGE=$image" > .image.env
$compose up -d --wait postgres
$compose run --rm -T app sh -c 'npx payload migrate && npm run seed:ci'
sh deploy/deploy.sh "$image"

expect "préproduction protégée" "$(status https://site.localhost/fr/)" "401 "
expect "accueil français" "$(status -u preprod:essai https://site.localhost/fr/)" "200 "
expect "non indexable" "$(curl -sk https://site.localhost/robots.txt | grep -c '^Disallow: /$')" "1"
curl -sk -u preprod:essai https://site.localhost/fr/ | grep -q 'rel="canonical" href="https://site.localhost/fr/"' || fail "domaine de la canonique"
expect "image" "$(status https://site.localhost/api/media/file/pinkpawpal-logo.png)" "200 "
expect "alias" "$(status https://autre.localhost/fr/produits/)" "301 https://site.localhost/fr/produits/"
expect "domaine italien" "$(status https://it.localhost/xyz)" "301 https://site.localhost/it/"
expect "Matomo" "$(status https://stats.localhost/ | cut -c1-3)" "200"

expect "contenu avant sauvegarde" "$(products)" "16"
sh deploy/backup.sh
saved="$(ls -d backups/20* | tail -n 1)"
$compose exec -T postgres psql -U pinkpawpal -qc 'delete from products'
expect "contenu effacé" "$(products)" "0"
sh deploy/restore.sh "$saved" --oui
expect "contenu restauré" "$(products)" "16"
expect "site après restauration" "$(status -u preprod:essai https://site.localhost/fr/)" "200 "

# Une version qui ne démarre pas ne doit pas couper le site.
if sh deploy/deploy.sh image-inexistante:essai; then fail "une image inexistante a été acceptée"; fi
expect "retour à la version précédente" "$(status -u preprod:essai https://site.localhost/fr/)" "200 "
echo "Installation complète : tout est bon."
