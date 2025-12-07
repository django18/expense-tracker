# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Accept build-time variables
# ARG VITE_API_URL=/api
# ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./

RUN npm ci

COPY . .

# Build the React app with environment variable
RUN npm run build

# Stage 2: Runtime (Nginx to serve static files)
FROM nginx:alpine

# Copy built files to nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config for SPA (all routes go to index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/ || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
