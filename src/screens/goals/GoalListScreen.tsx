import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { GoalStackParamList } from '../../types/navigation';
import styles from './GoalListScreen.styles';

type Props = NativeStackScreenProps<GoalStackParamList, 'GoalList'>;

const GoalListScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Goal List</Text>
    </View>
  );
};

export default GoalListScreen;
