# ─────────────────────────────────────────────────────────────────────────────
# Stage 1: Build — Node.js builds the React app into static files
# ─────────────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files first — Docker cache won't reinstall unless these change
COPY package*.json ./
RUN npm install --silent

# Copy source and build
COPY . .
RUN npm run build

# ─────────────────────────────────────────────────────────────────────────────
# Stage 2: Serve — tiny Nginx image serves the static build
# No Node.js in final image — this is the multi-stage win
# ─────────────────────────────────────────────────────────────────────────────
FROM nginx:alpine AS runtime

# Copy our custom Nginx config (handles SPA routing + API proxy)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built React app from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost/nginx-health || exit 1

CMD ["nginx", "-g", "daemon off;"]
