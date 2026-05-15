import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FormateForm, FormateFormQuestion, FormateFormStep } from "../../../formate"
import FormateQuestion from "../../FormateQuestion";
import { FormateLocaleContext, useLocalizedString } from "../../../utils/locale";
import { useQuestionVisibility } from "../../../utils/useQuestionVisibility";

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
  const localizedTitle = useLocalizedString(step.title);
  const sortedQuestions = useMemo(
    () => step.questions.sort((a, b) => (a.order || 10000) - (b.order || 10000)),
    [step.questions]
  );

  const { visibleQuestions } = useQuestionVisibility(sortedQuestions, questionValues);

  return (
    <View key={step.order} style={styles.step}>
      <Text style={styles.title}>{localizedTitle}</Text>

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

  return (
    <FormateLocaleContext.Provider value={locales}>
      <View style={styles.container}>
        {stepsOrdered.map((step) => (
          <StepQuestions
            key={step.order}
            step={step}
            questionsMapped={questionsMapped}
            questionValues={questionValues}
            handleQuestionChange={handleQuestionChange}
          />
        ))}

        <View style={styles.submitContainer}>
          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </FormateLocaleContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
  },
  step: {
    marginBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
    marginBottom: 12,
  },
  submitContainer: {
    marginTop: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    backgroundColor: '#007bff',
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
  },
});
