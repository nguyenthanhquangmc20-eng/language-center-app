import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Button, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const PASS_COLOR = '#4CAF50';

export default function PaymentSuccessScreen({ navigation }) {
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    const handleGoHome = () => {
        navigation.popToTop(); // Go back to the first screen in the stack
        // navigation.navigate('HomeScreen'); // Optionally navigate explicitly if popToTop isn't enough
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Ionicons name="checkmark-circle" size={100} color={PASS_COLOR} />
                <Text style={styles.title}>{t('payment.successTitle')}</Text>
                <Text style={styles.message}>{t('payment.successMessage')}</Text>
                <View style={styles.buttonContainer}>
                    <Button title={t('payment.backHome')} onPress={handleGoHome} color={PRIMARY_BLUE}/>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5'},
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginTop: 20, marginBottom: 10, textAlign: 'center' }, // Added textAlign
    message: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 30 },
    buttonContainer: { width: '80%' }, // Give button some width constraints
});