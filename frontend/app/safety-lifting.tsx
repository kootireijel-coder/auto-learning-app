import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface Task {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  status: 'available' | 'locked';
}

const TASKS: Task[] = [
  {
    id: 'identify-lifting-points',
    step: 1,
    title: 'Identify Lifting Points',
    description: 'Find the correct spots to place jacks and stands',
    icon: 'locate',
    status: 'available',
  },
  {
    id: 'use-hydraulic-jack',
    step: 2,
    title: 'Use Hydraulic Jack',
    description: 'Safely raise a vehicle using a floor jack',
    icon: 'arrow-up-circle',
    status: 'locked',
  },
  {
    id: 'use-axle-stands',
    step: 3,
    title: 'Use Axle Stands',
    description: 'Secure the vehicle on axle stands after lifting',
    icon: 'triangle',
    status: 'locked',
  },
  {
    id: 'safety-precautions',
    step: 4,
    title: 'Safety Precautions',
    description: 'PPE, wheel chocks, and workspace checks',
    icon: 'alert-circle',
    status: 'locked',
  },
  {
    id: '2-post-hoist',
    step: 5,
    title: '2-Post Hoist',
    description: 'Operating a two-post vehicle lift correctly',
    icon: 'resize',
    status: 'locked',
  },
  {
    id: '4-post-hoist',
    step: 6,
    title: '4-Post Hoist',
    description: 'Drive-on ramp lifts for heavier work',
    icon: 'grid',
    status: 'locked',
  },
];

export default function SafetyLiftingScreen() {
  const router = useRouter();

  const handleTaskPress = (task: Task) => {
    if (task.status === 'available') {
      router.push({ pathname: '/task-detail', params: { taskId: task.id, taskTitle: task.title } });
    }
  };

  const availableCount = TASKS.filter((t) => t.status === 'available').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity
          testID="safety-lifting-back-btn"
          style={styles.backButton}
          onPress={() => router.push('/workshop')}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          <Text style={styles.backText}>Workshop</Text>
        </TouchableOpacity>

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

        {/* Task count */}
        <Text style={styles.countText}>
          {availableCount} of {TASKS.length} tasks available
        </Text>

        {/* Task list */}
        {TASKS.map((task) => {
          const isAvailable = task.status === 'available';

          return (
            <TouchableOpacity
              key={task.id}
              testID={`task-${task.id}`}
              style={[styles.taskCard, !isAvailable && styles.taskCardLocked]}
              onPress={() => handleTaskPress(task)}
              activeOpacity={isAvailable ? 0.7 : 1}
              disabled={!isAvailable}
            >
              {/* Step number */}
              <View style={[styles.stepBadge, isAvailable && styles.stepBadgeActive]}>
                <Text style={[styles.stepText, isAvailable && styles.stepTextActive]}>
                  {task.step}
                </Text>
              </View>

              {/* Icon */}
              <View style={[styles.taskIcon, isAvailable ? styles.taskIconAvailable : styles.taskIconLocked]}>
                <Ionicons
                  name={isAvailable ? task.icon : 'lock-closed'}
                  size={22}
                  color={isAvailable ? '#A78BFA' : '#3A3A3C'}
                />
              </View>

              {/* Content */}
              <View style={styles.taskContent}>
                <Text style={[styles.taskTitle, !isAvailable && styles.taskTitleLocked]}>
                  {task.title}
                </Text>
                <Text style={[styles.taskDesc, !isAvailable && styles.taskDescLocked]}>
                  {task.description}
                </Text>
              </View>

              {/* Right side */}
              {isAvailable ? (
                <Ionicons name="chevron-forward" size={20} color="#A78BFA" />
              ) : (
                <View style={styles.lockedBadge}>
                  <Text style={styles.lockedBadgeText}>Locked</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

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
    marginTop: 0,
    marginBottom: 8,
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
  countText: {
    fontSize: 13,
    color: '#5A5A5C',
    marginBottom: 20,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  taskCardLocked: {
    opacity: 0.5,
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  stepBadgeActive: {
    backgroundColor: '#A78BFA30',
  },
  stepText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5A5A5C',
  },
  stepTextActive: {
    color: '#A78BFA',
  },
  taskIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  taskIconAvailable: {
    backgroundColor: '#A78BFA20',
  },
  taskIconLocked: {
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  taskContent: {
    flex: 1,
    marginRight: 8,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  taskTitleLocked: {
    color: '#5A5A5C',
  },
  taskDesc: {
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 16,
  },
  taskDescLocked: {
    color: '#3A3A3C',
  },
  lockedBadge: {
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  lockedBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#5A5A5C',
  },
  bottomSpacer: {
    height: 30,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
    marginBottom: 8,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
