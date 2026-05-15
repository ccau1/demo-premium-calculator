import React from 'react';
import { View, Text, TextInput, TextStyle, ViewStyle } from 'react-native';
import { NumberFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";
import { useFormateTheme } from "../../../themes";

const NumberField = ({ id, label, required, attributes, value, onChange }: NumberFieldUIProps) => {
  const theme = useFormateTheme();

  const containerStyle: ViewStyle = {
    marginBottom: theme.spacing.md,
  };

  const labelStyle: TextStyle = {
    fontSize: theme.fontSize.sm,
    marginBottom: theme.spacing.xs,
    color: theme.colors.text,
  };

  const inputStyle: TextStyle = {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  };

  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder as string | undefined);

  return (
    <View style={containerStyle}>
      <Text style={labelStyle}>
        {localizedLabel}
        {required && ' *'}
      </Text>
      <TextInput
        style={inputStyle}
        placeholder={localizedPlaceholder}
        keyboardType="numeric"
        value={value !== undefined && value !== null ? String(value) : ''}
        onChangeText={(text) => {
          const num = text === '' ? undefined : Number(text);
          onChange(num);
        }}
      />
    </View>
  );
};

export default NumberField;
