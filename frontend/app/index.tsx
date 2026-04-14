import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';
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

export default function HomeScreen() {
  const router = useRouter();
  const { xp, level, totalPartsAssembled, totalDiagnosticsCompleted, currentEngineProgress, achievements } =
    useGameStore();

  const currentLevelXP = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextLevelXP = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progressToNextLevel = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.title}>Auto Learning TEST</Text>
          </View>
          <View style={styles.levelBadge}>
            <Ionicons name="ribbon" size={20} color="#FFD700" />
            <Text style={styles.levelText}>Lv.{level}</Text>
          </View>
        </View>

        {/* XP Progress Card */}
        <LinearGradient
          colors={['#1C1C1E', '#2C2C2E']}
          style={styles.xpCard}
        >
          <View style={styles.xpHeader}>
            <View>
              <Text style={styles.xpTitle}>{LEVEL_NAMES[level - 1]}</Text>
              <Text style={styles.xpSubtitle}>
                {xp.toLocaleString()} / {nextLevelXP.toLocaleString()} XP
              </Text>
            </View>
            <View style={styles.xpBadge}>
              <Ionicons name="star" size={24} color="#4ECDC4" />
            </View>
          </View>
          <ProgressBar
            progress={progressToNextLevel}
            height={10}
            colors={['#4ECDC4', '#44CF6C']}
          />
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="construct" size={24} color="#FF6B6B" />
            <Text style={styles.statNumber}>{totalPartsAssembled}</Text>
            <Text style={styles.statLabel}>Parts Built</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="search" size={24} color="#4DABF7" />
            <Text style={styles.statNumber}>{totalDiagnosticsCompleted}</Text>
            <Text style={styles.statLabel}>Diagnostics</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trophy" size={24} color="#FFD700" />
            <Text style={styles.statNumber}>{unlockedAchievements}</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Continue Learning</Text>

        {/* Workshop Training Card */}
        <TouchableOpacity
          testID="workshop-training-card"
          style={styles.moduleCard}
          onPress={() => router.push('/workshop')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#A78BFA20', '#A78BFA05']}
            style={styles.moduleGradient}
          >
            <View style={[styles.moduleIcon, { backgroundColor: '#A78BFA20' }]}>
              <Ionicons name="build" size={32} color="#A78BFA" />
            </View>
            <View style={styles.moduleContent}>
              <Text style={styles.moduleName}>Workshop Training</Text>
              <Text style={styles.moduleDescription}>
                Learn real vehicle systems step-by-step
              </Text>
              <View style={styles.moduleProgress}>
                <ProgressBar
                  progress={0}
                  height={6}
                  colors={['#A78BFA', '#7C3AED']}
                />
                <Text style={[styles.moduleProgressText, { color: '#A78BFA' }]}>
                  0% Complete
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#8E8E93" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Engine Lab Card */}
        <TouchableOpacity
          style={styles.moduleCard}
          onPress={() => router.push('/engine-lab')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#4ECDC420', '#4ECDC405']}
            style={styles.moduleGradient}
          >
            <View style={styles.moduleIcon}>
              <Ionicons name="cog" size={32} color="#4ECDC4" />
            </View>
            <View style={styles.moduleContent}>
              <Text style={styles.moduleName}>Engine Lab</Text>
              <Text style={styles.moduleDescription}>
                Build an engine part by part and learn how each component works
              </Text>
              <View style={styles.moduleProgress}>
                <ProgressBar
                  progress={currentEngineProgress}
                  height={6}
                  colors={['#4ECDC4', '#44CF6C']}
                />
                <Text style={styles.moduleProgressText}>
                  {Math.round(currentEngineProgress)}% Complete
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#8E8E93" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Diagnostics Card */}
        <TouchableOpacity
          style={styles.moduleCard}
          onPress={() => router.push('/diagnostics')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#FF6B6B20', '#FF6B6B05']}
            style={styles.moduleGradient}
          >
            <View style={[styles.moduleIcon, { backgroundColor: '#FF6B6B20' }]}>
              <Ionicons name="search" size={32} color="#FF6B6B" />
            </View>
            <View style={styles.moduleContent}>
              <Text style={styles.moduleName}>Diagnostics Center</Text>
              <Text style={styles.moduleDescription}>
                Learn to identify and troubleshoot common car problems
              </Text>
              <View style={styles.challengeBadge}>
                <Ionicons name="flash" size={14} color="#FFE66D" />
                <Text style={styles.challengeText}>9 Challenges Available</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#8E8E93" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Tuning Card */}
        <TouchableOpacity
          style={styles.moduleCard}
          onPress={() => router.push('/tuning')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#FFE66D20', '#FFE66D05']}
            style={styles.moduleGradient}
          >
            <View style={[styles.moduleIcon, { backgroundColor: '#FFE66D20' }]}>
              <Ionicons name="options" size={32} color="#FFE66D" />
            </View>
            <View style={styles.moduleContent}>
              <Text style={styles.moduleName}>Tuning Simulator</Text>
              <Text style={styles.moduleDescription}>
                Adjust engine parameters and see real-time performance effects
              </Text>
              <View style={styles.challengeBadge}>
                <Ionicons name="speedometer" size={14} color="#4ECDC4" />
                <Text style={[styles.challengeText, { color: '#4ECDC4' }]}>Test Drive Feature</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#8E8E93" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Tips Section */}
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="bulb" size={20} color="#FFE66D" />
            <Text style={styles.tipTitle}>Quick Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Tap on any engine part to learn what it does. Understanding how parts
            work together is key to becoming a skilled mechanic!
          </Text>
        </View>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  levelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFD700',
  },
  xpCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  xpTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  xpSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  xpBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#4ECDC420',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  moduleCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  moduleGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  moduleIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#4ECDC420',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleContent: {
    flex: 1,
    marginLeft: 16,
    marginRight: 8,
  },
  moduleName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  moduleDescription: {
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 18,
    marginBottom: 12,
  },
  moduleProgress: {
    gap: 6,
  },
  moduleProgressText: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: '600',
  },
  challengeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  challengeText: {
    fontSize: 12,
    color: '#FFE66D',
    fontWeight: '600',
  },
  tipCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFE66D',
  },
  tipText: {
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 20,
  },
});
