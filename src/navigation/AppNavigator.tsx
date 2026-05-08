import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet, Text } from 'react-native';

import AnalyticsScreen from '../screens/analytics/AnalyticsScreen';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import type { AppTabParamList } from '../types/navigation';
import DestinationNavigator from './DestinationNavigator';
import GoalNavigator from './GoalNavigator';

const Tab = createBottomTabNavigator<AppTabParamList>();

const tabIconStyle = StyleSheet.create({
  icon: { fontSize: 20 },
});

const tabIcon = (label: string) =>
  function TabIcon({ color }: { color: string }) {
    return <Text style={[tabIconStyle.icon, { color }]}>{label}</Text>;
  };

const AppNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6C63FF',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#0F0F0F',
          borderTopColor: '#1F1F1F',
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: tabIcon('⊞'),
        }}
      />
      <Tab.Screen
        name="Goals"
        component={GoalNavigator}
        options={{
          tabBarLabel: 'Goals',
          tabBarIcon: tabIcon('◎'),
        }}
      />
      <Tab.Screen
        name="Destinations"
        component={DestinationNavigator}
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: tabIcon('◈'),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarLabel: 'Analytics',
          tabBarIcon: tabIcon('▦'),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: tabIcon('◉'),
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
