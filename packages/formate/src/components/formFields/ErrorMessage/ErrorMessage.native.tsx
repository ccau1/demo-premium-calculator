import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useFormateTheme } from '../../../themes';

export default ({ message }: { message: string }) => {
  const theme = useFormateTheme();
  const style: TextStyle = { color: theme.colors.danger };
  return <Text style={style}>{message}</Text>;
};
