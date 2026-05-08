import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { GoalStackParamList } from '../../types/navigation';
import styles from './GoalCreationScreen.styles';

type Props = NativeStackScreenProps<GoalStackParamList, 'GoalCreation'>;

export default function GoalCreationScreen(_props: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Goal Creation</Text>
    </View>
  );
}
