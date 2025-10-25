import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Button, SafeAreaView, StatusBar } from 'react-native';
import i18n, { setLocale, t } from '../services/i18n';
import { useFocusEffect } from '@react-navigation/native';

const PRIMARY_BLUE = '#007AFF';

export default function SettingsScreen() {
  const [locale, setLocaleState] = useState(i18n.locale);

  const changeLanguage = (newLocale) => {
    setLocale(newLocale);
    setLocaleState(newLocale);
  };

  useFocusEffect(
    useCallback(() => {
      setLocaleState(i18n.locale);
    }, [])
  );

  const isVietnamese = locale.startsWith('vi');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <Text style={styles.title}>{t('settings.title')}</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>{t('settings.language')}</Text>
          <Text style={styles.currentLanguage}>
            {isVietnamese ? t('settings.currentLanguage', {defaultValue: "Hiện tại: Tiếng Việt"}) : t('settings.currentLanguage', {defaultValue: "Current: English"})}
          </Text>
          {isVietnamese ? (
            <Button title={t('settings.switchToEnglish')} onPress={() => changeLanguage('en')} color={PRIMARY_BLUE}/>
          ) : (
            <Button title={t('settings.switchToVietnamese')} onPress={() => changeLanguage('vi')} color={PRIMARY_BLUE}/>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 30, marginTop: 10 },
  settingItem: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 } },
  settingLabel: { fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 5 },
  currentLanguage: { fontSize: 14, color: '#666', marginBottom: 10 },
});