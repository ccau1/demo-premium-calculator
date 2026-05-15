import { SelectFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";

const SelectField = ({ id, label, required, attributes, value, onChange }: SelectFieldUIProps) => {
  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder);

  return (
    <div className="formate-field formate-select-field">
      <label className="formate-field-label" htmlFor={id}>
        {localizedLabel}
        {required && ' *'}
      </label>
      <select
        className="formate-field-input formate-select-field-input"
        id={id}
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
      >
        {localizedPlaceholder && (
          <option className="formate-select-field-placeholder" value="" disabled>
            {localizedPlaceholder}
          </option>
        )}
        {attributes.options.map((option) => (
          <option className="formate-select-field-option" key={option.value} value={option.value}>
            {useLocalizedString(option.label)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
