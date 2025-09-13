import React, { useEffect } from 'react';
import { View, Text, Button, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { initDB } from 'src/libs/db/database';


export default function HomeScreen() {
    const navigation = useNavigation();


    useEffect(() => {
        initDB();
    }, []);


    return (
        <SafeAreaView className="flex-1 p-4">
            <View className="flex-1 justify-center items-center">
                <Text className="text-2xl font-bold">Welcome to SpendWise</Text>
                <Text className="mt-4 text-center">Auto-track expenses via SMS parsing (manual import in MVP)</Text>
                <View className="mt-6">
                    <Button title="See transactions" onPress={() => navigation.navigate('Transactions' as any)} />
                </View>
            </View>
        </SafeAreaView>
    );
}