# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder
WORKDIR /workspace

# Install app dependencies first for layer caching
COPY app-cours-gamifie/package.json app-cours-gamifie/package-lock.json ./app-cours-gamifie/
RUN cd app-cours-gamifie && npm ci

# Copy course vaults and application source, then ingest & build
COPY . .
RUN cd app-cours-gamifie && npm run build

FROM node:22-alpine AS runner
WORKDIR /workspace/app-cours-gamifie

ENV NODE_ENV=production \
    API_HOST=0.0.0.0 \
    PORT=3001 \
    SERVE_STATIC=true

COPY app-cours-gamifie/package.json app-cours-gamifie/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /workspace/app-cours-gamifie/dist ./dist
COPY --from=builder /workspace/app-cours-gamifie/server ./server
COPY --from=builder /workspace/app-cours-gamifie/src/generated/course-manifest.json ./src/generated/course-manifest.json
COPY --from=builder /workspace/formation-ms-sql-server-tsql/09-annexes/B-base-exemple/boutique-creation.sql ../formation-ms-sql-server-tsql/09-annexes/B-base-exemple/boutique-creation.sql

USER node
EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3001/api/health >/dev/null || exit 1

CMD ["node", "server/index.mjs"]
