# Production stateless container for Google Cloud Run (min-instances = 0)
# Uses bun + bun.lock (the repo has no package-lock.json, so `npm ci` cannot work).
FROM oven/bun:1.4.5-alpine AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM oven/bun:1.4.5-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/server ./server
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/src/data/clauseSlugs.ts ./src/data/clauseSlugs.ts

USER bun
EXPOSE 8080
CMD ["bun", "server.ts"]
