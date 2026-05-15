export type {
  FormateConfig,
  FormateForm,
  FormateFormStep,
  FormateFormValues,
  FormateFormQuestion,
  FormateFormQuestionInstance,
  QuestionSkipFunction,
  QuestionSkipConfig,
  StepSkipFunction,
  FormateStepType,
} from './formate';

export { default as FormField } from './classes/FormField';
export type {
  FormFieldConfig,
  FormFieldInstanceConfig,
} from './classes/FormField';

export { default as FormFieldInstanceBase } from './classes/FormFieldInstanceBase';

export type { FormFieldUIProps } from './types';

export { TextField } from './components/formFields/TextField';
export type {
  TextFieldAttributes,
  TextFieldUIProps,
} from './components/formFields/TextField';

export { NumberField } from './components/formFields/NumberField';
export type {
  NumberFieldAttributes,
  NumberFieldUIProps,
} from './components/formFields/NumberField';

export { SelectField } from './components/formFields/SelectField';
export type {
  SelectFieldAttributes,
  SelectFieldUIProps,
  SelectOption,
} from './components/formFields/SelectField';

export { default as ErrorMessage } from './components/formFields/ErrorMessage/ErrorMessage';

export { Formate, FormateQuestion, StepsWizard, StepsInline } from './components';

export type { FormateTheme } from './themes';
export {
  defaultTheme,
  mergeTheme,
  FormateThemeProvider,
  useFormateTheme,
} from './themes';
export type { FormateThemeProviderProps } from './themes';

export { data as simpleMockData } from './mockData/simple';
