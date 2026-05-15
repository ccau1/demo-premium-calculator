# Design Notes — `@demo/formate`

## Philosophy

`formate` provides form handling and validation in a declarative, composable, and type-safe way.

## API Design

- **Schema-first**: Validation rules are defined as schemas rather than imperative checks
- **Framework-agnostic core**: Pure validation logic should not depend on React or any UI framework
- **Adapter pattern**: Provide thin adapters for popular form libraries (e.g., React Hook Form) without coupling the core to them

## Patterns

- **Composability**: Small validators can be composed into larger schemas
- **Type inference**: Schemas should infer TypeScript types automatically where possible
- **Error messages**: Include human-readable, customizable error messages for every validator
- **Extensibility**: New validators should be addable without modifying existing ones

## Validation Rules

- Fail fast on malformed input
- Support both sync and async validation
- Normalize empty values consistently (`null`, `undefined`, `''`)

## Testing Strategy

- Unit test every validator with happy paths, edge cases, and invalid inputs
- Test composition behavior to ensure schemas combine correctly
