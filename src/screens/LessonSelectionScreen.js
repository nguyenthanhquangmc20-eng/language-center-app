import React, { useState, useCallback } from 'react';
import {
  StyleSheet, View, Text, SafeAreaView, FlatList, TouchableOpacity, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const LIGHT_BLUE = '#E7F0FF';

// Mock Data - Titles/Courses should ideally be translation keys
const MOCK_LESSONS = [
    { id: 'l1', course: 'Beginner French 101', title: 'Lesson 1: Greetings', activities: ['Reading', 'Writing'] },
    { id: 'l3', course: 'Beginner French 101', title: 'Lesson 3: Ordering Food', activities: ['Reading', 'Listening', 'Writing'] },
    { id: 's1', course: 'Intermediate Spanish', title: 'Lesson 1: Past Tenses', activities: ['Reading', 'Writing'] },
];

export default function LessonSelectionScreen({ navigation }) {
  const [localeVersion, setLocaleVersion] = useState(0);
  useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

  const renderLessonItem = ({ item }) => {
    const translatedActivities = item.activities.map(activity => {
        if (activity === 'Reading') return `📖 ${t('lesson.reading')}`;
        if (activity === 'Listening') return `🎧 ${t('lesson.listening')}`;
        if (activity === 'Writing') return `✍️ ${t('lesson.writing')}`;
        return activity;
    });

    return (
      <TouchableOpacity style={styles.lessonCard} onPress={() => navigation.navigate('LessonDetail', { lessonId: item.id, lessonTitle: item.title })}>
        <View style={styles.iconContainer}>
            <Ionicons name="library-outline" size={24} color={PRIMARY_BLUE} />
        </View>
        <View style={styles.lessonDetails}>
          <Text style={styles.courseName}>{item.course}</Text>
          <Text style={styles.lessonTitle}>{item.title}</Text>
          <View style={styles.activitiesContainer}>
            {translatedActivities.map((activityText, index) => (
                <Text key={index} style={styles.activityChip}>{activityText}</Text>
            ))}
          </View>
        </View>
        <Ionicons name="chevron-forward-outline" size={20} color="#999" />
      </TouchableOpacity>
    );
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="folder-open-outline" size={40} color="#999" />
      <Text style={styles.emptyText}>{t('lessonSelection.empty')}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>{t('lessonSelection.title')}</Text>
        <FlatList
          data={MOCK_LESSONS}
          renderItem={renderLessonItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyList}
          contentContainerStyle={{ paddingTop: 10 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { flex: 1, padding: 16 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20, marginTop: 10 },
  lessonCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowOffset: { width: 0, height: 1 }, shadowRadius: 4 },
  iconContainer: { marginRight: 16, backgroundColor: LIGHT_BLUE, padding: 8, borderRadius: 8 },
  lessonDetails: { flex: 1 },
  courseName: { fontSize: 13, fontWeight: '600', color: '#666', marginBottom: 4 },
  lessonTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  activitiesContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  activityChip: { fontSize: 11, color: PRIMARY_BLUE, backgroundColor: LIGHT_BLUE, paddingVertical: 3, paddingHorizontal: 8, borderRadius: 10, marginRight: 6, marginBottom: 4, overflow: 'hidden' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#999', marginTop: 10, textAlign: 'center' },
});