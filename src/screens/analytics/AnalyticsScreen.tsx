import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text, View } from 'react-native';
import type { AppTabParamList } from '../../types/navigation';
import styles from './AnalyticsScreen.styles';

type Props = BottomTabScreenProps<AppTabParamList, 'Analytics'>;

export default function AnalyticsScreen(_props: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Analytics</Text>
    </View>
  );
}
