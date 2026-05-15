# Deployment

## Environments

| Environment | Description |
|-------------|-------------|
| Local | Docker Compose stack + pnpm dev |
| TBD | Production deployment details to be added |

## Docker

A `docker-compose.yml` exists at the project root for local infrastructure.

## Build Artifacts

- **Web**: Static export or server build from `packages/web/`
- **Mobile**: Expo build / EAS pipeline
- **Server**: Docker image or direct Node.js deployment

## CI/CD

CI/CD configuration is not yet defined. Add pipeline definitions under `.github/workflows/` or equivalent.
