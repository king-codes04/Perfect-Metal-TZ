# Stage 1: build the Vite app
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package manifests and install dependencies first for better caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy source files and build
COPY . ./
RUN npm run build

# Stage 2: serve the built site with nginx
FROM nginx:stable-alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
