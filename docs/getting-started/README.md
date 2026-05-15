# Getting Started

Welcome to the Demo Premium Calculator project.

## Prerequisites

- Node.js (see `.nvmrc` or `package.json` engines field)
- pnpm
- Docker (for local infrastructure)

## Installation

```bash
pnpm install
```

## Development

Start all services in development mode:

```bash
pnpm dev
```

Or start individual packages:

```bash
# Web
pnpm --filter web dev

# Mobile
pnpm --filter mobile start

# Server
pnpm --filter server dev
```

## Build

```bash
pnpm build
```

## Testing

```bash
pnpm test
```

## Useful Commands

See the root `Makefile` for additional helper commands.
