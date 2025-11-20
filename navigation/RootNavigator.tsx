import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { CreateListScreen } from '../screens/CreateListScreen';
import MainTabNavigatorWithFAB from './MainTabNavigatorWithFAB';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  CreateList: undefined;
  ListDetail: { listId: string };
  MaterialDetail: { materialId: string };
  InviteCode: undefined;
  JoinHousehold: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabNavigatorWithFAB} />
          <Stack.Screen 
            name="CreateList" 
            component={CreateListScreen}
            options={{
              presentation: 'modal',
              headerShown: false,
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
