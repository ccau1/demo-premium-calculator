# Agent Guidelines — `@demo/formate`

## Purpose

Form handling, validation, and serialization utilities.

## Rules

- Keep validation logic framework-agnostic where possible
- Export adapters for React Hook Form or similar libraries if integrated
- Write extensive unit tests for validation rules
- Document expected input/output shapes with TypeScript

## Adding New Validators

1. Add the validator in `src/validators/` or the existing equivalent directory
2. Include negative and edge-case tests
3. Export from the package index
