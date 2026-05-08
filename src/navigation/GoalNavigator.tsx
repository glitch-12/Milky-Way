import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import GoalCreationScreen from '../screens/goals/GoalCreationScreen';
import GoalDetailScreen from '../screens/goals/GoalDetailScreen';
import GoalListScreen from '../screens/goals/GoalListScreen';
import MilestoneDetailScreen from '../screens/goals/MilestoneDetailScreen';
import type { GoalStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<GoalStackParamList>();

const GoalNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="GoalList"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="GoalList" component={GoalListScreen} />
      <Stack.Screen name="GoalDetail" component={GoalDetailScreen} />
      <Stack.Screen name="GoalCreation" component={GoalCreationScreen} />
      <Stack.Screen name="MilestoneDetail" component={MilestoneDetailScreen} />
    </Stack.Navigator>
  );
};

export default GoalNavigator;
