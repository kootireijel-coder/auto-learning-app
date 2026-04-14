import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';

export default function TaskDetailScreen() {
  const { taskId, taskTitle } = useLocalSearchParams<{ taskId: string; taskTitle: string }>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="locate" size={32} color="#A78BFA" />
          </View>
          <Text style={styles.title}>{taskTitle || 'Task Detail'}</Text>
          <Text style={styles.subtitle}>Safety & Lifting</Text>
        </View>

        {/* Placeholder */}
        <View style={styles.placeholder}>
          <Ionicons name="document-text" size={40} color="#3A3A3C" />
          <Text style={styles.placeholderTitle}>Task Content</Text>
          <Text style={styles.placeholderText}>
            Scenarios and learning content for this task will appear here.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#A78BFA20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#A78BFA',
    fontWeight: '500',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 120,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#5A5A5C',
    marginTop: 16,
    marginBottom: 6,
  },
  placeholderText: {
    fontSize: 14,
    color: '#3A3A3C',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
