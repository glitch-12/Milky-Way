import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text, View } from 'react-native';
import type { AppTabParamList } from '../../types/navigation';
import styles from './DashboardScreen.styles';

type Props = BottomTabScreenProps<AppTabParamList, 'Dashboard'>;

export default function DashboardScreen(_props: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Dashboard</Text>
    </View>
  );
}
