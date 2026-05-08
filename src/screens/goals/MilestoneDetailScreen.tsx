import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { GoalStackParamList } from '../../types/navigation';
import styles from './MilestoneDetailScreen.styles';

type Props = NativeStackScreenProps<GoalStackParamList, 'MilestoneDetail'>;

export default function MilestoneDetailScreen(
  _props: Props,
): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Milestone Detail</Text>
    </View>
  );
}
