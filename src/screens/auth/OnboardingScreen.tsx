import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { AuthStackParamList } from '../../types/navigation';
import styles from './OnboardingScreen.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const OnboardingScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Onboarding</Text>
    </View>
  );
};

export default OnboardingScreen;
