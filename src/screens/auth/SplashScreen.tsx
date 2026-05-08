import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { AuthStackParamList } from '../../types/navigation';
import styles from './SplashScreen.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

const SplashScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Splash</Text>
    </View>
  );
};

export default SplashScreen;
