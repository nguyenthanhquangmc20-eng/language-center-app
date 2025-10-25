import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  StyleSheet, View, Text, SafeAreaView, ScrollView, TextInput, TouchableOpacity, Button, StatusBar, Dimensions, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { useFocusEffect } from '@react-navigation/native';
import { t } from '../services/i18n';
import i18n from '../services/i18n';

const PRIMARY_BLUE = '#007AFF';
const LIGHT_BLUE = '#E7F0FF';

// Mock data - Ideally fetch based on route.params.lessonId and use translation keys
const MOCK_LESSON = {
  title: 'Lesson 3: Ordering Food',
  reading: {
    title: 'Reading: At the Restaurant',
    passage: 'Jean: Bonjour! Une table pour deux, s\'il vous plaît.\nServeur: Oui, suivez-moi.\nJean: Merci. Je voudrais le menu.\nServeur: Voilà. Que désirez-vous boire?\nSophie: Un jus d\'orange, s\'il vous plaît.\nJean: Et pour moi, un café.',
    questions: [
      { id: 'q1', q: 'How many people are dining?', options: ['One', 'Two', 'Three'], correct: 'Two', answer: null },
      { id: 'q2', q: 'What does Sophie order to drink?', options: ['Coffee', 'Water', 'Orange juice'], correct: 'Orange juice', answer: null },
    ],
  },
  listening: {
    title: 'Listening: Coffee Shop Dialogue',
    audioUri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Sample audio
    prompt: 'Listen to the dialogue and answer the questions below.',
    questions: [
      { id: 'lq1', q: 'What kind of coffee did the customer order?', options: ['Latte', 'Espresso', 'Cappuccino'], correct: 'Latte', answer: null },
      { id: 'lq2', q: 'Did the customer want milk?', options: ['Yes', 'No', 'Not mentioned'], correct: 'Yes', answer: null },
    ],
  },
  writing: {
    title: 'Writing: Your Order',
    prompt: 'Write 3 sentences ordering your favorite meal and drink in French.',
  },
};

// --- Reading Tab ---
const ReadingRoute = ({ readingData, onAnswer }) => (
  <ScrollView style={styles.tabContentContainer} contentContainerStyle={{ paddingBottom: 20 }}>
    <Text style={styles.sectionTitle}>📖 {t('lesson.readingTitle', { defaultValue: readingData.title })}</Text>
    <Text style={styles.passageText}>{readingData.passage}</Text>
    <Text style={styles.subHeader}>{t('lesson.comprehension')}</Text>
    {readingData.questions.map((item) => (
       <View key={item.id} style={styles.questionContainer}>
         <Text style={styles.questionText}>{item.q}</Text>
         <View style={styles.optionsContainer}>
           {item.options.map((option) => (
             <TouchableOpacity key={option} style={[ styles.optionButton, item.answer === option && styles.optionSelected ]} onPress={() => onAnswer('reading', item.id, option)}>
               <Text style={[ styles.optionText, item.answer === option && styles.optionTextSelected ]}>{option}</Text>
             </TouchableOpacity>
           ))}
         </View>
         {item.answer && (<Text style={item.answer === item.correct ? styles.feedbackCorrect : styles.feedbackIncorrect}>{item.answer === item.correct ? t('lesson.correct') : `${t('lesson.incorrect')} (${t('lesson.correctAnswer')}: ${item.correct})`}</Text>)}
       </View>
    ))}
  </ScrollView>
);

// --- Listening Tab ---
const ListeningRoute = ({ listeningData, onAnswer }) => {
    const [sound, setSound] = useState();
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Play/Pause/StatusUpdate/Unload logic (as previously defined)
    const playSound = async () => {
        setIsLoading(true);
        try {
          if (sound) { await sound.replayAsync(); setIsPlaying(true); }
          else {
            const { sound: newSound } = await Audio.Sound.createAsync({ uri: listeningData.audioUri }, { shouldPlay: true });
            newSound.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate); setSound(newSound); setIsPlaying(true);
          }
        } catch (e) { console.error("Error playing sound", e); }
        finally { setIsLoading(false); }
    };
    const pauseSound = async () => { if (sound) { await sound.pauseAsync(); setIsPlaying(false); } };
    const onPlaybackStatusUpdate = (status) => {
        if (!status.isLoaded) { setIsPlaying(false); return; }
        setIsPlaying(status.isPlaying);
        if (status.didJustFinish) { setIsPlaying(false); sound?.setPositionAsync(0); }
    };
    useEffect(() => { return sound ? () => { sound.unloadAsync(); } : undefined; }, [sound]);

    return (
        <ScrollView style={styles.tabContentContainer} contentContainerStyle={{ paddingBottom: 20 }}>
            <Text style={styles.sectionTitle}>🎧 {t('lesson.listeningTitle', { defaultValue: listeningData.title })}</Text>
            <Text style={styles.promptText}>{t('lesson.listeningPrompt', { defaultValue: listeningData.prompt })}</Text>
            <TouchableOpacity style={styles.playButton} onPress={isPlaying ? pauseSound : playSound} disabled={isLoading}>
                {isLoading ? (<ActivityIndicator size="small" color={PRIMARY_BLUE} />) : (<Ionicons name={isPlaying ? "pause-circle" : "play-circle"} size={40} color={PRIMARY_BLUE} />)}
                <Text style={styles.playButtonText}>{isLoading ? t('common.loading') : (isPlaying ? t('lesson.pauseAudio') : t('lesson.playAudio'))}</Text>
            </TouchableOpacity>
            <Text style={styles.subHeader}>{t('lesson.comprehension')}</Text>
            {listeningData.questions.map((item) => (
                <View key={item.id} style={styles.questionContainer}>
                    <Text style={styles.questionText}>{item.q}</Text>
                    <View style={styles.optionsContainer}>
                        {item.options.map((option) => (
                            <TouchableOpacity key={option} style={[styles.optionButton, item.answer === option && styles.optionSelected]} onPress={() => onAnswer('listening', item.id, option)}>
                                <Text style={[styles.optionText, item.answer === option && styles.optionTextSelected]}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                     {item.answer && (<Text style={item.answer === item.correct ? styles.feedbackCorrect : styles.feedbackIncorrect}>{item.answer === item.correct ? t('lesson.correct') : `${t('lesson.incorrect')} (${t('lesson.correctAnswer')}: ${item.correct})`}</Text>)}
                </View>
            ))}
        </ScrollView>
    );
};

// --- Writing Tab ---
const WritingRoute = ({ writingData }) => {
  const [studentWriting, setStudentWriting] = useState('');
  return (
    <ScrollView style={styles.tabContentContainer} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.sectionTitle}>✍️ {t('lesson.writingTitle', { defaultValue: writingData.title })}</Text>
      <Text style={styles.promptText}>{t('lesson.writingPrompt', { defaultValue: writingData.prompt })}</Text>
      <TextInput style={styles.writingInput} placeholder={t('lesson.writingPlaceholder')} multiline value={studentWriting} onChangeText={setStudentWriting} textAlignVertical="top"/>
      <Button title={t('lesson.submitWriting')} onPress={() => alert('Submit action needed')} color={PRIMARY_BLUE} />
    </ScrollView>
  );
};

// --- Main Screen ---
export default function LessonDetailScreen({ route, navigation }) {
    const [lessonData, setLessonData] = useState(MOCK_LESSON);
    const [index, setIndex] = useState(0);
    const [localeVersion, setLocaleVersion] = useState(0);

    useFocusEffect(useCallback(() => {
        setLocaleVersion(prev => prev + 1);
        const titleFromRoute = route.params?.lessonTitle;
        navigation.setOptions({ title: titleFromRoute || t('lesson.defaultTitle') });
    }, [navigation, route.params?.lessonTitle]));

    const routes = useMemo(() => [
        { key: 'reading', title: t('lesson.reading') },
        { key: 'listening', title: t('lesson.listening') },
        { key: 'writing', title: t('lesson.writing') },
    ], [localeVersion]);

    const handleAnswer = (sectionKey, questionId, selectedOption) => {
        setLessonData(prevData => {
            const updatedQuestions = prevData[sectionKey].questions.map(q =>
                q.id === questionId ? { ...q, answer: selectedOption } : q
            );
            return { ...prevData, [sectionKey]: { ...prevData[sectionKey], questions: updatedQuestions } };
        });
    };

    const renderScene = useCallback(SceneMap({
        reading: () => <ReadingRoute readingData={lessonData.reading} onAnswer={handleAnswer} />,
        listening: () => <ListeningRoute listeningData={lessonData.listening} onAnswer={handleAnswer} />,
        writing: () => <WritingRoute writingData={lessonData.writing} />,
    }), [lessonData]); // Rerender scenes if lessonData changes (e.g. answers)

    const renderTabBar = props => (
        <TabBar {...props} indicatorStyle={styles.tabIndicator} style={styles.tabBar} labelStyle={styles.tabLabel} activeColor={PRIMARY_BLUE} inactiveColor={'#555'} />
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <TabView navigationState={{ index, routes }} renderScene={renderScene} onIndexChange={setIndex} initialLayout={initialLayout} renderTabBar={renderTabBar} key={localeVersion} />
        </SafeAreaView>
    );
}

const initialLayout = { width: Dimensions.get('window').width };

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  tabBar: { backgroundColor: '#ffffff', elevation: 1, shadowOpacity: 0.1, shadowOffset: { width: 0, height: 1 } },
  tabIndicator: { backgroundColor: PRIMARY_BLUE, height: 3 },
  tabLabel: { fontSize: 14, fontWeight: '600', textTransform: 'capitalize' },
  tabContentContainer: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  subHeader: { fontSize: 16, fontWeight: 'bold', color: '#555', marginTop: 15, marginBottom: 8 },
  passageText: { fontSize: 16, lineHeight: 24, color: '#444', marginBottom: 15 },
  promptText: { fontSize: 15, color: '#666', marginBottom: 12, lineHeight: 22 },
  questionContainer: { backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 } },
  questionText: { fontSize: 16, fontWeight: '500', color: '#333', marginBottom: 10 },
  optionsContainer: {},
  optionButton: { backgroundColor: '#f0f0f0', paddingVertical: 10, paddingHorizontal: 15, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e0e0e0' },
  optionSelected: { backgroundColor: PRIMARY_BLUE, borderColor: PRIMARY_BLUE },
  optionText: { fontSize: 15, color: '#333' },
  optionTextSelected: { color: '#fff', fontWeight: '600' },
  feedbackCorrect: { marginTop: 5, color: 'green', fontWeight: 'bold' },
  feedbackIncorrect: { marginTop: 5, color: 'red', fontWeight: 'bold' },
  playButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: LIGHT_BLUE, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  playButtonText: { marginLeft: 8, fontSize: 16, fontWeight: '600', color: PRIMARY_BLUE },
  writingInput: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, minHeight: 120, marginBottom: 12, textAlignVertical: 'top' },
});