#!/bin/sh
# Envoie la connexion SSH (.env.deploy) dans les secrets GitHub du dépôt.
set -e
cd "$(dirname "$0")/.."
[ -f .env.deploy ] || { echo "Fichier .env.deploy manquant (modèle : deploy/env.deploy.example)"; exit 1; }
get() { sed -n "s/^$2=//p" "$1" | tr -d '\r' | head -n 1; }

for k in SSH_HOST SSH_USER SSH_KEY_PATH DEPLOY_PATH; do
  [ -n "$(get .env.deploy $k)" ] || { echo "$k est vide dans .env.deploy"; exit 1; }
done
host="$(get .env.deploy SSH_HOST)"
port="$(get .env.deploy SSH_PORT)"; port="${port:-22}"
known="$(ssh-keyscan -p "$port" "$host" 2>/dev/null)"
[ -n "$known" ] || { echo "Serveur $host:$port injoignable"; exit 1; }
echo "Empreintes du serveur (à comparer avec celles de l’hébergeur) :"
printf '%s\n' "$known" | ssh-keygen -lf -

repo="$(gh repo view --json nameWithOwner --jq .nameWithOwner)"
secret() { gh secret set "$1"; }
printf '%s' "$host" | secret SSH_HOST
printf '%s' "$port" | secret SSH_PORT
get .env.deploy SSH_USER | tr -d '\n' | secret SSH_USER
get .env.deploy DEPLOY_PATH | tr -d '\n' | secret DEPLOY_PATH
printf '%s\n' "$known" | secret SSH_KNOWN_HOSTS
tr -d '\r' < "$(get .env.deploy SSH_KEY_PATH)" | secret SSH_PRIVATE_KEY
echo "Secrets envoyés à $repo. Pour activer les déploiements : gh variable set DEPLOY_ENABLED --body true"
