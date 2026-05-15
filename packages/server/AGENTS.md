# Agent Guidelines — `@demo/server`

## Purpose

Backend API server for the premium calculator.

## Rules

- Follow RESTful or RPC conventions consistently (document which in `docs/`)
- Validate all incoming requests before processing
- Return consistent error shapes
- Keep business logic separated from transport concerns (controllers vs. services)
- Write integration tests for endpoints

## Adding New Endpoints

1. Define the route and handler in the appropriate module
2. Add request/response types shared with frontend packages if applicable
3. Document the endpoint in `docs/`
4. Ensure the endpoint is covered by tests
