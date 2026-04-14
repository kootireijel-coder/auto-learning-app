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

export default function SafetyLiftingScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={32} color="#A78BFA" />
          </View>
          <Text style={styles.title}>Safety & Lifting</Text>
          <Text style={styles.subtitle}>
            Learn safe workshop practices and how to lift a vehicle properly
          </Text>
        </View>

        {/* Placeholder */}
        <View style={styles.placeholder}>
          <Ionicons name="construct" size={40} color="#3A3A3C" />
          <Text style={styles.placeholderTitle}>Module Content</Text>
          <Text style={styles.placeholderText}>
            Tasks and scenarios for this module will appear here.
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
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 22,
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
