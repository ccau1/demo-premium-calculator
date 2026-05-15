import FormField from "../../../classes/FormField";
import { FormFieldUIProps } from "../../../types";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectFieldAttributes {
  placeholder?: string;
  options: SelectOption[];
}

export interface SelectFieldUIProps extends FormFieldUIProps<SelectFieldAttributes> {}

type SelectFieldValueType = string;

const SelectField = new FormField<SelectFieldValueType>({
  type: 'select',
  validate: (value: unknown) => {
    return typeof value === 'string' && value.length > 0;
  },
  attributes: {
    placeholder: {
      required: false,
      default: '',
      validate: (value: unknown) => {
        return typeof value === 'string';
      }
    },
    options: {
      required: true,
      default: [],
      validate: (value: unknown) => {
        return Array.isArray(value) && value.every(
          (item) => typeof item === 'object' && item !== null && 'label' in item && 'value' in item
        );
      }
    }
  }
}).factory();

export { SelectField };
