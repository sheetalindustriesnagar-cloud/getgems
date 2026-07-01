# ─── Stage 1: Install ALL deps (including devDeps for build) ──────────────
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
# Install ALL dependencies (devDeps needed for TypeScript + Next.js build)
RUN npm ci

# ─── Stage 2: Build ───────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public env vars must be baked in at build time
ARG NEXT_PUBLIC_RECIPIENT_WALLET
ARG NEXT_PUBLIC_MANIFEST_URL
ENV NEXT_PUBLIC_RECIPIENT_WALLET=$NEXT_PUBLIC_RECIPIENT_WALLET
ENV NEXT_PUBLIC_MANIFEST_URL=$NEXT_PUBLIC_MANIFEST_URL
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ─── Stage 3: Production runner ───────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

# Copy built output (standalone mode from next.config.ts)
COPY --from=builder /app/public                          ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static     ./.next/static

# Ensure the uploads directory exists and is writable by nextjs user
# (images saved by the bot will persist here via a Docker volume)
RUN mkdir -p /app/public/uploads \
 && chown -R nextjs:nodejs /app/public

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]