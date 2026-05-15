# @demo/formate

A form builder library with field definitions, validation, and UI components.

## Installation

```bash
npm install @demo/formate
# or
pnpm add @demo/formate
# or
yarn add @demo/formate
```

## Usage

### Basic Form Config

```ts
import Formate, { FormateConfig } from '@demo/formate';
import { TextField } from '@demo/formate';

const config: FormateConfig = {
  form: {
    steps: [
      {
        order: 1,
        title: 'Personal Information',
        skip: () => false,
        questions: [
          { id: 'firstName', overrides: (attrs) => attrs },
        ],
      },
    ],
    questions: [
      new TextField({
        id: 'firstName',
        type: 'text',
        label: 'First Name',
        required: true,
        validate: (value) => typeof value === 'string' && value.length > 0,
        attributes: () => ({
          placeholder: 'Enter your first name',
          minLength: 1,
          maxLength: 50,
        }),
      }),
    ],
  },
};

const formate = new Formate(config);
```

### Using UI Components

```tsx
import TextFieldUI from '@demo/formate/components/formFields/TextField/ui';
import ErrorMessage from '@demo/formate/components/formFields/ErrorMessage/ErrorMessage';
```

## Development

```bash
# Install dependencies
pnpm install

# Run type check
pnpm typecheck

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run examples
pnpm example

# Build for production
pnpm build
```

## Publishing

```bash
pnpm build
pnpm publish --access public
```

## License

MIT
