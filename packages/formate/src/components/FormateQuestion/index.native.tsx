import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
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
    <View style={styles.container}>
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
          <Text style={styles.label}>{localizedLabel}</Text>
          <Text style={styles.description}>{localizedDescription}</Text>
          <Text style={styles.error}>Unknown field type: {question.type}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  error: {
    color: 'red',
  },
});
