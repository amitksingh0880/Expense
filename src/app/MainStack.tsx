import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import TransactionsScreen from '../screens/TransactionsScreen';

export type RootStackParamList = {
    Home: undefined;
    Transactions: undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();


export default function MainStack() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'SpendWise' }} />
            <Stack.Screen name="Transactions" component={TransactionsScreen} options={{ title: 'Transactions' }} />
        </Stack.Navigator>
    );
}