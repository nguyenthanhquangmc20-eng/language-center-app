import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs'; // We'll use dayjs for date formatting

// --- (1) Mock Data ---
// Later, this will come from Firebase
const MOCK_HOMEWORK = [
  {
    id: 'hw1',
    course: 'Beginner French 101',
    title: 'Worksheet: Verb Conjugation',
    dueDate: dayjs().add(2, 'day').format('YYYY-MM-DD'), // Due in 2 days
    status: 'Not Submitted',
  },
  {
    id: 'hw2',
    course: 'Intermediate Spanish',
    title: 'Essay: My Weekend',
    dueDate: dayjs().add(5, 'day').format('YYYY-MM-DD'), // Due in 5 days
    status: 'Not Submitted',
  },
  {
    id: 'hw3',
    course: 'Beginner French 101',
    title: 'Reading Comprehension',
    dueDate: dayjs().subtract(1, 'day').format('YYYY-MM-DD'), // Due yesterday
    status: 'Submitted',
  },
   {
    id: 'hw4',
    course: 'Business English',
    title: 'Prepare Presentation Outline',
    dueDate: dayjs().add(7, 'day').format('YYYY-MM-DD'), // Due next week
    status: 'Not Submitted',
  },
   {
    id: 'hw5',
    course: 'Intermediate Spanish',
    title: 'Grammar Exercises pg. 55',
    dueDate: dayjs().subtract(3, 'day').format('YYYY-MM-DD'), // Due 3 days ago
    status: 'Submitted - Late', // Example of a late status
  },
];
// -------------------------

export default function HomeworkScreen() {
  // --- (2) Render Function ---
  const renderHomeworkItem = ({ item }) => {
    const isSubmitted = item.status.includes('Submitted');
    const isLate = item.status.includes('Late');
    const isOverdue = !isSubmitted && dayjs(item.dueDate).isBefore(dayjs(), 'day');

    let statusColor = '#FFA500'; // Orange for Not Submitted (Default)
    let statusIcon = 'alert-circle-outline';
    if (isSubmitted && !isLate) {
      statusColor = '#4CAF50'; // Green for Submitted on time
      statusIcon = 'checkmark-circle-outline';
    } else if (isSubmitted && isLate) {
      statusColor = '#FFC107'; // Yellow for Submitted Late
      statusIcon = 'warning-outline';
    } else if (isOverdue) {
        statusColor = '#F44336'; // Red for Overdue
        statusIcon = 'close-circle-outline';
    }


    return (
      <TouchableOpacity style={styles.homeworkCard}>
        <View style={styles.iconContainer}>
            <Ionicons name="book-outline" size={24} color="#007AFF" />
        </View>
        <View style={styles.homeworkDetails}>
          <Text style={styles.courseName}>{item.course}</Text>
          <Text style={styles.homeworkTitle}>{item.title}</Text>
          <Text style={styles.dueDate}>
            Due: {dayjs(item.dueDate).format('MMM D, YYYY')}
            {isOverdue && <Text style={{ color: statusColor }}> (Overdue)</Text>}
          </Text>
        </View>
        <View style={[styles.statusIndicator, { backgroundColor: statusColor }]}>
           <Ionicons name={statusIcon} size={16} color="#FFFFFF" />
           <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // --- Renders when the list is empty ---
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="checkmark-done-outline" size={40} color="#999" />
      <Text style={styles.emptyText}>No homework assigned right now.</Text>
    </View>
  );

  // --- (3) Main Component ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* --- Header Title --- */}
        <Text style={styles.headerTitle}>Homework</Text>

        {/* --- Homework List --- */}
        <FlatList
          data={MOCK_HOMEWORK}
          renderItem={renderHomeworkItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyList}
          contentContainerStyle={{ paddingTop: 10 }}
        />
      </View>
    </SafeAreaView>
  );
}

// --- (4) Styles ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    marginTop: 10,
  },
  // --- Homework Card ---
  homeworkCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  iconContainer: {
    marginRight: 16,
    backgroundColor: '#E7F0FF', // Light blue background for icon
    padding: 8,
    borderRadius: 8,
  },
  homeworkDetails: {
    flex: 1, // Take available space
  },
  courseName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#007AFF', // Blue theme
    marginBottom: 4,
  },
  homeworkTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  dueDate: {
    fontSize: 13,
    color: '#666',
  },
  // --- Status Indicator ---
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12, // Pill shape
    marginLeft: 10, // Space between details and status
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  // --- Empty List ---
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
  },
});