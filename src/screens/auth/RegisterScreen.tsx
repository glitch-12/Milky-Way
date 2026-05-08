import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { AuthStackParamList } from '../../types/navigation';
import styles from './RegisterScreen.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

const RegisterScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Register</Text>
    </View>
  );
};

export default RegisterScreen;
