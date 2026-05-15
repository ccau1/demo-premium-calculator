import { FormateConfig, FormateStepType } from '../formate';
import StepsWizard from './steps/wizard/Wizard';
import StepsInline from './steps/inline/Inline';

interface FormateProps {
  config: FormateConfig;
  initStepValues?: {
    currentStepIndex: number;
  };
  initQuestionValues?: Record<string, unknown>;
  onSubmit?: (values: Record<string, unknown>) => void;
}

const stepTypeComponentMap: Record<FormateStepType, React.FC<{
  form: FormateConfig['form'];
  initStepValues?: FormateProps['initStepValues'];
  initQuestionValues?: Record<string, unknown>;
  onSubmit?: (values: Record<string, unknown>) => void;
  locales?: Record<string, string>;
}>> = {
  wizard: StepsWizard,
  inline: StepsInline,
};

export default ({ config, initStepValues, initQuestionValues, onSubmit }: FormateProps) => {
  const { form, locales } = config;
  const stepType = form.step_type ?? 'wizard';
  const StepComponent = stepTypeComponentMap[stepType];

  if (!StepComponent) {
    return <div className="formate-error" style={{ color: 'red' }}>Unknown step_type: {stepType}</div>;
  }

  return (
    <StepComponent
      form={form}
      initStepValues={initStepValues}
      initQuestionValues={initQuestionValues}
      onSubmit={onSubmit}
      locales={locales}
    />
  );
};
