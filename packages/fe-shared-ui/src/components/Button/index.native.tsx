import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { themes } from '../../themes/tokens';

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, disabled, variant = 'primary' }) => {
  const { theme } = useTheme();
  const token = themes[theme as keyof typeof themes] ?? themes.light;

  const bg = disabled
    ? token.bgButtonDisabled
    : variant === 'primary'
    ? token.bgButtonPrimary
    : token.bgButtonSecondary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor: bg }]}
    >
      <Text style={[styles.text, { color: token.textButton }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
});
