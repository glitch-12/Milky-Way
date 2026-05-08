import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { DestinationStackParamList } from '../../types/navigation';
import styles from './DestinationDetailScreen.styles';

type Props = NativeStackScreenProps<
  DestinationStackParamList,
  'DestinationDetail'
>;

export default function DestinationDetailScreen(
  _props: Props,
): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Destination Detail</Text>
    </View>
  );
}
