import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { AuthStackParamList } from '../../types/navigation';
import styles from './LoginScreen.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Login</Text>
    </View>
  );
};

export default LoginScreen;
