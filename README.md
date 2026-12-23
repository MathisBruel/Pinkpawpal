# PinkPawPal France — site officiel

Site vitrine SEO / AEO / GEO de la marque PinkPawPal en France, édité par Pet Beauty Store.
Next.js 16 (App Router, TypeScript) + Payload CMS 3 dans le même projet, base PostgreSQL 17.

> Site complet en 5 langues. Avant l’ouverture au public, voir [Liste avant mise en ligne](#liste-avant-mise-en-ligne).

## Installation locale

Prérequis : Node.js 22.23+ / 24.22+ / 26.13+, Docker Desktop.

```bash
cp .env.example .env          # puis renseigner PAYLOAD_SECRET (openssl rand -hex 32)
docker compose up -d          # PostgreSQL local (port 5432)
npm install
npm run migrate               # crée le schéma de la base
npm run dev                   # http://localhost:3000/admin
```

Au premier lancement, `/admin` propose de créer le premier compte (rôle administrateur).

## Images et données de départ

```bash
npm run import:images   # 55 images : galeries des 16 produits + logos (relançable)
npm run seed            # produits, problèmes, pages, FAQ, article pilier, réglages (relançable)
npm run seed -- --only=pages,globals   # seulement certaines parties (content, faqs, pages, globals)
```

- `PRESTASHOP_API_KEY` doit être renseignée dans `.env` (clé webservice en lecture seule).
- **Images** : la liste vient du webservice PrestaShop ; chaque original est téléchargé une seule
  fois (`import-cache/`), nettoyé (EXIF supprimé, sRGB), renommé `pinkpawpal-<slug>-<n>.jpg`, puis
  décliné en AVIF/WebP/JPG 400–1600 px. Texte alternatif dans les 5 langues.
  `npm run import:images -- --force` retélécharge et remplace tout.
- **Seed** : les prix, tailles, EAN et stocks sont lus sur PrestaShop (prix publics TTC, remises
  « tout le monde » comprises ; les prix réservés à un client ne sont jamais repris). Le français
  est publié et « Validé » ; les autres langues ont le nom, le slug et le lien d’achat, statut
  « À traduire ». Relancer le seed **écrase** les textes français modifiés dans le back-office :
  à n’utiliser que sur une base neuve ou de test.
- Si le site tourne, le seed lui demande d’invalider son cache (route `/api/revalidate/`, protégée par `PAYLOAD_SECRET`).

## Tâches automatiques

| Tâche | Heure | Rôle |
| --- | --- | --- |
| Vérification des prix | 3 h 00 | Compare les prix du site à ceux de Pet Beauty Store. Les écarts s’affichent dans « Écart de prix signalé » (onglet Composition et prix) ; les prix ne sont jamais modifiés d’office. La disponibilité (stock) est mise à jour. |
| Publication programmée | chaque minute | Publie les contenus programmés. |

## Base de données et migrations

Le schéma n’est jamais modifié automatiquement (`push: false`). Après toute modification d’une
collection ou d’un réglage dans `src/collections` ou `src/globals` :

```bash
npm run migrate:create -- nom-du-changement   # génère src/migrations/<date>_nom-du-changement.ts
npm run migrate                               # applique les migrations en attente
npm run generate:types                        # met à jour src/payload-types.ts
npm run generate:importmap                    # si un composant d’admin a été ajouté
```

## Le back-office

Adresse : `/admin`. Interface en français. La langue du contenu se choisit en haut à droite
(« Paramètres régionaux ») : chaque champ traduit se remplit langue par langue.

### Contenus

| Rubrique | Rôle |
| --- | --- |
| Pages | Accueil, Trouver une solution, Produits, Conseils, Qui sommes-nous, Professionnels, Questions fréquentes, Contact, pages légales. Composées de blocs : hero, grille de problèmes, grille de produits, étapes, atouts, deux colonnes, FAQ, encart, texte libre, fiche d’identité, contact ou compte pro, liste d’articles, tableau. |
| Produits | Nom, gamme, N°, famille, problèmes, animaux, « En bref », points forts, description, mode d’emploi, actifs, « sans », tailles et prix (prix « dès » calculé), ID et lien d’achat Pet Beauty Store par langue, GTIN, galerie, FAQ, produits associés. |
| Problèmes / solutions | Les pages problème : libellé, picto, titre en question, symptômes, « Que faire ? », étapes, produits conseillés, avertissement vétérinaire, articles liés, FAQ. |
| Articles (conseils) | Titre en question, réponse courte, points clés, corps en blocs (texte, étapes, encart produits, citation, image, erreurs à éviter, tableau comparatif), FAQ, sources, catégorie, problèmes liés, auteur, dates. |
| Questions fréquentes | Question, réponse (2 phrases maximum, vérifié à l’enregistrement), rubrique, pages où l’afficher. |
| Médiathèque | Original + déclinaisons AVIF, WebP et JPG en 400, 800, 1200 et 1600 px générées automatiquement ; texte alternatif par langue ; crédit. |
| Classement | Catégories de conseils, Auteurs (page auteur indexable), Familles de produits. |
| Redirections | 301 ou 302. Créées automatiquement quand le slug d’un contenu publié change (sans chaîne ni boucle). |

### Réglages

- **Fiche d’identité de la marque** : source unique des faits (marque, fondateurs, origine,
  distributeur…), reprise dans les pages, le JSON-LD et `llms.txt`.
- **Réglages du site** : coordonnées, réseaux sociaux, boutique et paramètres UTM, livraison
  offerte, robots IA, Matomo, codes de vérification.
- **Menus** : en-tête, colonnes du pied de page, liens légaux.
- **Textes communs** : boutons, libellés, page 404, par langue.
- **SEO par défaut** : gabarits de titre, description et image de partage.

### Onglet SEO de chaque contenu

Slug par langue, titre SEO (60 caractères, compteur), méta-description (155, compteur), image
de partage, canonique, « ne pas indexer », aperçu du résultat Google, boutons « Auto-générer ».
Le champ **« En bref »** (40 à 60 mots) est obligatoire pour publier ; un brouillon peut être
enregistré sans.

### Publication et langues

- Brouillon, publication, **publication programmée** (menu à côté de « Publier »), historique
  des versions et restauration (onglet « Versions »), bouton « Dupliquer » (menu « ⋮ »).
- **Statut de la traduction** (colonne de droite, par langue) : « À traduire », « Pré-traduit
  (à relire) », « Validé ». Une page n’est en ligne et déclarée en hreflang que dans les langues
  « Validé ». Aucun repli automatique sur le français.

### Rôles

| Rôle | Droits |
| --- | --- |
| Administrateur | Tout, y compris utilisateurs et robots IA. |
| Rédacteur | Contenus, médias, réglages du site. |
| Traducteur | Uniquement les champs traduits, dans ses langues (choisies sur sa fiche utilisateur). Ne peut ni créer ni supprimer. |

## Structure du code

```
src/
  access/        règles d’accès par rôle
  admin/         composants du back-office
  blocks/        blocs de pages et d’articles
  collections/   collections Payload
  fields/        champs réutilisables (slug, En bref, onglet SEO, lien, statut de traduction)
  globals/       réglages globaux
  hooks/         redirections automatiques, régénération des pages (ISR)
  i18n/          langues
  lib/           URLs traduites (routes.ts), slugify
  migrations/    migrations de la base
  plugins/       règle d’accès « traducteur » appliquée à tous les champs
deploy/          mise en production (démarrage, déploiement, sauvegardes)
tests/           tests automatiques
maquette/        copie de la maquette Claude Design (référence)
```

URLs traduites : segments de premier niveau dans `src/lib/routes.ts` (ex. `/de/produkte/`),
slugs des contenus dans le back-office.

## Site public

- Une seule route Next.js (`src/app/(frontend)/[locale]/[[...slug]]`) résout les URLs traduites
  (`/fr/produits/…`, `/de/produkte/…`) vers le bon contenu (`src/lib/resolve.ts`).
- Pages **statiques** générées au build pour tout le contenu publié, puis régénérées à chaque
  publication dans le back-office (invalidation immédiate). Les nouveaux contenus sont générés à
  la première visite.
- Seules les langues dont l’accueil est publié et « Validé » sont générées ; les autres répondent 404.
- Aucun formulaire : les pages Contact, Professionnels et Revendeurs renvoient vers Pet Beauty Store
  (page contact et inscription professionnelle, réglables dans Réglages du site → Boutique et livraison).
- La racine `/` redirige (302) vers la langue du navigateur, français par défaut.
- Préproduction : définir `PREVIEW_PASSWORD` (et `PREVIEW_USER`) pour une protection par mot de passe ;
  hors `SITE_ENV=production`, tout le site est en `noindex` et robots.txt interdit l’exploration.

## SEO, AEO et GEO (générés automatiquement)

| Adresse | Contenu |
| --- | --- |
| `/sitemap.xml` | Index des sitemaps par langue et par type (pages, produits, solutions, articles, images), avec hreflang |
| `/robots.txt` | Robots de recherche IA toujours autorisés ; robots d’entraînement selon Réglages du site → Robots et IA |
| `/llms.txt`, `/llms-full.txt` | Fiche d’identité de la marque + pages clés par langue, résumées |
| `/og/<chemin>` | Image de partage 1200 × 630 générée quand aucune n’est choisie dans l’onglet SEO |
| `/indexnow-key.txt` | Clé IndexNow (Réglages du site → Robots et IA) ; Bing/Yandex sont notifiés à chaque publication en production |

- JSON-LD par gabarit (`src/lib/jsonld.ts`) : Organization, WebSite, Brand et BreadcrumbList partout ;
  Product + AggregateOffer (une offre par taille, EAN, livraison) ; WebPage + ItemList + FAQPage sur
  les pages problème ; Article (auteur, dates, sources) ; FAQPage ; AboutPage ; ContactPage.
- Titre ≤ 60 caractères (le suffixe « – PinkPawPal France » est retiré s’il fait dépasser),
  description ≤ 155, canonique, hreflang réciproques + x-default, Open Graph, Twitter Card.
- Catégories de conseils sans article : non indexées et absentes du sitemap.
- Codes de vérification Search Console et Bing : Réglages du site → Mesure et vérification.
- En-têtes de sécurité : HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy.

## Build et cache

`npm run build` vide d’abord le cache de données (`.next/cache/fetch-cache`) pour toujours partir
de la base à jour. Sur une machine avec peu de mémoire, le build est limité à 2 processus
(`experimental.cpus` dans `next.config.ts`).

## Traductions (EN, IT, ES, DE)

Les traductions de départ sont dans `src/seed/data/i18n/<langue>.ts` (adaptées, pas mot à mot :
« Sie » en allemand, tutoiement en italien et en espagnol, mots-clés réellement cherchés).

```bash
npm run check:translation -- --locale=it        # contrôle : En bref 40–60 mots, titres ≤ 60, FAQ ≤ 2 phrases…
npm run seed:translations -- --locale=it        # importe la langue, statut « Pré-traduit (à relire) »
npm run locale:status -- --locale=it --status=validated   # met TOUTE la langue en ligne (sans toucher aux textes)
npm run locale:status -- --locale=it --status=machine     # la retire du site
```

- Une langue n’apparaît sur le site (pages, hreflang, sitemaps, drapeaux) que pour les contenus
  « Validé ». On peut aussi valider contenu par contenu dans le back-office (colonne de droite).
- `seed:translations` réécrit les textes de la langue : après des corrections dans le back-office,
  utiliser seulement `locale:status`.
- Professionnels et Revendeurs : `/de/profis/` et `/de/haendler/` (deux pages distinctes, le cahier
  des charges n’en prévoyait qu’une).

## Tests

```bash
npm run test:int      # fonctions, mesure d’audience (sans serveur)
npm run build:test    # construit le site pour les tests (http://localhost:3100, indexable)
npx playwright install chromium   # une seule fois
npm run test:e2e      # toutes les pages du sitemap, accessibilité, mobile, achat, back-office
npx lighthouse@13 http://localhost:3100/fr/ --view   # avec « npx next start -p 3100 » lancé
```

- Le contrôle SEO lit toutes les pages en ligne : titres, descriptions, canoniques, hreflang
  réciproques, un seul H1, hiérarchie des titres, JSON-LD lisible, liens internes.
- Le test du back-office crée un compte temporaire dans la base réglée dans `.env`, puis le supprime.
  Ne pas le lancer avec la base de production.
- Après `build:test`, relancer `npm run build` avant d’utiliser le site en local.

## Mesure d’audience (Matomo)

Matomo tourne sur le même serveur, sans cookie et sans bandeau (exemption CNIL). Un bouton
« Refuser la mesure d’audience » s’affiche en bas de chaque page dès que Matomo est réglé.

1. Ouvrir `https://<domaine des statistiques>` et suivre l’assistant (la base est déjà remplie). Créer le site
   « PinkPawPal France » avec l’adresse publique et le fuseau Paris.
2. Sur le serveur, une seule fois : `sh deploy/matomo-setup.sh`.
3. Dans Matomo, Administration → Vie privée → Anonymiser les données : masquer **2 octets** de
   l’adresse IP, et supprimer les anciens journaux de visiteurs après **390 jours** (13 mois). Ces
   réglages sont nécessaires pour l’exemption CNIL.
4. Dans le back-office, Réglages du site → Mesure et vérification : URL Matomo et ID du site (`1`).

| À suivre | Où dans Matomo |
| --- | --- |
| Clics « Acheter » par produit et par langue | Comportement → Événements → « Clic Acheter » : l’action est le produit, le nom contient la langue, la page d’origine et la taille |
| Clics Contact et Compte pro | Comportement → Événements → « Clic Contact », « Clic Compte pro » |
| Pages d’entrée | Comportement → Pages d’entrée |
| Trafic venant des assistants IA | Acquisition (chatgpt.com, perplexity.ai, gemini.google.com, claude.ai) |

Les requêtes Google et Bing se lisent dans Search Console et Bing Webmaster Tools.

## Intégration et déploiement continus (GitHub Actions)

`.github/workflows/pipeline.yml` tourne sur chaque pull request et sur `main` :

| Étape | Rôle |
| --- | --- |
| Code et traductions | Lint, types, tests unitaires, contrôle des 4 traductions |
| Site | Base neuve, contenu réel avec images et prix fictifs, build, tests navigateur |
| Image et installation complète | Construit l’image Docker, puis essaie toute l’installation : redirections, Matomo, sauvegarde, restauration, retour en arrière |
| Déploiement | Sur `main` seulement, si tout est vert et si `DEPLOY_ENABLED` vaut `true` |

La CI n’a ni la clé PrestaShop ni accès aux vraies données. Le déploiement sauvegarde d’abord, applique
les migrations, puis démarre la nouvelle version ; si elle ne démarre pas, la précédente est remise en
service (les migrations déjà appliquées restent : la sauvegarde permet de revenir aux données d’avant).

### Domaines

Ils sont tous dans `.env.production`, sur le serveur, jamais dans le code ni dans l’image :

| Variable | Rôle |
| --- | --- |
| `SITE_DOMAIN` | Adresse officielle, unique : celle que Google indexe |
| `SITE_ALIASES` | Variantes (`www.`…) redirigées (301) vers la même page |
| `DOMAINS_FR`, `_EN`, `_IT`, `_ES`, `_DE` | Autres domaines redirigés (301) vers l’accueil de la langue |

Plusieurs domaines dans une liste : `DOMAINS_IT=pinkpawpal.it, www.pinkpawpal.it`. Les redirections sont
faites par le site : le reverse proxy lui envoie tous ces domaines.

### Reverse proxy

Géré à part sur le serveur, avec le HTTPS. Deux destinations, accessibles seulement en local :

| Domaines | Destination |
| --- | --- |
| Site, alias et autres domaines | `http://127.0.0.1:3010` (`APP_PORT`) |
| Statistiques | `http://127.0.0.1:3011` (`MATOMO_PORT`) |

Il doit transmettre le domaine demandé (`Host`) et accepter les envois d’images. Exemple nginx :

```nginx
location / {
    proxy_pass http://127.0.0.1:3010;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    client_max_body_size 25m;
}
```

`X-Forwarded-For` doit être remplacé (`$remote_addr`), pas complété : Matomo s’en sert pour l’adresse IP.

### Première installation

1. **Serveur** (Debian ou Ubuntu, 4 Go de mémoire conseillés) : installer Docker avec
   Compose, puis créer le dossier `/opt/pinkpawpal`, appartenant à un utilisateur du groupe `docker`.
2. **DNS** : faire pointer tous les domaines vers le serveur, puis configurer le reverse proxy.
3. **Réglages**, sur le poste local :
   ```bash
   # Domaines, mots de passe, clé PrestaShop : à remplir directement sur le serveur
   scp deploy/env.production.example utilisateur@serveur:/opt/pinkpawpal/.env.production
   ssh -t utilisateur@serveur "chmod 600 /opt/pinkpawpal/.env.production && nano /opt/pinkpawpal/.env.production"
   # Connexion SSH : à remplir, puis envoyée dans les secrets GitHub
   cp deploy/env.deploy.example .env.deploy
   sh deploy/github-setup.sh
   gh variable set DEPLOY_ENABLED --body true               # active les déploiements
   gh workflow run pipeline.yml --ref main
   ```

Au premier déploiement, la base est vide : le serveur crée lui-même le contenu (images et prix lus sur
PrestaShop, textes et traductions du code) et le compte administrateur (`ADMIN_EMAIL`, `ADMIN_PASSWORD`),
avant d’ouvrir le site. Français et anglais sont en ligne ; les autres langues attendent leur validation.

### Workflow « Serveur » (à lancer à la main)

GitHub → Actions → Serveur → Run workflow :

- **Contenu → REMPLACER** : réécrit sur le serveur les textes de `src/seed`. Les textes de ces contenus
  modifiés dans le back-office en ligne sont perdus (une sauvegarde est faite avant). Une langue déjà en
  ligne le reste.
- **Langue** : met une langue, ou toutes, en ligne ou hors ligne, sans toucher aux textes.
- **Apache** : écrit les deux sites Apache selon les domaines de `.env.production`, avec les certificats
  existants. `sh deploy/apache.sh --afficher` les montre sans rien installer. Il faut `sudo` sans mot de passe.

Ensuite, chaque fusion dans `main` met le site à jour. Pour changer un domaine ou un réglage : modifier
`.env.production` sur le serveur, puis relancer la pipeline. Ne pas changer
`POSTGRES_PASSWORD` ni `MATOMO_DB_PASSWORD` après la première installation.

**Préproduction puis production** : avec `SITE_ENV=staging` et un `PREVIEW_PASSWORD`, le site est en
`noindex` et demande un mot de passe. Pour ouvrir : `SITE_ENV=production`, puis redéployer.

**Revenir à une version antérieure** : dans GitHub → Actions, ouvrir une ancienne exécution et relancer
la tâche « Déploiement sur le VPS » (possible pendant 30 jours).

**Journaux**, sur le serveur : `sh deploy/compose.sh logs -f app`

## Sauvegardes

`sh deploy/backup.sh` enregistre la base du site, la médiathèque et la base Matomo dans
`backups/<date>/`, et supprime les sauvegardes de plus de 30 jours. À programmer avec `crontab -e` :

```
30 2 * * * sh /opt/pinkpawpal/deploy/backup.sh >> /var/log/pinkpawpal-backup.log 2>&1
```

- **Copie hors du serveur** (indispensable : sans elle, perdre le VPS fait perdre les sauvegardes) :
  installer `rclone`, configurer un stockage en Europe (ex. OVH Object Storage) et renseigner
  `BACKUP_REMOTE`. Régler la durée de conservation chez l’hébergeur du stockage.
- **Restaurer le site** : `sh deploy/restore.sh backups/<date>`. Tester une restauration de temps en temps.
- **Restaurer Matomo** :
  ```bash
  gunzip -c backups/<date>/matomo.sql.gz | sh deploy/compose.sh exec -T matomo-db sh -c 'mariadb -u"$MARIADB_USER" -p"$MARIADB_PASSWORD" "$MARIADB_DATABASE"'
  ```
- Garder aussi une copie de `.env.production` dans un gestionnaire de mots de passe.

## Liste avant mise en ligne

- [ ] Nom de domaine choisi, DNS pointés vers le serveur.
- [ ] Clé PrestaShop limitée à la lecture de : products, combinations, product_option_values,
      stock_availables, specific_prices, images, tax_rules, taxes.
- [ ] Mot de passe administrateur changé.
- [ ] Italien, espagnol et allemand relus et validés.
- [ ] Sauvegarde programmée, copie hors du serveur et restauration testées.
- [ ] Matomo réglé, clic « Acheter » visible dans les événements.
- [ ] `SITE_ENV=production`, puis sitemaps déclarés dans Search Console et Bing Webmaster Tools.
- [ ] JSON-LD vérifié avec le test des résultats enrichis de Google et le validateur Schema.org.
