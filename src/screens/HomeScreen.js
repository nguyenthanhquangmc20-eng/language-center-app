import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';

const MenuButton = ({ title, iconName, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Ionicons name={iconName} size={32} color={PRIMARY_BLUE} />
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const [localeVersion, setLocaleVersion] = useState(0);
  useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>{t('home.academy', {defaultValue: 'Academy'})}</Text>
        </View>
        <View style={styles.grid}>
          <View style={styles.row}>
            <MenuButton title={t('home.schedule')} iconName="calendar-outline" onPress={() => navigation.navigate('Schedule')} />
            <MenuButton title={t('home.results')} iconName="stats-chart-outline" onPress={() => navigation.navigate('LearningResults')} />
          </View>
          <View style={styles.row}>
            <MenuButton title={t('home.tuition')} iconName="wallet-outline" onPress={() => navigation.navigate('Tuition')} />
            <MenuButton title={t('home.lessons')} iconName="book-outline" onPress={() => navigation.navigate('LessonSelection')} />
          </View>
        </View>
        <View style={{ flex: 1 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { flex: 1, alignItems: 'center', padding: 20 },
  logoContainer: {
    width: 150, height: 150, borderRadius: 75, backgroundColor: '#FFFFFF',
    justifyContent: 'center', alignItems: 'center', marginTop: 40, marginBottom: 40,
    elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10,
  },
  logoText: { fontSize: 24, fontWeight: 'bold', color: PRIMARY_BLUE },
  grid: { width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  button: {
    width: '48%', backgroundColor: '#FFFFFF', borderRadius: 16, paddingVertical: 20,
    alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4,
  },
  buttonText: { fontSize: 12, fontWeight: '600', color: '#333', marginTop: 8, textAlign: 'center' },
});