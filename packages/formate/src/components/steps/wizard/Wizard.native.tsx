import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FormateForm, FormateFormQuestion, FormateFormStep } from "../../../formate"
import FormateQuestion from "../../FormateQuestion";
import { FormateLocaleContext } from "../../../utils/locale";
import { useQuestionVisibility } from "../../../utils/useQuestionVisibility";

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
  const sortedQuestions = useMemo(
    () => step.questions.sort((a, b) => (a.order || 10000) - (b.order || 10000)),
    [step.questions]
  );

  const { visibleQuestions } = useQuestionVisibility(sortedQuestions, questionValues);

  return (
    <View style={styles.stepContent}>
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

export default ({form: { steps, questions }, initStepValues, initQuestionValues, onSubmit, locales}: StepsWizardProps) => {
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

  return (
    <FormateLocaleContext.Provider value={locales}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.stepInfo}>
            {t('Step')} {currentStepIndex + 1} {t('of')} {stepsOrdered.length}
          </Text>
          <View style={styles.dots}>
            {stepsOrdered.map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.dot,
                  idx === stepsOrdered.length - 1 ? null : styles.dotMargin,
                  idx === currentStepIndex ? styles.dotActive : idx < currentStepIndex ? styles.dotCompleted : styles.dotInactive,
                ]}
              />
            ))}
          </View>
        </View>

        <StepQuestions
          step={currentStep}
          questionsMapped={questionsMapped}
          questionValues={questionValues}
          handleQuestionChange={handleQuestionChange}
          localizedTitle={localizedTitle}
        />

        <View style={styles.buttons}>
          {currentStepIndex > 0 && (
            <TouchableOpacity onPress={() => setCurrentStepIndex(currentStepIndex - 1)} style={[styles.button, styles.buttonMargin]}>
              <Text style={styles.buttonText}>{t('Previous')}</Text>
            </TouchableOpacity>
          )}
          {currentStepIndex < stepsOrdered.length - 1 && (
            <TouchableOpacity onPress={() => setCurrentStepIndex(currentStepIndex + 1)} style={[styles.button, styles.buttonMargin]}>
              <Text style={styles.buttonText}>{t('Next')}</Text>
            </TouchableOpacity>
          )}
          {currentStepIndex === stepsOrdered.length - 1 && (
            <TouchableOpacity onPress={handleSubmit} style={styles.buttonPrimary}>
              <Text style={styles.buttonPrimaryText}>{t('Submit')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </FormateLocaleContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepInfo: {
    fontSize: 14,
    color: '#666',
  },
  dots: {
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotMargin: {
    marginRight: 4,
  },
  dotActive: {
    backgroundColor: '#007bff',
  },
  dotCompleted: {
    backgroundColor: '#28a745',
  },
  dotInactive: {
    backgroundColor: '#ddd',
  },
  stepContent: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
  },
  buttons: {
    flexDirection: 'row',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  buttonMargin: {
    marginRight: 12,
  },
  buttonText: {
    color: '#333',
  },
  buttonPrimary: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    backgroundColor: '#007bff',
  },
  buttonPrimaryText: {
    color: '#fff',
  },
});
