import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Button, Image, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const QR_CODE_PLACEHOLDER = 'https://via.placeholder.com/250/000000/FFFFFF/?text=QR+Code+Here'; // Replace!
const formatCurrency = (amount) => amount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

export default function PaymentInfoScreen({ navigation, route }) {
    const { totalAmount, selectedItems, bank } = route.params;
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    const handlePaymentConfirmed = () => navigation.navigate('PaymentSuccess');
    const handleSkipToSuccess = () => navigation.navigate('PaymentSuccess'); // Keep temp skip logic accessible

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {/* Temporary Skip Button (Top Right) */}
                <TouchableOpacity style={styles.skipButton} onPress={handleSkipToSuccess}>
                    <Text style={styles.skipButtonText}>{t('payment.skip')}</Text>
                </TouchableOpacity>

                <Text style={styles.title}>{t('payment.paymentInfoTitle')}</Text>
                <Text style={styles.instruction}>{t('payment.paymentInstruction', { bankName: bank.name })}</Text>
                <Text style={styles.amountLabel}>{t('payment.amountLabel')}</Text>
                <Text style={styles.amountText}>{formatCurrency(totalAmount)}</Text>
                <View style={styles.qrContainer}>
                    <Image source={{ uri: QR_CODE_PLACEHOLDER }} style={styles.qrImage} />
                    <Text style={styles.qrCaption}>{t('payment.qrCaption')}</Text>
                </View>
                <View style={styles.detailsContainer}>
                    <Text style={styles.detailsLabel}>{t('payment.accountNumber')}</Text>
                    <Text style={styles.detailsValue}>1234567890</Text> {/* Replace with real */}
                    <Text style={styles.detailsLabel}>{t('payment.accountName')}</Text>
                    <Text style={styles.detailsValue}>LANGUAGE ACADEMY CENTER</Text> {/* Replace */}
                    <Text style={styles.detailsLabel}>{t('payment.memo')}</Text>
                    <Text style={styles.detailsValue}>Student ID - Payment</Text> {/* Replace */}
                </View>
                <View style={styles.confirmButtonContainer}>
                    <Button title={t('payment.confirmPayment')} onPress={handlePaymentConfirmed} color={PRIMARY_BLUE} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    // Use contentContainerStyle for ScrollView's inner content alignment
    scrollContainer: { flexGrow: 1, alignItems: 'center', padding: 20, paddingBottom: 40 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, marginTop: 40, textAlign: 'center' }, // Added textAlign
    instruction: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 20 },
    amountLabel: { fontSize: 16, color: '#777' },
    amountText: { fontSize: 28, fontWeight: 'bold', color: PRIMARY_BLUE, marginBottom: 30 },
    qrContainer: { alignItems: 'center', marginBottom: 30, padding: 15, backgroundColor: '#fff', borderRadius: 8 },
    qrImage: { width: 200, height: 200, marginBottom: 10 },
    qrCaption: { fontSize: 14, color: '#555' },
    detailsContainer: { width: '100%', backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 30 },
    detailsLabel: { fontSize: 14, color: '#777', marginTop: 5 },
    detailsValue: { fontSize: 16, fontWeight: '500', marginBottom: 5 },
    skipButton: { position: 'absolute', top: 10, right: 20, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#FFA500', borderRadius: 20, zIndex: 1 },
    skipButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
    confirmButtonContainer: { width: '100%' }, // Ensure button takes full width if needed
});