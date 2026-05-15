import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { themes } from '../../themes/tokens';

export interface TextProps {
  children: React.ReactNode;
  style?: object;
  variant?: 'body' | 'heading' | 'caption';
}

export const Text: React.FC<TextProps> = ({ children, style, variant = 'body' }) => {
  const { theme } = useTheme();
  const token = themes[theme as keyof typeof themes] ?? themes.light;

  const color = variant === 'heading' ? token.textHeading : token.textPrimary;

  return (
    <RNText style={[styles[variant], { color }, style]}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  body: {
    fontSize: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
  },
  caption: {
    fontSize: 12,
  },
});
