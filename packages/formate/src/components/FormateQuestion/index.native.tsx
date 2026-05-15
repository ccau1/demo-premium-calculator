import React from 'react';
import { View, Text, TextStyle, ViewStyle } from 'react-native';
import { FormateFormQuestion, FormateFormQuestionInstance } from "../../formate";
import TextFieldUI from "../formFields/TextField/ui";
import NumberFieldUI from "../formFields/NumberField/ui";
import SelectFieldUI from "../formFields/SelectField/ui";
import { useLocalizedString } from "../../utils/locale";
import { useFormateTheme } from "../../themes";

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
  const theme = useFormateTheme();

  const containerStyle: ViewStyle = {
    marginBottom: theme.spacing.lg,
  };

  const labelStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text,
  };

  const descriptionStyle: TextStyle = {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  };

  const errorStyle: TextStyle = {
    color: theme.colors.danger,
  };

  const FieldComponent = fieldTypeComponentMap[question.type];
  const localizedLabel = useLocalizedString(question.label);
  const localizedDescription = useLocalizedString(question.description);

  return (
    <View style={containerStyle}>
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
        <View>
          <Text style={labelStyle}>{localizedLabel}</Text>
          <Text style={descriptionStyle}>{localizedDescription}</Text>
          <Text style={errorStyle}>Unknown field type: {question.type}</Text>
        </View>
      )}
    </View>
  );
};
