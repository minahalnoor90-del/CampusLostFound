import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LostItem from '../screens/LostItem';
import FoundItem from '../screens/FoundItem';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <NavigationContainer>

      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2457C5',
          },
          headerTintColor: '#FFFFFF',
          headerTitleAlign: 'center',
        }}
      >

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Campus Lost & Found',
          }}
        />

        <Stack.Screen
          name="LostItems"
          component={LostItem}
          options={{
            title: 'Lost Items',
          }}
        />

        <Stack.Screen
          name="FoundItems"
          component={FoundItem}
          options={{
            title: 'Found Items',
          }}
        />

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );
}