import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text, View } from 'react-native';
import type { AppTabParamList } from '../../types/navigation';
import styles from './ProfileScreen.styles';

type Props = BottomTabScreenProps<AppTabParamList, 'Profile'>;

export default function ProfileScreen(_props: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Profile</Text>
    </View>
  );
}
