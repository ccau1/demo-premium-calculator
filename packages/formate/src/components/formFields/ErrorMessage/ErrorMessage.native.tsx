import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default ({ message }: { message: string }) => {
  return <Text style={styles.error}>{message}</Text>;
};

const styles = StyleSheet.create({
  error: {
    color: 'red',
  },
});
