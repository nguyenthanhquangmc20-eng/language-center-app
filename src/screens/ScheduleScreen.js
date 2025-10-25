import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, SafeAreaView, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import dayjs from 'dayjs';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const TODAY = dayjs().format('YYYY-MM-DD');
const TOMORROW = dayjs().add(1, 'day').format('YYYY-MM-DD');
// Mock data - Should be fetched
const MOCK_EVENTS = {
  [TODAY]: [ { id: '1', time: '09:00 - 10:30', title: 'Beginner French 101', location: 'Room 3A', icon: 'language-outline', }, { id: '2', time: '13:00 - 14:00', title: 'Intermediate Spanish', location: 'Room 2B', icon: 'language-outline', }, ],
  [TOMORROW]: [ { id: '3', time: '18:00 - 20:30', title: 'Business English', location: 'Online', icon: 'laptop-outline', }, ],
};

// Generate days list dynamically
const DAYS = Array.from({ length: 7 }).map((_, i) => {
    const day = dayjs().add(i, 'day');
    return { date: day.format('YYYY-MM-DD'), dayName: day.format('ddd'), dayNum: day.format('D') };
});

export default function ScheduleScreen() {
    const [selectedDay, setSelectedDay] = useState(TODAY);
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    const renderDayItem = ({ item }) => {
        const isSelected = item.date === selectedDay;
        return (
            <TouchableOpacity style={[styles.dayCard, isSelected && styles.dayCardSelected]} onPress={() => setSelectedDay(item.date)}>
                <Text style={[styles.dayName, isSelected && styles.dayTextSelected]}>{item.dayName}</Text>
                <Text style={[styles.dayNum, isSelected && styles.dayTextSelected]}>{item.dayNum}</Text>
            </TouchableOpacity>
        );
    };

    const renderEventItem = ({ item }) => (
        <View style={styles.eventCard}>
            <View style={styles.eventTimeContainer}>
                <Ionicons name={item.icon || 'time-outline'} size={20} color={PRIMARY_BLUE} />
                <Text style={styles.eventTime}>{item.time}</Text>
            </View>
            <View style={styles.eventDetails}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventLocation}>{item.location}</Text>
            </View>
        </View>
    );

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="sunny-outline" size={40} color="#999" />
            <Text style={styles.emptyText}>{t('schedule.empty')}</Text>
            <Text style={styles.emptySubText}>{t('schedule.emptySub')}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.headerTitle}>{t('schedule.title')}</Text>
                <View>
                    <FlatList data={DAYS} renderItem={renderDayItem} keyExtractor={(item) => item.date} horizontal showsHorizontalScrollIndicator={false} style={styles.dayList} />
                </View>
                <FlatList data={MOCK_EVENTS[selectedDay] || []} renderItem={renderEventItem} keyExtractor={(item) => item.id} ListEmptyComponent={renderEmptyList} contentContainerStyle={{ paddingTop: 10 }} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, padding: 16 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20, marginTop: 10 },
    dayList: { maxHeight: 80, marginBottom: 20 },
    dayCard: { backgroundColor: '#FFFFFF', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16, marginRight: 10, alignItems: 'center', justifyContent: 'center', minWidth: 60, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 } },
    dayCardSelected: { backgroundColor: PRIMARY_BLUE, elevation: 4 },
    dayName: { fontSize: 12, fontWeight: 'bold', color: '#999', marginBottom: 4 },
    dayNum: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    dayTextSelected: { color: '#FFFFFF' },
    eventCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOpacity: 0.03, shadowOffset: { width: 0, height: 1 } },
    eventTimeContainer: { width: 80, alignItems: 'flex-start', marginRight: 12 },
    eventTime: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 4 },
    eventDetails: { flex: 1 },
    eventTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 4 },
    eventLocation: { fontSize: 14, color: '#666' },
    emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 80 },
    emptyText: { fontSize: 16, fontWeight: '600', color: '#999', marginTop: 10 },
    emptySubText: { fontSize: 14, color: '#aaa', marginTop: 4 },
});