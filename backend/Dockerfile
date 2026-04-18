# ── Build stage ─────────────────────────────────────────────────────────
FROM cgr.dev/chainguard/node:latest-dev AS builder
USER root

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma/
RUN npm ci
RUN npx prisma generate

COPY src ./src
RUN npm run build

# ── Production stage (distroless — zero OS CVEs) ──────────────────────
FROM gcr.io/distroless/nodejs22-debian12
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY prisma ./prisma
COPY startup.js .

USER nonroot
EXPOSE 4000

CMD ["startup.js"]
