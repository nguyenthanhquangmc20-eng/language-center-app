import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

export default function NotificationsScreen() {
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    return (
        <SafeAreaView style={styles.safeArea}>
             <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.title}>{t('notifications.title')}</Text>
                <Text>{t('notifications.empty')}</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
});