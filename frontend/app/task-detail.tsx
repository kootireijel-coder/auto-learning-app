import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';

/* ── bullet list helper ─────────────────────────────── */
const Bullet = ({ text, color = '#B0B0B0' }: { text: string; color?: string }) => (
  <View style={s.bulletRow}>
    <View style={[s.bulletDot, { backgroundColor: color }]} />
    <Text style={[s.bulletText, { color }]}>{text}</Text>
  </View>
);

/* ── section card wrapper ────────────────────────────── */
const Section = ({
  icon,
  iconColor,
  title,
  children,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  title: string;
  children: React.ReactNode;
}) => (
  <View style={s.section}>
    <View style={s.sectionHeader}>
      <Ionicons name={icon} size={18} color={iconColor} />
      <Text style={[s.sectionTitle, { color: iconColor }]}>{title}</Text>
    </View>
    {children}
  </View>
);

/* ── screen ──────────────────────────────────────────── */
export default function TaskDetailScreen() {
  const { taskId, taskTitle } = useLocalSearchParams<{
    taskId: string;
    taskTitle: string;
  }>();

  const isLiftingPoints = taskId === 'identify-lifting-points';

  /* Fallback for any future tasks that don't have content yet */
  if (!isLiftingPoints) {
    return (
      <SafeAreaView style={s.safe} testID="task-detail-fallback">
        <StatusBar barStyle="light-content" />
        <View style={s.container}>
          <View style={s.header}>
            <View style={s.iconBox}>
              <Ionicons name="document-text" size={32} color="#A78BFA" />
            </View>
            <Text style={s.title} testID="task-title">{taskTitle || 'Task Detail'}</Text>
            <Text style={s.badge}>Safety & Lifting</Text>
          </View>
          <View style={s.placeholder} testID="placeholder-content">
            <Ionicons name="construct" size={40} color="#3A3A3C" />
            <Text style={s.phTitle}>Task Content</Text>
            <Text style={s.phText}>
              Scenarios and learning content for this task will appear here.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  /* ── Identify Lifting Points content ───────────────── */
  return (
    <SafeAreaView style={s.safe} testID="task-detail-lifting-points">
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={s.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.header}>
          <View style={s.iconBox}>
            <Ionicons name="locate" size={32} color="#A78BFA" />
          </View>
          <Text style={s.title} testID="task-title">Identify Lifting Points</Text>
          <Text style={s.badge}>Safety & Lifting</Text>
        </View>

        {/* 1 ─ What it is */}
        <View testID="section-what-it-is">
          <Section icon="information-circle" iconColor="#4DABF7" title="What It Is">
            <Text style={s.body}>
              Identifying the correct structural points on a vehicle where it is
              safe to lift using a jack or hoist.
            </Text>
          </Section>
        </View>

        {/* 2 ─ Key Points */}
        <View testID="section-key-points">
          <Section icon="key" iconColor="#4ECDC4" title="Key Points">
            <Bullet text="Use manufacturer-recommended lifting points" color="#D0D0D0" />
            <Bullet text="Common points include reinforced chassis rails and crossmembers" color="#D0D0D0" />
            <Bullet text="Unibody and ladder chassis vehicles have different lifting areas" color="#D0D0D0" />
          </Section>
        </View>

        {/* 3 ─ Common Mistakes */}
        <View testID="section-common-mistakes">
          <Section icon="close-circle" iconColor="#FF6B6B" title="Common Mistakes">
            <Bullet text="Jacking on the engine sump" color="#E0A0A0" />
            <Bullet text="Lifting on weak body panels" color="#E0A0A0" />
            <Bullet text="Guessing lifting points without checking" color="#E0A0A0" />
          </Section>
        </View>

        {/* 4 ─ Risks */}
        <View testID="section-risks">
          <Section icon="warning" iconColor="#FFE66D" title="Risks">
            <Bullet text="Vehicle damage" color="#E0D090" />
            <Bullet text="Vehicle slipping off jack" color="#E0D090" />
            <Bullet text="Serious injury" color="#E0D090" />
          </Section>
        </View>

        {/* 5 ─ How to Test */}
        <View testID="section-how-to-test">
          <Section icon="checkmark-circle" iconColor="#44CF6C" title="How to Test">
            <Bullet text="Visually inspect for reinforced metal points" color="#B0D8B0" />
            <Bullet text="Confirm stability after lifting" color="#B0D8B0" />
            <Bullet text="Compare both sides for correct placement" color="#B0D8B0" />
          </Section>
        </View>

        {/* 6 ─ Why it matters */}
        <View testID="section-why-it-matters">
          <Section icon="heart" iconColor="#A78BFA" title="Why It Matters">
            <Text style={s.body}>
              Correct lifting prevents damage and ensures safety while working
              under the vehicle.
            </Text>
          </Section>
        </View>

        <View style={s.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ── styles ──────────────────────────────────────────── */
const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  /* header */
  header: {
    marginTop: 20,
    marginBottom: 24,
  },
  iconBox: {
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
  badge: {
    fontSize: 14,
    color: '#A78BFA',
    fontWeight: '500',
  },

  /* section cards */
  section: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
  },

  /* body text */
  body: {
    fontSize: 14,
    color: '#B0B0B0',
    lineHeight: 22,
  },

  /* bullet items */
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },

  /* placeholder (fallback) */
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 120,
  },
  phTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#5A5A5C',
    marginTop: 16,
    marginBottom: 6,
  },
  phText: {
    fontSize: 14,
    color: '#3A3A3C',
    textAlign: 'center',
    paddingHorizontal: 40,
  },

  spacer: {
    height: 30,
  },
});
