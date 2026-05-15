import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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
    return (
      <View style={styles.error}>
        <Text style={styles.errorText}>Unknown step_type: {stepType}</Text>
      </View>
    );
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

const styles = StyleSheet.create({
  error: {
    padding: 12,
    backgroundColor: '#ffebee',
    borderRadius: 4,
  },
  errorText: {
    color: 'red',
  },
});
