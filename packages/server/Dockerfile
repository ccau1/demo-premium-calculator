# syntax=docker/dockerfile:1
# Multi-stage build for Go server with hexagonal architecture
# Suitable for EKS deployment

# -------- Build stage --------
FROM golang:1.22-alpine AS builder
WORKDIR /app

# Install git for fetching private modules if needed
RUN apk add --no-cache git

# Download dependencies first for better layer caching
COPY packages/server/go.mod packages/server/go.sum ./
RUN go mod download

# Copy source code
COPY packages/server/ ./

# Build static binary
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o server cmd/server/main.go

# -------- Production stage --------
FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /app

# Copy binary from builder
COPY --from=builder /app/server .

# Run as non-root
USER nonroot:nonroot

EXPOSE 8080
ENTRYPOINT ["./server"]
