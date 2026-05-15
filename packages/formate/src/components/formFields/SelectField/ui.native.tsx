import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, TextStyle, ViewStyle } from 'react-native';
import { SelectFieldUIProps } from ".";
import { useLocalizedString } from "../../../utils/locale";
import { useFormateTheme } from "../../../themes";

const SelectField = ({ id, label, required, attributes, value, onChange }: SelectFieldUIProps) => {
  const theme = useFormateTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const containerStyle: ViewStyle = {
    marginBottom: theme.spacing.md,
  };

  const labelStyle: TextStyle = {
    fontSize: theme.fontSize.sm,
    marginBottom: theme.spacing.xs,
    color: theme.colors.text,
  };

  const selectorStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
    paddingVertical: 10,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
  };

  const selectedTextStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  };

  const placeholderTextStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.textPlaceholder,
  };

  const modalOverlayStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: theme.colors.overlay,
  };

  const modalContentStyle: ViewStyle = {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.borderRadius.lg,
    borderTopRightRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.lg,
    maxHeight: '60%',
  };

  const optionStyle: ViewStyle = {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  };

  const optionSelectedStyle: ViewStyle = {
    backgroundColor: theme.colors.selectedBg,
  };

  const optionTextStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  };

  const optionTextSelectedStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.primary,
    fontWeight: '600',
  };

  const closeButtonStyle: ViewStyle = {
    marginTop: theme.spacing.sm,
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  };

  const closeButtonTextStyle: TextStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.primary,
  };

  const localizedLabel = useLocalizedString(label);
  const localizedPlaceholder = useLocalizedString(attributes.placeholder as string | undefined);

  const selectedOption = attributes.options.find((opt) => opt.value === value);

  return (
    <View style={containerStyle}>
      <Text style={labelStyle}>
        {localizedLabel}
        {required && ' *'}
      </Text>
      <TouchableOpacity style={selectorStyle} onPress={() => setModalVisible(true)}>
        <Text style={selectedOption ? selectedTextStyle : placeholderTextStyle}>
          {selectedOption ? useLocalizedString(selectedOption.label) : (localizedPlaceholder || 'Select...')}
        </Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={modalOverlayStyle}>
          <View style={modalContentStyle}>
            <ScrollView>
              {attributes.options.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    optionStyle,
                    option.value === value && optionSelectedStyle,
                  ]}
                  onPress={() => {
                    onChange(option.value);
                    setModalVisible(false);
                  }}
                >
                  <Text style={option.value === value ? optionTextSelectedStyle : optionTextStyle}>
                    {useLocalizedString(option.label)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={closeButtonStyle} onPress={() => setModalVisible(false)}>
              <Text style={closeButtonTextStyle}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SelectField;
