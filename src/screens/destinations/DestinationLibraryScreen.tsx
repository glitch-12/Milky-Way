import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import type { DestinationStackParamList } from '../../types/navigation';
import styles from './DestinationLibraryScreen.styles';

type Props = NativeStackScreenProps<
  DestinationStackParamList,
  'DestinationLibrary'
>;

const DestinationLibraryScreen = (_props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Destination Library</Text>
    </View>
  );
};

export default DestinationLibraryScreen;
