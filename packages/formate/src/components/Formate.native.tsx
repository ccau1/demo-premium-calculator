import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { FormateConfig, FormateStepType } from '../formate';
import StepsWizard from './steps/wizard/Wizard';
import StepsInline from './steps/inline/Inline';
import { useFormateTheme } from '../themes';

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
  const theme = useFormateTheme();
  const { form, locales } = config;
  const stepType = form.step_type ?? 'wizard';
  const StepComponent = stepTypeComponentMap[stepType];

  if (!StepComponent) {
    const errorStyle: ViewStyle = {
      backgroundColor: theme.colors.dangerBg,
      borderRadius: theme.borderRadius.sm,
      padding: theme.spacing.md,
    };

    const errorTextStyle: TextStyle = {
      color: theme.colors.danger,
    };

    return (
      <View style={errorStyle}>
        <Text style={errorTextStyle}>Unknown step_type: {stepType}</Text>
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
