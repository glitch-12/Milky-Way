import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import DestinationDetailScreen from '../screens/destinations/DestinationDetailScreen';
import DestinationLibraryScreen from '../screens/destinations/DestinationLibraryScreen';
import type { DestinationStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<DestinationStackParamList>();

const DestinationNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="DestinationLibrary"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="DestinationLibrary"
        component={DestinationLibraryScreen}
      />
      <Stack.Screen
        name="DestinationDetail"
        component={DestinationDetailScreen}
      />
    </Stack.Navigator>
  );
};

export default DestinationNavigator;
