import React, { useState } from 'react';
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
import { useLocalSearchParams, useRouter } from 'expo-router';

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
  const router = useRouter();
  const { taskId, taskTitle } = useLocalSearchParams<{
    taskId: string;
    taskTitle: string;
  }>();

  const isLiftingPoints = taskId === 'identify-lifting-points';

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  /* Fallback for any future tasks that don't have content yet */
  if (!isLiftingPoints) {
    return (
      <SafeAreaView style={s.safe} testID="task-detail-fallback">
        <StatusBar barStyle="light-content" />
        <View style={s.container}>
          <TouchableOpacity
            testID="task-detail-back-btn"
            style={s.backButton}
            onPress={() => router.push('/safety-lifting')}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            <Text style={s.backText}>Safety & Lifting</Text>
          </TouchableOpacity>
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
        {/* Back button */}
        <TouchableOpacity
          testID="task-detail-back-btn"
          style={s.backButton}
          onPress={() => router.push('/safety-lifting')}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          <Text style={s.backText}>Safety & Lifting</Text>
        </TouchableOpacity>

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

        {/* ── Scenario ───────────────────────────────────── */}
        <View style={s.scenarioDivider}>
          <View style={s.dividerLine} />
          <Text style={s.dividerLabel}>SCENARIO</Text>
          <View style={s.dividerLine} />
        </View>

        <View style={s.scenarioCard} testID="scenario-section">
          {/* Situation */}
          <View style={s.scenarioSituationRow}>
            <Ionicons name="car-sport" size={20} color="#FFE66D" />
            <Text style={s.scenarioSituationLabel}>Situation</Text>
          </View>
          <Text style={s.scenarioSituationText}>
            You are about to lift a car and place the jack under the engine sump.
          </Text>

          {/* Question */}
          <Text style={s.scenarioQuestion}>
            What is the most likely outcome?
          </Text>

          {/* Options */}
          {[
            { key: 'A', label: 'Safe lifting point' },
            { key: 'B', label: 'Vehicle damage' },
            { key: 'C', label: 'Increased stability' },
          ].map((opt) => {
            const isSelected = selectedAnswer === opt.key;
            const isCorrect = opt.key === 'B';
            const showCorrectHighlight = submitted && isCorrect;
            const showWrongHighlight = submitted && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={opt.key}
                testID={`scenario-option-${opt.key}`}
                style={[
                  s.optionBtn,
                  isSelected && !submitted && s.optionSelected,
                  showCorrectHighlight && s.optionCorrect,
                  showWrongHighlight && s.optionWrong,
                ]}
                onPress={() => {
                  if (!submitted) setSelectedAnswer(opt.key);
                }}
                activeOpacity={submitted ? 1 : 0.7}
                disabled={submitted}
              >
                <View style={[
                  s.optionLetter,
                  isSelected && !submitted && s.optionLetterSelected,
                  showCorrectHighlight && s.optionLetterCorrect,
                  showWrongHighlight && s.optionLetterWrong,
                ]}>
                  {submitted && isCorrect ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : submitted && isSelected && !isCorrect ? (
                    <Ionicons name="close" size={14} color="#FFFFFF" />
                  ) : (
                    <Text style={[
                      s.optionLetterText,
                      (isSelected && !submitted) && { color: '#FFFFFF' },
                    ]}>
                      {opt.key}
                    </Text>
                  )}
                </View>
                <Text style={[
                  s.optionLabel,
                  showCorrectHighlight && { color: '#44CF6C' },
                  showWrongHighlight && { color: '#FF6B6B' },
                ]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}

          {/* Submit button */}
          {!submitted && (
            <TouchableOpacity
              testID="scenario-submit-btn"
              style={[s.submitBtn, !selectedAnswer && s.submitBtnDisabled]}
              onPress={() => { if (selectedAnswer) setSubmitted(true); }}
              activeOpacity={selectedAnswer ? 0.8 : 1}
              disabled={!selectedAnswer}
            >
              <Text style={[s.submitBtnText, !selectedAnswer && s.submitBtnTextDisabled]}>
                Submit Answer
              </Text>
            </TouchableOpacity>
          )}

          {/* Feedback */}
          {submitted && (
            <View testID="scenario-feedback">
              <View style={[
                s.feedbackBadge,
                selectedAnswer === 'B' ? s.feedbackCorrect : s.feedbackWrong,
              ]}>
                <Ionicons
                  name={selectedAnswer === 'B' ? 'checkmark-circle' : 'close-circle'}
                  size={24}
                  color={selectedAnswer === 'B' ? '#44CF6C' : '#FF6B6B'}
                />
                <Text style={[
                  s.feedbackTitle,
                  { color: selectedAnswer === 'B' ? '#44CF6C' : '#FF6B6B' },
                ]}>
                  {selectedAnswer === 'B' ? 'Correct!' : 'Incorrect'}
                </Text>
              </View>

              <View style={s.explanationCard}>
                <Ionicons name="bulb" size={18} color="#FFE66D" />
                <Text style={s.explanationText}>
                  The engine sump is not designed to support the vehicle's weight
                  and can be damaged, causing unsafe lifting conditions.
                </Text>
              </View>
            </View>
          )}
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
    marginTop: 0,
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

  /* scenario section */
  scenarioDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#2C2C2E',
  },
  dividerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5A5A5C',
    letterSpacing: 1,
  },
  scenarioCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  scenarioSituationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  scenarioSituationLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFE66D',
  },
  scenarioSituationText: {
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 22,
    marginBottom: 20,
  },
  scenarioQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#A78BFA',
    backgroundColor: '#A78BFA10',
  },
  optionCorrect: {
    borderColor: '#44CF6C',
    backgroundColor: '#44CF6C15',
  },
  optionWrong: {
    borderColor: '#FF6B6B',
    backgroundColor: '#FF6B6B15',
  },
  optionLetter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#5A5A5C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionLetterSelected: {
    backgroundColor: '#A78BFA',
    borderColor: '#A78BFA',
  },
  optionLetterCorrect: {
    backgroundColor: '#44CF6C',
    borderColor: '#44CF6C',
  },
  optionLetterWrong: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8E8E93',
  },
  optionLabel: {
    fontSize: 15,
    color: '#FFFFFF',
    flex: 1,
  },
  submitBtn: {
    backgroundColor: '#A78BFA',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtnDisabled: {
    backgroundColor: '#2C2C2E',
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  submitBtnTextDisabled: {
    color: '#5A5A5C',
  },
  feedbackBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginTop: 16,
    marginBottom: 12,
    gap: 10,
  },
  feedbackCorrect: {
    backgroundColor: '#44CF6C15',
  },
  feedbackWrong: {
    backgroundColor: '#FF6B6B15',
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  explanationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE66D10',
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  explanationText: {
    flex: 1,
    fontSize: 14,
    color: '#E0E0E0',
    lineHeight: 21,
  },
});
