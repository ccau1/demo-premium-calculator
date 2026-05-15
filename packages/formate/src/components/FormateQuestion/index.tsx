import { FormateFormQuestion, FormateFormQuestionInstance } from "../../formate";
import TextFieldUI from "../formFields/TextField/ui";
import NumberFieldUI from "../formFields/NumberField/ui";
import SelectFieldUI from "../formFields/SelectField/ui";
import { useLocalizedString } from "../../utils/locale";

interface FormateQuestionProps {
  formQuestion: FormateFormQuestionInstance;
  question: FormateFormQuestion;
  value: unknown;
  onChange: (value: unknown) => void;
}

const fieldTypeComponentMap: Record<
  string,
  React.FC<any>
> = {
  text: TextFieldUI,
  number: NumberFieldUI,
  select: SelectFieldUI,
};

export default ({ formQuestion, question, value, onChange }: FormateQuestionProps) => {
  const FieldComponent = fieldTypeComponentMap[question.type];
  const localizedLabel = useLocalizedString(question.label);
  const localizedDescription = useLocalizedString(question.description);

  return (
    <div className="formate-question" id={`formate-question-${question.id}`} style={{ marginBottom: 16 }}>
      {FieldComponent ? (
        <FieldComponent
          id={question.id}
          label={localizedLabel ?? ''}
          required={question.required}
          attributes={question.attributes as Record<string, unknown>}
          value={value}
          onChange={onChange}
        />
      ) : (
        <div className="formate-question-unknown">
          <h3 className="formate-question-unknown-label">{localizedLabel}</h3>
          <p className="formate-question-unknown-description">{localizedDescription}</p>
          <div className="formate-question-unknown-error" style={{ color: 'red' }}>Unknown field type: {question.type}</div>
        </div>
      )}
    </div>
  );
};
