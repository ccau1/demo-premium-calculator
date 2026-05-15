import { NumberFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";

const NumberField = ({ id, label, required, attributes, value, onChange }: NumberFieldUIProps) => {
  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder);

  return (
    <div className="formate-field formate-number-field">
      <label className="formate-field-label" htmlFor={id}>
        {localizedLabel}
        {required && ' *'}
      </label>
      <input
        className="formate-field-input formate-number-field-input"
        id={id}
        type="number"
        placeholder={localizedPlaceholder}
        min={attributes.min}
        max={attributes.max}
        step={attributes.step}
        value={(value as number) ?? ''}
        onChange={(e) => {
          const val = e.target.value === '' ? undefined : Number(e.target.value);
          onChange(val);
        }}
      />
    </div>
  );
};

export default NumberField;
