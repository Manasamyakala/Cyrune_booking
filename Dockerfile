# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Public build-time variables (non-secret only)
ARG VITE_TURNSTILE_SITE_KEY=""
ARG VITE_CAL_EMBED_URL=""
ENV VITE_TURNSTILE_SITE_KEY=$VITE_TURNSTILE_SITE_KEY
ENV VITE_CAL_EMBED_URL=$VITE_CAL_EMBED_URL

RUN npm run build

# Runtime stage
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8787

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-server ./dist-server

EXPOSE 8787

CMD ["node", "dist-server/index.js"]
