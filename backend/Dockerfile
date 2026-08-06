# backend/Dockerfile
# Single-stage build: Node.js API served directly, no build step needed.

FROM node:20-alpine

WORKDIR /app

# Install dependencies first so this layer is cached unless package*.json changes
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

# Alpine ships with busybox wget, so no need to install curl just for this.
HEALTHCHECK --interval=10s --timeout=5s --retries=5 --start-period=15s \
  CMD wget --spider -q http://localhost:5000/health || exit 1

CMD ["node", "server.js"]
