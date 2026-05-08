import type {
  BottomTabNavigationProp,
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';
import type { RouteProp } from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

// ---------------------------------------------------------------------------
// Param Lists
// ---------------------------------------------------------------------------

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type AppTabParamList = {
  Dashboard: undefined;
  Goals: undefined;
  Destinations: undefined;
  Analytics: undefined;
  Profile: undefined;
};

export type GoalStackParamList = {
  GoalList: undefined;
  GoalDetail: { goalId: string };
  GoalCreation: undefined;
  MilestoneDetail: { milestoneId: string; goalId: string };
};

export type DestinationStackParamList = {
  DestinationLibrary: undefined;
  DestinationDetail: { destinationId: string };
};

// ---------------------------------------------------------------------------
// Navigation props — RootStack
// ---------------------------------------------------------------------------

export type RootStackNavigationProp<
  RouteName extends keyof RootStackParamList = keyof RootStackParamList,
> = NativeStackNavigationProp<RootStackParamList, RouteName>;

export type RootStackRouteProp<RouteName extends keyof RootStackParamList> =
  RouteProp<RootStackParamList, RouteName>;

export type RootStackScreenProps<RouteName extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, RouteName>;

// ---------------------------------------------------------------------------
// Navigation props — AuthStack
// ---------------------------------------------------------------------------

export type AuthStackNavigationProp<
  RouteName extends keyof AuthStackParamList = keyof AuthStackParamList,
> = NativeStackNavigationProp<AuthStackParamList, RouteName>;

export type AuthStackRouteProp<RouteName extends keyof AuthStackParamList> =
  RouteProp<AuthStackParamList, RouteName>;

export type AuthStackScreenProps<RouteName extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, RouteName>;

// ---------------------------------------------------------------------------
// Navigation props — AppTab
// ---------------------------------------------------------------------------

export type AppTabNavigationProp<
  RouteName extends keyof AppTabParamList = keyof AppTabParamList,
> = BottomTabNavigationProp<AppTabParamList, RouteName>;

export type AppTabRouteProp<RouteName extends keyof AppTabParamList> =
  RouteProp<AppTabParamList, RouteName>;

export type AppTabScreenProps<RouteName extends keyof AppTabParamList> =
  BottomTabScreenProps<AppTabParamList, RouteName>;

// ---------------------------------------------------------------------------
// Navigation props — GoalStack
// ---------------------------------------------------------------------------

export type GoalStackNavigationProp<
  RouteName extends keyof GoalStackParamList = keyof GoalStackParamList,
> = NativeStackNavigationProp<GoalStackParamList, RouteName>;

export type GoalStackRouteProp<RouteName extends keyof GoalStackParamList> =
  RouteProp<GoalStackParamList, RouteName>;

export type GoalStackScreenProps<RouteName extends keyof GoalStackParamList> =
  NativeStackScreenProps<GoalStackParamList, RouteName>;

// ---------------------------------------------------------------------------
// Navigation props — DestinationStack
// ---------------------------------------------------------------------------

export type DestinationStackNavigationProp<
  RouteName extends keyof DestinationStackParamList = keyof DestinationStackParamList,
> = NativeStackNavigationProp<DestinationStackParamList, RouteName>;

export type DestinationStackRouteProp<
  RouteName extends keyof DestinationStackParamList,
> = RouteProp<DestinationStackParamList, RouteName>;

export type DestinationStackScreenProps<
  RouteName extends keyof DestinationStackParamList,
> = NativeStackScreenProps<DestinationStackParamList, RouteName>;
