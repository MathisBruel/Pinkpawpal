#!/bin/sh
# À lancer une fois, après l’assistant d’installation de Matomo : HTTPS derrière le reverse proxy,
# rapports calculés par la tâche horaire et non pendant la consultation.
set -e
cd "$(dirname "$0")/.."
sh deploy/compose.sh exec -T -u www-data matomo php console config:set \
  'General.assume_secure_protocol=1' \
  'General.force_ssl=1' \
  'General.proxy_client_headers=["HTTP_X_FORWARDED_FOR"]' \
  'General.enable_browser_archiving_triggering=0'
echo "Matomo est réglé."
