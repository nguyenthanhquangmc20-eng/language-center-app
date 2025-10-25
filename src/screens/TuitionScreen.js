import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, SafeAreaView, FlatList, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const PASS_COLOR = '#4CAF50'; // Green

// Mock Data - should be fetched
const MOCK_UNPAID_CHARGES = [
  { id: 'uc1', date: '2025-11-01', description: 'November Installment - French 101', amount: 250000 },
  { id: 'uc2', date: '2025-11-01', description: 'Materials Fee - Spanish 202', amount: 50000 },
];
const MOCK_TRANSACTION_HISTORY = [
  { id: 't1', date: '2025-10-04', description: 'Payment Received - Bank Transfer', amount: 250000, type: 'payment' },
  { id: 't2', date: '2025-10-01', description: 'October Installment - Spanish 202', amount: -250000, type: 'charge' },
];

const formatCurrency = (amount) => amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

export default function TuitionScreen({ navigation }) {
    const [selectedCharges, setSelectedCharges] = useState(new Set());
    const [totalSelectedAmount, setTotalSelectedAmount] = useState(0);
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    useEffect(() => {
        let total = 0;
        selectedCharges.forEach(id => {
            const charge = MOCK_UNPAID_CHARGES.find(item => item.id === id);
            if (charge) total += charge.amount;
        });
        setTotalSelectedAmount(total);
    }, [selectedCharges]);

    const toggleSelection = (chargeId) => {
        const newSelection = new Set(selectedCharges);
        if (newSelection.has(chargeId)) newSelection.delete(chargeId);
        else newSelection.add(chargeId);
        setSelectedCharges(newSelection);
    };

    const renderChargeItem = ({ item }) => {
        const isSelected = selectedCharges.has(item.id);
        return (
            <TouchableOpacity style={styles.chargeItemContainer} onPress={() => toggleSelection(item.id)}>
                <Checkbox style={styles.checkbox} value={isSelected} onValueChange={() => toggleSelection(item.id)} color={isSelected ? PRIMARY_BLUE : undefined} />
                <View style={styles.chargeDetails}>
                    <Text style={styles.chargeDescription}>{item.description}</Text>
                    <Text style={styles.chargeDate}>Due: {item.date}</Text>
                </View>
                <Text style={styles.chargeAmount}>{formatCurrency(item.amount)}</Text>
            </TouchableOpacity>
        );
    };

    const renderHistoryItem = ({ item }) => {
        const isPayment = item.type === 'payment';
        const amountColor = isPayment ? PASS_COLOR : '#333';
        const sign = isPayment ? '+' : '';
        const iconName = isPayment ? 'checkmark-circle-outline' : 'receipt-outline';
        return (
            <View style={styles.historyCard}>
                <Ionicons name={iconName} size={24} color={isPayment ? PASS_COLOR : '#666'} style={styles.historyIcon} />
                <View style={styles.historyDetails}>
                    <Text style={styles.historyDescription}>{item.description}</Text>
                    <Text style={styles.historyDate}>{item.date}</Text>
                </View>
                <Text style={[styles.historyAmount, { color: amountColor }]}>{sign}{formatCurrency(Math.abs(item.amount))}</Text>
            </View>
        );
    };

    const renderEmptyList = (messageKey, defaultMessage) => (
        <View style={styles.emptyContainer}>
            <Ionicons name="documents-outline" size={40} color="#999" />
            <Text style={styles.emptyText}>{t(messageKey, { defaultValue: defaultMessage })}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
                <Text style={styles.headerTitle}>{t('tuition.title')}</Text>
                <Text style={styles.sectionTitle}>{t('tuition.selectCharges')}</Text>
                {MOCK_UNPAID_CHARGES.length === 0 ? renderEmptyList('tuition.emptyCharges', "No outstanding charges.") : <FlatList data={MOCK_UNPAID_CHARGES} renderItem={renderChargeItem} keyExtractor={(item) => item.id} scrollEnabled={false} />}
                {totalSelectedAmount > 0 && (
                    <View style={styles.paymentSummaryCard}>
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>{t('tuition.totalSelected')}</Text>
                            <Text style={styles.totalAmount}>{formatCurrency(totalSelectedAmount)}</Text>
                        </View>
                        <TouchableOpacity style={styles.payButton} onPress={() => navigation.navigate('BankSelection', { totalAmount: totalSelectedAmount, selectedItems: Array.from(selectedCharges) })}>
                            <Text style={styles.payButtonText}>{t('tuition.paySelected')}</Text>
                        </TouchableOpacity>
                    </View>
                )}
                 {MOCK_UNPAID_CHARGES.length === 0 && totalSelectedAmount === 0 && (
                     <View style={styles.paidUpContainer}>
                         <Text style={styles.paidUpText}>{t('tuition.paidUp')}</Text>
                     </View>
                 )}
                <Text style={styles.sectionTitle}>{t('tuition.history')}</Text>
                {MOCK_TRANSACTION_HISTORY.length === 0 ? renderEmptyList('tuition.emptyHistory', "No transaction history available.") : <FlatList data={MOCK_TRANSACTION_HISTORY} renderItem={renderHistoryItem} keyExtractor={(item) => item.id} scrollEnabled={false} />}
            </ScrollView>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, padding: 16 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20, marginTop: 10 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 10 },
    chargeItemContainer: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 16, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 } },
    checkbox: { marginRight: 16 },
    chargeDetails: { flex: 1, marginRight: 10 },
    chargeDescription: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 2 },
    chargeDate: { fontSize: 13, color: '#999' },
    chargeAmount: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    paymentSummaryCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginTop: 20, marginBottom: 30, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    totalLabel: { fontSize: 16, fontWeight: '600', color: '#666' },
    totalAmount: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    payButton: { backgroundColor: PRIMARY_BLUE, borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
    payButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
    paidUpContainer: { alignItems: 'center', marginVertical: 20 },
    paidUpText: { fontSize: 16, color: PASS_COLOR, fontWeight: '600' },
    historyCard: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 16, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 } },
    historyIcon: { marginRight: 12 },
    historyDetails: { flex: 1, marginRight: 10 },
    historyDescription: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 2 },
    historyDate: { fontSize: 13, color: '#999' },
    historyAmount: { fontSize: 16, fontWeight: 'bold' },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
    emptyText: { fontSize: 16, fontWeight: '600', color: '#999', marginTop: 10, textAlign: 'center' },
});