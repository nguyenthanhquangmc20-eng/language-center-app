import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import LearningResultsScreen from '../screens/LearningResultsScreen';
import TuitionScreen from '../screens/TuitionScreen';
import LessonSelectionScreen from '../screens/LessonSelectionScreen';
import BankSelectionScreen from '../screens/BankSelectionScreen';
import PaymentInfoScreen from '../screens/PaymentInfoScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import { t } from '../services/i18n';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Schedule" component={ScheduleScreen} options={{ title: t('schedule.title', { defaultValue: 'My Schedule' }) }}/>
      <Stack.Screen name="LearningResults" component={LearningResultsScreen} options={{ title: t('results.title', { defaultValue: 'My Learning Results' }) }} />
      <Stack.Screen name="Tuition" component={TuitionScreen} options={{ title: t('tuition.title', { defaultValue: 'My Tuition' }) }} />
      <Stack.Screen name="LessonSelection" component={LessonSelectionScreen} options={{ title: t('lessonSelection.title', { defaultValue: 'Select Lesson' }) }} />
      <Stack.Screen name="BankSelection" component={BankSelectionScreen} options={{ title: t('payment.selectBankTitle', { defaultValue: 'Select Bank' }) }} />
      <Stack.Screen name="PaymentInfo" component={PaymentInfoScreen} options={{ title: t('payment.paymentInfoTitle', { defaultValue: 'Payment Details' }) }} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="LessonDetail"
        component={LessonDetailScreen}
        options={({ route }) => ({ title: route.params?.lessonTitle || t('lesson.defaultTitle') })}
      />
    </Stack.Navigator>
  );
}