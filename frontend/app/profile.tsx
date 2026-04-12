import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';
import { AchievementBadge } from '../src/components/AchievementBadge';
import { ProgressBar } from '../src/components/ProgressBar';

const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 12000];
const LEVEL_NAMES = [
  'Beginner',
  'Apprentice',
  'Junior Mechanic',
  'Mechanic',
  'Senior Mechanic',
  'Expert',
  'Master Mechanic',
  'Grand Master',
  'Legend',
  'Ultimate',
];

export default function ProfileScreen() {
  const {
    xp,
    level,
    totalPartsAssembled,
    totalDiagnosticsCompleted,
    achievements,
    placedParts,
    completedDiagnostics,
    resetProgress,
  } = useGameStore();

  const currentLevelXP = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextLevelXP = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progressToNextLevel = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const lockedAchievements = achievements.filter((a) => !a.unlocked);

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetProgress(),
        },
      ]
    );
  };

  const getTimePlayedText = () => {
    // Estimate based on actions taken
    const estimatedMinutes = (totalPartsAssembled * 2) + (totalDiagnosticsCompleted * 3);
    if (estimatedMinutes < 60) {
      return `${estimatedMinutes} min`;
    }
    const hours = Math.floor(estimatedMinutes / 60);
    const mins = estimatedMinutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* Level Card */}
        <LinearGradient
          colors={['#1C1C1E', '#2C2C2E']}
          style={styles.levelCard}
        >
          <View style={styles.levelHeader}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#4ECDC4', '#44CF6C']}
                style={styles.avatar}
              >
                <Ionicons name="person" size={40} color="#FFFFFF" />
              </LinearGradient>
              <View style={styles.levelBadge}>
                <Text style={styles.levelBadgeText}>{level}</Text>
              </View>
            </View>
            <View style={styles.levelInfo}>
              <Text style={styles.levelTitle}>{LEVEL_NAMES[level - 1]}</Text>
              <Text style={styles.xpText}>{xp.toLocaleString()} XP Total</Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressLabel}>
              <Text style={styles.progressLabelText}>Progress to Level {level + 1}</Text>
              <Text style={styles.progressXP}>
                {(xp - currentLevelXP).toLocaleString()} / {(nextLevelXP - currentLevelXP).toLocaleString()} XP
              </Text>
            </View>
            <ProgressBar
              progress={progressToNextLevel}
              height={10}
              colors={['#4ECDC4', '#44CF6C']}
            />
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <Text style={styles.sectionTitle}>Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#4ECDC420' }]}>
              <Ionicons name="cog" size={24} color="#4ECDC4" />
            </View>
            <Text style={styles.statValue}>{totalPartsAssembled}</Text>
            <Text style={styles.statLabel}>Parts Built</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#FF6B6B20' }]}>
              <Ionicons name="search" size={24} color="#FF6B6B" />
            </View>
            <Text style={styles.statValue}>{totalDiagnosticsCompleted}</Text>
            <Text style={styles.statLabel}>Diagnostics</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#FFD70020' }]}>
              <Ionicons name="trophy" size={24} color="#FFD700" />
            </View>
            <Text style={styles.statValue}>{unlockedAchievements.length}</Text>
            <Text style={styles.statLabel}>Achievements</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#4DABF720' }]}>
              <Ionicons name="time" size={24} color="#4DABF7" />
            </View>
            <Text style={styles.statValue}>{getTimePlayedText()}</Text>
            <Text style={styles.statLabel}>Est. Time</Text>
          </View>
        </View>

        {/* Achievements Section */}
        <Text style={styles.sectionTitle}>Achievements</Text>
        
        {unlockedAchievements.length > 0 && (
          <View style={styles.achievementsSection}>
            <Text style={styles.achievementSubtitle}>Unlocked</Text>
            <View style={styles.achievementsGrid}>
              {unlockedAchievements.map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} size="medium" />
              ))}
            </View>
          </View>
        )}

        {lockedAchievements.length > 0 && (
          <View style={styles.achievementsSection}>
            <Text style={styles.achievementSubtitle}>Locked</Text>
            <View style={styles.achievementsGrid}>
              {lockedAchievements.map((achievement) => (
                <View key={achievement.id} style={styles.lockedAchievement}>
                  <AchievementBadge achievement={achievement} size="medium" />
                  <Text style={styles.lockedHint}>{achievement.description}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Module Progress */}
        <Text style={styles.sectionTitle}>Module Progress</Text>
        <View style={styles.moduleCard}>
          <View style={styles.moduleHeader}>
            <Ionicons name="cog" size={24} color="#4ECDC4" />
            <Text style={styles.moduleName}>Engine Lab</Text>
            <Text style={styles.moduleProgress}>{placedParts.length}/8</Text>
          </View>
          <ProgressBar
            progress={(placedParts.length / 8) * 100}
            height={8}
            colors={['#4ECDC4', '#44CF6C']}
          />
        </View>
        <View style={styles.moduleCard}>
          <View style={styles.moduleHeader}>
            <Ionicons name="search" size={24} color="#FF6B6B" />
            <Text style={styles.moduleName}>Diagnostics</Text>
            <Text style={styles.moduleProgress}>{completedDiagnostics.length}/6</Text>
          </View>
          <ProgressBar
            progress={(completedDiagnostics.length / 6) * 100}
            height={8}
            colors={['#FF6B6B', '#FF8E53']}
          />
        </View>

        {/* Reset Button */}
        <TouchableOpacity style={styles.resetButton} onPress={handleResetProgress}>
          <Ionicons name="refresh" size={20} color="#FF6B6B" />
          <Text style={styles.resetButtonText}>Reset Progress</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  levelCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#FFD700',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#1C1C1E',
  },
  levelBadgeText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#000000',
  },
  levelInfo: {
    marginLeft: 16,
  },
  levelTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  xpText: {
    fontSize: 15,
    color: '#8E8E93',
  },
  progressSection: {
    gap: 8,
  },
  progressLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabelText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  progressXP: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4ECDC4',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 28,
  },
  statItem: {
    width: '48%',
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#8E8E93',
  },
  achievementsSection: {
    marginBottom: 20,
  },
  achievementSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 12,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  lockedAchievement: {
    alignItems: 'center',
    width: 90,
  },
  lockedHint: {
    fontSize: 10,
    color: '#5A5A5C',
    textAlign: 'center',
    marginTop: 4,
  },
  moduleCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  moduleName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  moduleProgress: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#FF6B6B30',
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  bottomSpacer: {
    height: 30,
  },
});
