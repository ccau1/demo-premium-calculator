# syntax=docker/dockerfile:1
# Multi-stage build for React + Vite web app
# Suitable for EKS deployment behind an ingress or ALB

# -------- Build stage --------
FROM node:20-alpine AS builder
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy workspace configuration and lockfile
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./

# Copy package.json files first for better layer caching
COPY packages/fe-shared/package.json ./packages/fe-shared/
COPY packages/fe-shared-ui/package.json ./packages/fe-shared-ui/
COPY packages/formate/package.json ./packages/formate/
COPY packages/web/package.json ./packages/web/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY packages/fe-shared ./packages/fe-shared
COPY packages/fe-shared-ui ./packages/fe-shared-ui
COPY packages/formate ./packages/formate
COPY packages/web ./packages/web

# Build shared libraries and web app
RUN pnpm --filter @demo/fe-shared build
RUN pnpm --filter @demo/fe-shared-ui build
RUN pnpm --filter @demo/web build

# -------- Production stage --------
FROM nginx:alpine
COPY --from=builder /app/packages/web/dist /usr/share/nginx/html
COPY packages/web/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
