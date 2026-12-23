#!/bin/sh
# Écrit et active les sites Apache selon les domaines de .env.production.
#   sh deploy/apache.sh --afficher   montre la configuration, sans rien installer
# Les certificats « pinkpawpal » et « pinkpawpal-stats » doivent déjà exister (certbot).
set -e
cd "$(dirname "$0")/.."
value() { sed -n "s/^$1=//p" .env.production | tr -d '\r' | head -n 1; }
site="$(value SITE_DOMAIN)"; stats="$(value STATS_DOMAIN)"
app_port="$(value APP_PORT)"; matomo_port="$(value MATOMO_PORT)"
aliases="$(for v in SITE_ALIASES DOMAINS_FR DOMAINS_EN DOMAINS_IT DOMAINS_ES DOMAINS_DE; do value $v; done | tr ',' '\n' | tr -d ' ' | sed '/^$/d')"
for d in "$site" ${stats:+"$stats"} $aliases; do
  case "$d" in ''|*[!a-zA-Z0-9.-]*) echo "Domaine invalide dans .env.production : « $d »" >&2; exit 1 ;; esac
done

vhost() { # nom du certificat, domaine, alias, port
  names="    ServerName $2"
  for a in $3; do names="$names
    ServerAlias $a"; done
  cat <<CONF
# Écrit par deploy/apache.sh : les modifications faites ici seront remplacées.
<VirtualHost *:80>
$names
    RewriteEngine On
    RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L,NE]
</VirtualHost>

<VirtualHost *:443>
$names

    SSLEngine On
    SSLCertificateFile    /etc/letsencrypt/live/$1/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/$1/privkey.pem
    Include /etc/letsencrypt/options-ssl-apache.conf

    ProxyRequests Off
    ProxyPreserveHost On
    RequestHeader unset X-Forwarded-For
    RequestHeader unset X-Forwarded-Host
    RequestHeader set X-Forwarded-Proto "https"

    ProxyPass        /.well-known/acme-challenge/ !
    ProxyPass        / http://127.0.0.1:$4/ retry=0 timeout=120
    ProxyPassReverse / http://127.0.0.1:$4/
    ErrorDocument 503 "Mise a jour en cours, le site revient dans une minute."

    ErrorLog  \${APACHE_LOG_DIR}/$1-error.log
    CustomLog \${APACHE_LOG_DIR}/$1-access.log combined
</VirtualHost>
CONF
}

if [ "$1" = "--afficher" ]; then
  vhost pinkpawpal "$site" "$aliases" "${app_port:-3010}"
  [ -z "$stats" ] || vhost pinkpawpal-stats "$stats" "" "${matomo_port:-3011}"
  exit 0
fi

sudo -n true 2>/dev/null || { echo "sudo demande un mot de passe : lancer « sudo sh deploy/apache.sh » sur le serveur."; exit 1; }

check_cert() { # nom du certificat, domaines
  names="$(sudo openssl x509 -in "/etc/letsencrypt/live/$1/fullchain.pem" -noout -ext subjectAltName 2>/dev/null | tr ',' '\n' | tr -d ' ')"
  [ -n "$names" ] || { echo "Certificat « $1 » absent : le créer avec certbot (voir le README)."; exit 1; }
  for d in $2; do
    printf '%s\n' "$names" | grep -qxF "DNS:$d" || {
      echo "ATTENTION : le certificat « $1 » ne couvre pas $d"
      # Adresse principale non couverte : souvent une erreur dans .env.production.
      if [ "$d" = "$site" ] || [ "$d" = "$stats" ]; then echo "Vérifier SITE_DOMAIN et STATS_DOMAIN, puis le certificat. Rien n’a été changé."; exit 1; fi
    }
  done
}
check_cert pinkpawpal "$site $aliases"
[ -z "$stats" ] || check_cert pinkpawpal-stats "$stats"

# Copie de toute la configuration en place, pour revenir en arrière si Apache refuse la nouvelle.
old="/var/backups/pinkpawpal-apache-$(date +%Y%m%d%H%M%S)"
sudo cp -a /etc/apache2 "$old"
vhost pinkpawpal "$site" "$aliases" "${app_port:-3010}" | sudo tee /etc/apache2/sites-available/pinkpawpal.conf > /dev/null
[ -z "$stats" ] || vhost pinkpawpal-stats "$stats" "" "${matomo_port:-3011}" | sudo tee /etc/apache2/sites-available/pinkpawpal-stats.conf > /dev/null
sudo a2enmod -q ssl rewrite proxy proxy_http headers
had_le=non
if [ -e /etc/apache2/sites-enabled/pinkpawpal-le-ssl.conf ]; then had_le=oui; sudo a2dissite -q pinkpawpal-le-ssl; fi
sudo a2ensite -q pinkpawpal
[ -z "$stats" ] || sudo a2ensite -q pinkpawpal-stats

if ! sudo apache2ctl configtest; then
  for name in pinkpawpal pinkpawpal-stats; do
    if [ -e "$old/sites-available/$name.conf" ]; then sudo cp -a "$old/sites-available/$name.conf" /etc/apache2/sites-available/; fi
    if [ ! -e "$old/sites-enabled/$name.conf" ] && [ -e "/etc/apache2/sites-enabled/$name.conf" ]; then sudo a2dissite -q "$name"; fi
  done
  if [ "$had_le" = "oui" ]; then sudo a2ensite -q pinkpawpal-le-ssl; fi
  echo "Configuration refusée : l’ancienne est remise, Apache n’a pas été redémarré."
  exit 1
fi
sudo systemctl restart apache2
echo "Apache est à jour (ancienne configuration : $old)."
