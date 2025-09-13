import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TailwindProvider } from 'nativewind';
import { NavigationContainer } from '@react-navigation/native';
import MainStack from './src/app/MainStack';


export default function App() {
  return (
    <TailwindProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <MainStack />
        </NavigationContainer>
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </TailwindProvider>
  );
}