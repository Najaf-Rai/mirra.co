import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Tabs from './Tab';

const Stack = createNativeStackNavigator();

const index = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}>
      <Stack.Screen name="tabs" component={Tabs} />
    </Stack.Navigator>
  )
}

export default index