import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, SafeAreaView, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const PASS_COLOR = '#4CAF50';
const FAIL_COLOR = '#F44336';
const PASSING_THRESHOLD = 70;

// Mock data should be fetched based on user
const MOCK_RESULTS = {
  FR101: { courseName: 'Beginner French 101', assignments: [ { id: 'f1', type: 'Quiz', title: 'Quiz 1: Vocab', score: 85, maxScore: 100 }, { id: 'f3', type: 'Quiz', title: 'Quiz 2: Verbs', score: 65, maxScore: 100 }, ] },
  SP202: { courseName: 'Intermediate Spanish', assignments: [ { id: 's1', type: 'Quiz', title: 'Quiz A: Tenses', score: 92, maxScore: 100 }, { id: 's3', type: 'Quiz', title: 'Quiz B: Subjunctive', score: 55, maxScore: 100 }, ] },
  EN400: { courseName: 'Business English', assignments: [ { id: 'e1', type: 'Presentation', title: 'Presentation 1', score: 90, maxScore: 100 }, ] },
};

export default function LearningResultsScreen() {
    const [selectedCourseId, setSelectedCourseId] = useState('FR101');
    const [localeVersion, setLocaleVersion] = useState(0);
    useFocusEffect(useCallback(() => { setLocaleVersion(prev => prev + 1); }, []));

    const selectedCourseData = MOCK_RESULTS[selectedCourseId];
    const assignments = selectedCourseData?.assignments || [];

    const renderCourseButton = (courseId, courseName) => {
        const isSelected = courseId === selectedCourseId;
        return (
            <TouchableOpacity key={courseId} style={[styles.courseButton, isSelected && styles.courseButtonSelected]} onPress={() => setSelectedCourseId(courseId)}>
                <Text style={[styles.courseButtonText, isSelected && styles.courseButtonTextSelected]}>{courseName}</Text>
            </TouchableOpacity>
        );
    };

    const renderAssignmentItem = ({ item }) => {
        const percentage = (item.score / item.maxScore) * 100;
        const isPassing = percentage >= PASSING_THRESHOLD;
        const borderColor = isPassing ? PASS_COLOR : FAIL_COLOR;
        return (
            <View style={[styles.assignmentCard, { borderLeftColor: borderColor }]}>
                <View style={styles.assignmentDetails}>
                    <Text style={styles.assignmentType}>{item.type}</Text>
                    <Text style={styles.assignmentTitle}>{item.title}</Text>
                </View>
                <View style={styles.assignmentScore}>
                    <Text style={styles.scoreText}>{item.score}</Text>
                    <Text style={styles.maxScoreText}>/ {item.maxScore}</Text>
                </View>
            </View>
        );
    };

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={40} color="#999" />
            <Text style={styles.emptyText}>{t('results.empty')}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.headerTitle}>{t('results.title')}</Text>
                <View style={styles.courseSelector}>
                    {Object.keys(MOCK_RESULTS).map(courseId => renderCourseButton(courseId, MOCK_RESULTS[courseId].courseName))}
                </View>
                <FlatList data={assignments} renderItem={renderAssignmentItem} keyExtractor={(item) => item.id} ListEmptyComponent={renderEmptyList} contentContainerStyle={{ paddingTop: 10 }} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
    container: { flex: 1, padding: 16 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20, marginTop: 10 },
    courseSelector: { flexDirection: 'row', marginBottom: 20, flexWrap: 'wrap' },
    courseButton: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#ddd' },
    courseButtonSelected: { backgroundColor: PRIMARY_BLUE, borderColor: PRIMARY_BLUE },
    courseButtonText: { fontSize: 14, fontWeight: '600', color: '#555' },
    courseButtonTextSelected: { color: '#FFFFFF' },
    assignmentCard: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 }, borderLeftWidth: 5 },
    assignmentDetails: { flex: 1, marginRight: 10 },
    assignmentType: { fontSize: 12, fontWeight: 'bold', color: '#999', marginBottom: 4, textTransform: 'uppercase' },
    assignmentTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
    assignmentScore: { flexDirection: 'row', alignItems: 'baseline' },
    scoreText: { fontSize: 20, fontWeight: 'bold', color: '#333' },
    maxScoreText: { fontSize: 14, color: '#999', marginLeft: 2 },
    emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 80 },
    emptyText: { fontSize: 16, fontWeight: '600', color: '#999', marginTop: 10, textAlign: 'center' },
});