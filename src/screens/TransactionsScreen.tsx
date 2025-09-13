import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, SafeAreaView } from 'react-native';
import { db } from '../libs/db/database';


export default function TransactionsScreen() {
    const [transactions, setTransactions] = useState<any[]>([]);


    useEffect(() => {
        db.transaction(tx => {
            tx.executeSql('SELECT id, date, amount, merchant, category FROM transactions ORDER BY date DESC LIMIT 100', [], (_, result) => {
                const rows = result.rows;
                const out: any[] = [];
                for (let i = 0; i < rows.length; i++) {
                    out.push(rows.item(i));
                }
                setTransactions(out);
            });
        });
    }, []);


    return (
        <SafeAreaView className="flex-1 p-4">
            <Text className="text-xl font-semibold mb-4">Recent Transactions</Text>
            <FlatList
                data={transactions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="py-2 border-b border-gray-200">
                        <Text>{item.merchant ?? 'Unknown'}</Text>
                        <Text className="text-sm">{item.amount} • {new Date(item.date).toLocaleDateString()}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}