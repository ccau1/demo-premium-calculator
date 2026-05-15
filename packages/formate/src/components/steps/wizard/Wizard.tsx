import { useMemo, useState } from "react";
import { FormateForm, FormateFormQuestion, FormateFormStep } from "../../../formate"
import FormateQuestion from "../../FormateQuestion";
import { FormateLocaleContext, interpolate } from "../../../utils/locale";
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
    <div className="formate-step formate-wizard-step" id={`formate-step-${step.order}`} key={step.order} style={{ marginBottom: 24 }}>
      <h2 className="formate-step-title">{localizedTitle}</h2>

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

export default ({form: { steps, questions }, initStepValues, initQuestionValues, onSubmit, locales}: StepsWizardProps) => {
  const questionsMapped = useMemo(() => questions.reduce((acc, question) => {
    acc[question.id] = question;
    return acc;
  }, {} as Record<string, FormateFormQuestion>), [questions]);

  const stepsOrdered = useMemo(() => steps.sort((a, b) => (a.order || 10000) - (b.order || 10000)), [steps]);

  const [currentStepIndex, setCurrentStepIndex] = useState(initStepValues?.currentStepIndex ?? 0);
  const [questionValues, setQuestionValues] = useState<Record<string, unknown>>(initQuestionValues ?? {});

  const currentStep = stepsOrdered[currentStepIndex];
  const t = (key: string, fallback?: string) => locales?.[key] ?? fallback ?? key;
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
    <div className="formate-form formate-wizard" style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 480, margin: '0 auto' }}>
      <div className="formate-wizard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span className="formate-wizard-step-info" style={{ fontSize: 14, color: '#666' }}>
          {interpolate(
            t('__pos_of_step__', 'Step {current} of {total}'),
            { current: currentStepIndex + 1, total: stepsOrdered.length }
          )}
        </span>
        <div className="formate-wizard-dots" style={{ display: 'flex', gap: 4 }}>
          {stepsOrdered.map((_, idx) => (
            <div
              className="formate-wizard-dot"
              id={`formate-wizard-dot-${idx}`}
              key={idx}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: idx === currentStepIndex ? '#007bff' : idx < currentStepIndex ? '#28a745' : '#ddd',
              }}
            />
          ))}
        </div>
      </div>

      <StepQuestions
        step={currentStep}
        questionsMapped={questionsMapped}
        questionValues={questionValues}
        handleQuestionChange={handleQuestionChange}
        localizedTitle={localizedTitle}
      />

      <div className="formate-wizard-buttons" style={{ display: 'flex', gap: 12 }}>
        {currentStepIndex > 0 && (
          <button className="formate-button formate-button-previous" id="formate-button-previous" onClick={() => setCurrentStepIndex(currentStepIndex - 1)} style={{ padding: '8px 16px' }}>
            {t('Previous')}
          </button>
        )}
        {currentStepIndex < stepsOrdered.length - 1 && (
          <button className="formate-button formate-button-next" id="formate-button-next" onClick={() => setCurrentStepIndex(currentStepIndex + 1)} style={{ padding: '8px 16px' }}>
            {t('Next')}
          </button>
        )}
        {currentStepIndex === stepsOrdered.length - 1 && (
          <button className="formate-button formate-button-submit" id="formate-button-submit" onClick={handleSubmit} style={{ padding: '8px 16px' }}>
            {t('Submit')}
          </button>
        )}
      </div>
    </div>
    </FormateLocaleContext.Provider>
  )
}
