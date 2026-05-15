import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, TextStyle, ViewStyle } from "react-native";
import { FormateForm, FormateFormQuestion, FormateFormStep } from "../../../formate"
import FormateQuestion from "../../FormateQuestion";
import { FormateLocaleContext } from "../../../utils/locale";
import { useQuestionVisibility } from "../../../utils/useQuestionVisibility";
import { useFormateTheme } from "../../../themes";

interface StepsWizardProps {
  form: FormateForm;
  initStepValues?: {
    currentStepIndex: number;
  };
  initQuestionValues?: Record<string, unknown>;
  onSubmit?: (values: Record<string, unknown>) => void;
  locales?: Record<string, string>;
}

interface StepQuestionsProps {
  step: FormateFormStep;
  questionsMapped: Record<string, FormateFormQuestion>;
  questionValues: Record<string, unknown>;
  handleQuestionChange: (questionId: string, value: unknown) => void;
  localizedTitle: string;
}

function StepQuestions({ step, questionsMapped, questionValues, handleQuestionChange, localizedTitle }: StepQuestionsProps) {
  const theme = useFormateTheme();
  const sortedQuestions = useMemo(
    () => step.questions.sort((a, b) => (a.order || 10000) - (b.order || 10000)),
    [step.questions]
  );

  const { visibleQuestions } = useQuestionVisibility(sortedQuestions, questionValues);

  const titleStyle: TextStyle = {
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.textHeading,
    marginBottom: theme.spacing.md,
  };

  const stepContentStyle: ViewStyle = {
    marginBottom: theme.spacing.xl,
  };

  return (
    <View style={stepContentStyle}>
      <Text style={titleStyle}>{localizedTitle}</Text>

      {visibleQuestions.map((question) => {
        const questionObj = questionsMapped[question.id];
        return (
          <View key={question.id}>
            <FormateQuestion
              formQuestion={question}
              question={questionObj}
              value={questionValues[question.id]}
              onChange={(value) => handleQuestionChange(question.id, value)}
            />
          </View>
        );
      })}
    </View>
  );
}

export default ({form: { steps, questions }, initStepValues, initQuestionValues, onSubmit, locales}: StepsWizardProps) => {
  const theme = useFormateTheme();
  const { colors, spacing, borderRadius, fontSize } = theme;

  const questionsMapped = useMemo(() => questions.reduce((acc, question) => {
    acc[question.id] = question;
    return acc;
  }, {} as Record<string, FormateFormQuestion>), [questions]);

  const stepsOrdered = useMemo(() => steps.sort((a, b) => (a.order || 10000) - (b.order || 10000)), [steps]);

  const [currentStepIndex, setCurrentStepIndex] = useState(initStepValues?.currentStepIndex ?? 0);
  const [questionValues, setQuestionValues] = useState<Record<string, unknown>>(initQuestionValues ?? {});

  const currentStep = stepsOrdered[currentStepIndex];
  const t = (key: string) => locales?.[key] ?? key;
  const localizedTitle = t(currentStep.title);

  const handleQuestionChange = (questionId: string, value: unknown) => {
    setQuestionValues((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(questionValues);
    } else {
      alert(JSON.stringify(questionValues, null, 2));
    }
  };

  const containerStyle: ViewStyle = {
    alignSelf: 'stretch',
  };

  const headerStyle: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  };

  const stepInfoStyle: TextStyle = {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  };

  const dotsContainerStyle: ViewStyle = {
    flexDirection: 'row',
  };

  const buttonsContainerStyle: ViewStyle = {
    flexDirection: 'row',
  };

  const buttonBaseStyle: ViewStyle = {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  };

  const buttonTextStyle: TextStyle = {
    fontSize: fontSize.md,
  };

  return (
    <FormateLocaleContext.Provider value={locales}>
      <View style={containerStyle}>
        <View style={headerStyle}>
          <Text style={stepInfoStyle}>
            {t('Step')} {currentStepIndex + 1} {t('of')} {stepsOrdered.length}
          </Text>
          <View style={dotsContainerStyle}>
            {stepsOrdered.map((_, idx) => {
              const dotStyle: ViewStyle = {
                width: 8,
                height: 8,
                borderRadius: borderRadius.sm / 2,
                marginRight: idx === stepsOrdered.length - 1 ? 0 : spacing.xs,
                backgroundColor: idx === currentStepIndex ? colors.primary : idx < currentStepIndex ? colors.success : '#ddd',
              };
              return (
                <View
                  key={idx}
                  style={dotStyle}
                />
              );
            })}
          </View>
        </View>

        <StepQuestions
          step={currentStep}
          questionsMapped={questionsMapped}
          questionValues={questionValues}
          handleQuestionChange={handleQuestionChange}
          localizedTitle={localizedTitle}
        />

        <View style={buttonsContainerStyle}>
          {currentStepIndex > 0 && (
            <TouchableOpacity onPress={() => setCurrentStepIndex(currentStepIndex - 1)} style={[buttonBaseStyle, { marginRight: spacing.md, borderColor: colors.border, backgroundColor: colors.background }]}>
              <Text style={[buttonTextStyle, { color: colors.text }]}>{t('Previous')}</Text>
            </TouchableOpacity>
          )}
          {currentStepIndex < stepsOrdered.length - 1 && (
            <TouchableOpacity onPress={() => setCurrentStepIndex(currentStepIndex + 1)} style={[buttonBaseStyle, { marginRight: spacing.md, borderColor: colors.border, backgroundColor: colors.background }]}>
              <Text style={[buttonTextStyle, { color: colors.text }]}>{t('Next')}</Text>
            </TouchableOpacity>
          )}
          {currentStepIndex === stepsOrdered.length - 1 && (
            <TouchableOpacity onPress={handleSubmit} style={[buttonBaseStyle, { backgroundColor: colors.primary, borderColor: colors.primary }]}>
              <Text style={[buttonTextStyle, { color: colors.textInverse }]}>{t('Submit')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </FormateLocaleContext.Provider>
  )
}
