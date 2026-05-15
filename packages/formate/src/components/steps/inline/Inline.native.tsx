import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, TextStyle, ViewStyle } from "react-native";
import { FormateForm, FormateFormQuestion, FormateFormStep } from "../../../formate"
import FormateQuestion from "../../FormateQuestion";
import { FormateLocaleContext, useLocalizedString } from "../../../utils/locale";
import { useQuestionVisibility } from "../../../utils/useQuestionVisibility";
import { useFormateTheme } from "../../../themes";

interface StepsInlineProps {
  form: FormateForm;
  initQuestionValues?: Record<string, unknown>;
  onSubmit?: (values: Record<string, unknown>) => void;
  locales?: Record<string, string>;
}

interface StepQuestionsProps {
  step: FormateFormStep;
  questionsMapped: Record<string, FormateFormQuestion>;
  questionValues: Record<string, unknown>;
  handleQuestionChange: (questionId: string, value: unknown) => void;
}

function StepQuestions({ step, questionsMapped, questionValues, handleQuestionChange }: StepQuestionsProps) {
  const theme = useFormateTheme();
  const localizedTitle = useLocalizedString(step.title);
  const sortedQuestions = useMemo(
    () => step.questions.sort((a, b) => (a.order || 10000) - (b.order || 10000)),
    [step.questions]
  );

  const { visibleQuestions } = useQuestionVisibility(sortedQuestions, questionValues);

  const stepStyle: ViewStyle = {
    marginBottom: theme.spacing.xxl,
  };

  const titleStyle: TextStyle = {
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.textHeading,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
    paddingBottom: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  };

  return (
    <View key={step.order} style={stepStyle}>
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

export default ({form: { steps, questions }, initQuestionValues, onSubmit, locales}: StepsInlineProps) => {
  const theme = useFormateTheme();
  const { colors, spacing, borderRadius, fontSize } = theme;

  const questionsMapped = useMemo(() => questions.reduce((acc, question) => {
    acc[question.id] = question;
    return acc;
  }, {} as Record<string, FormateFormQuestion>), [questions]);

  const stepsOrdered = useMemo(() => steps.sort((a, b) => (a.order || 10000) - (b.order || 10000)), [steps]);

  const [questionValues, setQuestionValues] = useState<Record<string, unknown>>(initQuestionValues ?? {});

  const t = (key: string) => locales?.[key] ?? key;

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

  const submitContainerStyle: ViewStyle = {
    marginTop: spacing.lg,
  };

  const buttonStyle: ViewStyle = {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
  };

  const buttonTextStyle: TextStyle = {
    color: colors.textInverse,
    fontSize: fontSize.md,
  };

  return (
    <FormateLocaleContext.Provider value={locales}>
      <View style={containerStyle}>
        {stepsOrdered.map((step) => (
          <StepQuestions
            key={step.order}
            step={step}
            questionsMapped={questionsMapped}
            questionValues={questionValues}
            handleQuestionChange={handleQuestionChange}
          />
        ))}

        <View style={submitContainerStyle}>
          <TouchableOpacity onPress={handleSubmit} style={buttonStyle}>
            <Text style={buttonTextStyle}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </FormateLocaleContext.Provider>
  )
}
