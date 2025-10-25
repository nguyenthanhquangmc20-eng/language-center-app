import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

// Mock Banks
const BANKS = [
  { id: 'VCB', name: 'Vietcombank' }, { id: 'TCB', name: 'Techcombank' }, { id: 'ACB', name: 'ACB Bank' },
  { id: 'BIDV', name: 'BIDV Bank' }, { id: 'MB', name: 'MB Bank' },
];
const formatCurrency = (amount) => amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

export default function BankSelectionScreen({ navigation, route }) {
    const { totalAmount, selectedItems } = route.params;
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    const handleBankSelect = (bank) => {
      navigation.navigate('PaymentInfo', { totalAmount, selectedItems, bank });
    };

    const renderBankItem = ({ item }) => (
        <TouchableOpacity style={styles.bankItem} onPress={() => handleBankSelect(item)}>
            <Text style={styles.bankName}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
             <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.title}>{t('payment.selectBankTitle')}</Text>
                <Text style={styles.amountText}>{t('payment.amountToPay')} {formatCurrency(totalAmount)}</Text>
                <FlatList data={BANKS} renderItem={renderBankItem} keyExtractor={(item) => item.id} style={styles.list} />
                {/* Temporary Skip Button Removed - uncomment if needed */}
                {/* <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('PaymentSuccess')}>
                    <Text style={styles.skipButtonText}>TEMP: {t('payment.skip')}</Text>
                </TouchableOpacity> */}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
    amountText: { fontSize: 18, color: '#555', marginBottom: 20, textAlign: 'center' },
    list: { marginTop: 10, flexGrow: 0 }, // Prevent list taking all space if few items
    bankItem: { backgroundColor: '#fff', padding: 20, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
    bankName: { fontSize: 16, fontWeight: '500' },
    // skipButton: { marginTop: 20, padding: 15, backgroundColor: '#FFA500', borderRadius: 8, alignItems: 'center' },
    // skipButtonText: { color: '#fff', fontWeight: 'bold' },
});