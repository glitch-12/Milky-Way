import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { AuthStackParamList } from '../../types/navigation';
import styles from './ForgotPasswordScreen.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

const ForgotPasswordScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Forgot Password</Text>
    </View>
  );
};

export default ForgotPasswordScreen;
