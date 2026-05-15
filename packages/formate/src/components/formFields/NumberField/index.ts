import FormField from "../../../classes/FormField";
import { FormFieldUIProps } from "../../../types";

export interface NumberFieldAttributes {
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
}

export interface NumberFieldUIProps extends FormFieldUIProps<NumberFieldAttributes> {}

type NumberFieldValueType = number;

const NumberField = new FormField<NumberFieldValueType>({
  type: 'number',
  validate: (value: unknown) => {
    return typeof value === 'number' && !isNaN(value);
  },
  attributes: {
    placeholder: {
      required: false,
      default: '',
      validate: (value: unknown) => {
        return typeof value === 'string';
      }
    },
    min: {
      required: false,
      default: -Infinity,
      validate: (value: unknown) => {
        return typeof value === 'number';
      }
    },
    max: {
      required: false,
      default: Infinity,
      validate: (value: unknown) => {
        return typeof value === 'number';
      }
    },
    step: {
      required: false,
      default: 1,
      validate: (value: unknown) => {
        return typeof value === 'number' && value > 0;
      }
    }
  }
}).factory();

export { NumberField };
