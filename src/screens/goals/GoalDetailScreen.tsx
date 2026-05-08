import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { GoalStackParamList } from '../../types/navigation';
import styles from './GoalDetailScreen.styles';

type Props = NativeStackScreenProps<GoalStackParamList, 'GoalDetail'>;

export default function GoalDetailScreen(_props: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Goal Detail</Text>
    </View>
  );
}
