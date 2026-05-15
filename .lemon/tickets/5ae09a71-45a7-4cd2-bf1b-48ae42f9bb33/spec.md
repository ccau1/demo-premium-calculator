# Formate — Validation Full Setup

## Overview
Introduce a comprehensive, async-capable validation system into the `@demo/formate` package. Validations must support API calls, return standardized error objects, and integrate with both wizard and inline step layouts. The form state will track the current step and a centralized error map keyed by step and question ID, while individual questions remain capable of local state that propagates upward. Navigation guards and submit handlers will leverage this system, and button-disabling behavior will be controllable via props.

## In Scope
- Refactor all validation signatures from synchronous `boolean` returns to `async` functions that resolve to `null` (no errors) or `ValidationError[]` (one or more standardized errors).
- Define and export a `ValidationError` type with at minimum `message: string` and `code: string`.
- Implement three validation layers:
  - **Attribute-level validation**: validate question-definition attributes (e.g., `min`, `max`, `minLength`, `maxLength`) inside `FormField` / `FormFieldInstanceBase`.
  - **Prebuilt field validation**: built-in checks per field type (e.g., `NumberField` rejects out-of-range values, `TextField` rejects strings exceeding `maxLength`).
  - **Custom validation**: user-supplied `validate` functions on question instances, now async and capable of calling APIs.
- Create a centralized form-state shape that holds:
  - `currentStepIndex`
  - `errors: Record<stepIndex, Record<questionId, ValidationError[]>>`
- Ensure individual question components can track their own transient validation state (e.g., touched/dirty) and bubble results back into the centralized `errors` object.
- Update the **Wizard** (`StepsWizard`) so that pressing **Next** triggers async validation of every visible question on the current step; block navigation until the step resolves with no errors.
- Update the **Inline** (`StepsInline`) and **Wizard** submit handlers so that pressing **Submit** validates every visible question across all steps; block submission until the entire form resolves with no errors.
- Add props to both `Formate`, `StepsWizard`, and `StepsInline` to opt into disabling the **Next** and **Submit** buttons while any validation is pending or invalid.
- Update `FormFieldConfig`, `FormFieldInstanceConfig`, and `FormateFormQuestion` interfaces to reflect async validation signatures.
- Provide unit tests covering:
  - Async validators returning errors
  - Attribute-level and prebuilt field-level validations
  - Wizard step blocking and error map population
  - Inline form submit blocking
  - Button disable prop behavior
- Update existing stories and mock data to demonstrate validation errors.

## Out of Scope
- Server-side rendering (SSR) concerns for validation state hydration.
- Debouncing or throttling of validation triggers; each change or navigation event triggers validation immediately.
- Localization of validation error messages beyond the existing `locales` mechanism (error `message` strings are returned by validators as-is).
- Visual redesign of error display UI beyond rendering the existing `ErrorMessage` component with the new error array.
- Native-specific validation behavior differences; web and native share the same validation logic.

## Technical Requirements
- **Language & Runtime**: TypeScript 5.5+, React 18+, async/await supported.
- **Error Type**:
  ```ts
  export interface ValidationError {
    code: string;
    message: string;
  }
  ```
- **Validation Function Signature**:
  ```ts
  export type ValidationFunction<VALUE> = (
    value: VALUE,
    context: { values: FormateFormValues; questionId: string; stepIndex: number }
  ) => Promise<null | ValidationError[]>;
  ```
- **Form State Type**:
  ```ts
  export interface FormateFormState {
    currentStepIndex: number;
    errors: Record<number, Record<string, ValidationError[]>>;
    isValidating: boolean;
  }
  ```
- **FormField / FormFieldInstanceBase**: expose a `runValidations(value)` async method that sequentially runs attribute checks, prebuilt type checks, and the custom validator, aggregating all errors into a single `ValidationError[]` array.
- **React Components**: `FormateQuestion` must accept an `onValidation` callback and invoke it with `(questionId, errors)` whenever validation completes.
- **Wizard** (`StepsWizard`):
  - On **Next** click: `await validateStep(currentStepIndex)`. If errors exist, stay on the current step and populate `formState.errors[currentStepIndex]`. If no errors, increment `currentStepIndex`.
  - On **Submit** click: `await validateAllSteps()`. If errors exist, jump to the first invalid step and populate the error map. If no errors, call `onSubmit(questionValues)`.
- **Inline** (`StepsInline`):
  - On **Submit** click: `await validateAllSteps()`. Block submission if any errors exist.
- **Button Disable Props**:
  ```ts
  disableNextOnInvalid?: boolean;
  disableSubmitOnInvalid?: boolean;
  ```
  When `true`, derive disabled state from the presence of errors for the relevant scope (current step for Next, entire form for Submit).
- All existing tests in `src/__tests__/formate.test.ts` must be updated to handle async validators and continue to pass.

## File Structure
```
packages/formate/
├── src/
│   ├── types.ts
│   │   └── # FormFieldUIProps, ValidationError, ValidationFunction
│   ├── formate.ts
│   │   └── # FormateConfig, FormateForm, FormateFormState, FormateFormValues, etc.
│   ├── classes/
│   │   ├── FormField.ts
│   │   │   └── # FormFieldConfig with async validate; attribute validation helpers
│   │   └── FormFieldInstanceBase.ts
│   │       └── # runValidations() orchestrating 3 layers; getters for errors
│   ├── components/
│   │   ├── Formate.tsx
│   │   │   └── # Accepts disableNextOnInvalid / disableSubmitOnInvalid; passes down
│   │   ├── FormateQuestion/
│   │   │   ├── index.tsx
│   │   │   └── index.native.tsx
│   │   │       └── # Invoke runValidations on change/blur; call onValidation prop
│   │   ├── formFields/
│   │   │   ├── TextField/
│   │   │   │   ├── index.ts
│   │   │   │   ├── ui.tsx
│   │   │   │   └── ui.native.tsx
│   │   │   │       └── # Render ErrorMessage when errors prop provided
│   │   │   ├── NumberField/
│   │   │   │   ├── index.ts
│   │   │   │   ├── ui.tsx
│   │   │   │   └── ui.native.tsx
│   │   │   │       └── # Prebuilt min/max validation; render ErrorMessage
│   │   │   └── ErrorMessage/
│   │   │       ├── ErrorMessage.tsx
│   │   │       └── ErrorMessage.native.tsx
│   │   └── steps/
│   │       ├── wizard/
│   │       │   ├── Wizard.tsx
│   │       │   └── Wizard.native.tsx
│   │       │       └── # validateStep before next; validateAll before submit
│   │       └── inline/
│   │           ├── Inline.tsx
│   │           └── Inline.native.tsx
│   │               └── # validateAll before submit
│   ├── utils/
│   │   └── validation.ts
│   │       └── # Helper: aggregate validation results, buildValidationError
│   ├── mockData/
│   │   └── simple.ts
│   │       └── # Update mock questions to use async validate signatures
│   ├── stories/
│   │   └── FormateForm.stories.tsx
│   │       └── # Add story showing validation errors and disabled states
│   └── __tests__/
│       └── formate.test.ts
│           └── # Updated tests for async validation, state tracking, wizard blocking
├── package.json
└── docs/
    └── validation.md
        └── # Document the 3 validation layers and state shape
```

## Acceptance Criteria
- [ ] `ValidationError` and `ValidationFunction` types are exported from `packages/formate/src/types.ts`.
- [ ] `FormFieldInstanceBase.runValidations(value)` returns `Promise<ValidationError[]>` and runs attribute, prebuilt, and custom validators in order, short-circuiting only on fatal implementation errors (otherwise aggregates all errors).
- [ ] `TextField` prebuilt validation rejects values shorter than `minLength`, longer than `maxLength`, or non-string when required.
- [ ] `NumberField` prebuilt validation rejects values outside `min`/`max` bounds, non-number values when required, and step violations.
- [ ] `FormateQuestion` calls `onValidation(questionId, errors)` after every validation run.
- [ ] `StepsWizard` blocks **Next** navigation until the current step's visible questions all resolve with zero errors; error map is populated and questions render `ErrorMessage` components.
- [ ] `StepsWizard` **Submit** validates every step; on failure, jumps to the first step with errors and prevents `onSubmit` from firing.
- [ ] `StepsInline` **Submit** validates every step and prevents `onSubmit` if any errors exist.
- [ ] When `disableNextOnInvalid` is `true`, the **Next** button is disabled if the current step has any errors or is currently validating.
- [ ] When `disableSubmitOnInvalid` is `true`, the **Submit** button is disabled if any step has errors or the form is currently validating.
- [ ] All existing and new unit tests in `src/__tests__/formate.test.ts` pass (`pnpm --filter @demo/formate test`).
- [ ] `pnpm --filter @demo/formate typecheck` reports zero errors.
- [ ] `pnpm --filter @demo/formate build` completes successfully.