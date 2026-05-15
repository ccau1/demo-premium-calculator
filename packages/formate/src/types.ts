export interface FormFieldUIProps<ATTRIBUTES> {
  id: string;
  label: string;
  required: boolean;
  attributes: ATTRIBUTES;
  value: unknown;
  onChange: (value: unknown) => void;
}
