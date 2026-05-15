import FormFieldInstanceBase from "./classes/FormFieldInstanceBase";

export interface FormateConfig {
  form: FormateForm;
  locales?: Record<string, string>;
}

export type FormateStepType = 'wizard' | 'inline';

export interface FormateForm {
  step_type?: FormateStepType;
  steps: Array<FormateFormStep>;
  questions: Array<FormateFormQuestion>;
}

export interface FormateFormStep {
  order: number;
  title: string;
  skip: StepSkipFunction;
  questions: Array<FormateFormQuestionInstance>;
}

export interface FormateFormValues {
  [questionId: string]: unknown;
}

export interface FormateFormQuestion extends FormFieldInstanceBase<any> {
}

export type QuestionSkipFunction = (values: FormateFormValues) => boolean | PromiseLike<boolean>;

export interface QuestionSkipConfig {
  fn: QuestionSkipFunction;
  deps: string[];
}

export interface FormateFormQuestionInstance {
  id: string;
  order: number;
  overrides: (questionAttributes: FormateFormQuestion) => FormateFormQuestion;
  skip?: QuestionSkipConfig;
}

export interface StepSkipFunction {
  (): boolean;
}


class Formate {
  constructor(config: FormateConfig) {
    this.loadConfig(config);
  }

  loadConfig(config: FormateConfig) {

  }
}

export default Formate;
