import { useMemo, useState } from "react";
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
    <div className="formate-step" id={`formate-step-${step.order}`} key={step.order} style={{ marginBottom: 32 }}>
      <h2 className="formate-step-title" style={{ marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: 8 }}>
        {localizedTitle}
      </h2>

      {visibleQuestions.map((question) => {
        const questionObj = questionsMapped[question.id];
        return (
          <div className="formate-question-wrapper" key={question.id}>
            <FormateQuestion
              formQuestion={question}
              question={questionObj}
              value={questionValues[question.id]}
              onChange={(value) => handleQuestionChange(question.id, value)}
            />
          </div>
        );
      })}
    </div>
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
    <div className="formate-form formate-inline" style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 480, margin: '0 auto' }}>
      {stepsOrdered.map((step) => (
        <StepQuestions
          key={step.order}
          step={step}
          questionsMapped={questionsMapped}
          questionValues={questionValues}
          handleQuestionChange={handleQuestionChange}
        />
      ))}

      <div className="formate-submit-container" style={{ marginTop: 16 }}>
        <button className="formate-submit-button" onClick={handleSubmit} style={{ padding: '8px 16px' }}>
          {t('Submit')}
        </button>
      </div>
    </div>
    </FormateLocaleContext.Provider>
  )
}
