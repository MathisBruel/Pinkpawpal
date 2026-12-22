# Image de production : site + back-office + scripts (migrations, seed).
#
# Le build se fait en deux temps, car les pages statiques lisent la base de données :
#   1. ici, « compile » : tout le code, sans base ;
#   2. au premier démarrage, « generate » : les pages, avec la base (deploy/entrypoint.sh).
FROM node:22-bookworm-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci --include=dev --no-audit --no-fund

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Valeurs factices : aucune connexion n’est faite pendant cette étape. L’image ne contient ni
# secret ni domaine : tout vient de .env.production au démarrage.
RUN DATABASE_URL=postgres://build:build@localhost:1/build PAYLOAD_SECRET=build \
    npx next build --experimental-build-mode compile \
 && rm -rf .next/cache

FROM base AS runner
LABEL site=pinkpawpal
ENV NODE_ENV=production
RUN mkdir -p /app/media && chown node:node /app /app/media
COPY --from=builder --chown=node:node /app ./
USER node
EXPOSE 3000
CMD ["sh", "deploy/entrypoint.sh"]
