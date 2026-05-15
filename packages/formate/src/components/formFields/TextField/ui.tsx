import { TextFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";

const TextField = ({ id, label, required, attributes, value, onChange }: TextFieldUIProps) => {
  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder);

  return (
    <div className="formate-field formate-text-field">
      <label className="formate-field-label" htmlFor={id}>
        {localizedLabel}
        {required && ' *'}
      </label>
      <input
        className="formate-field-input formate-text-field-input"
        id={id}
        type="text"
        placeholder={localizedPlaceholder}
        minLength={attributes.minLength}
        maxLength={attributes.maxLength}
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default TextField;
