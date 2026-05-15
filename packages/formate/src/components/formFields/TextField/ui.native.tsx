import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { TextFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";

const TextField = ({ id, label, required, attributes, value, onChange }: TextFieldUIProps) => {
  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder as string | undefined);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {localizedLabel}
        {required && ' *'}
      </Text>
      <TextInput
        style={styles.input}
        placeholder={localizedPlaceholder}
        maxLength={attributes.maxLength as number | undefined}
        multiline={attributes.multiline as boolean | undefined}
        value={(value as string) || ''}
        onChangeText={(text) => onChange(text)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
  },
});

export default TextField;
