# Build stage
FROM node:20-alpine AS builder

WORKDIR /usr/src

# Copy package files
COPY backend/package*.json ./backend/
COPY shared/types/index.ts ./shared/types/

# Install backend dependencies
WORKDIR /usr/src/backend
RUN npm ci

# Copy backend source
COPY backend/ ./

# Build application
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files and install production-only dependencies
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy compiled files and dependencies
COPY --from=builder /usr/src/backend/dist ./dist
COPY --from=builder /usr/src/shared /usr/src/shared

EXPOSE 5000

CMD ["node", "dist/backend/src/index.js"]
