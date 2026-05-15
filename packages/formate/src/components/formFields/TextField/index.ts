import FormField from "../../../classes/FormField";
import { FormFieldUIProps } from "../../../types";

export interface TextFieldAttributes {
  placeholder?: string;
  minLength?: number;
  maxLength?: number;
  multiline?: boolean;
  maskFormat?: string;
}

export interface TextFieldUIProps extends FormFieldUIProps<TextFieldAttributes> {}

type TextFieldValueType = string;

const TextField = new FormField<TextFieldValueType>({
  type: 'text',
  validate: (value: unknown) => {
    return typeof value === 'string';
  },
  attributes: {
    placeholder: {
      required: false,
      default: '',
      validate: (value: unknown) => {
        return typeof value === 'string';
      }
    },
    minLength: {
      required: false,
      default: 0,
      validate: (value: unknown) => {
        return typeof value === 'number' && value >= 0;
      }
    },
    maxLength: {
      required: false,
      default: Infinity,
      validate: (value: unknown) => {
        return typeof value === 'number' && value >= 0;
      }
    },
    multiline: {
      required: false,
      default: false,
      validate: (value: unknown) => {
        return typeof value === 'boolean';
      }
    },
    maskFormat: {
      required: false,
      default: '',
      validate: (value: unknown) => {
        return typeof value === 'string';
      }
    }
  }
}).factory();

export { TextField };
