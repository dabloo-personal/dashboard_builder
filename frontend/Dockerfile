# Build Stage
FROM node:20-alpine AS builder

WORKDIR /usr/src

# Copy package files
COPY frontend/package*.json ./frontend/
COPY shared/types/index.ts ./shared/types/

# Install frontend dependencies
WORKDIR /usr/src/frontend
RUN npm ci

# Copy frontend source
COPY frontend/ ./

# Build application
RUN npm run build

# Nginx Stage
FROM nginx:alpine

# Copy built assets
COPY --from=builder /usr/src/frontend/dist /usr/share/nginx/html

# Copy custom nginx configuration
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
