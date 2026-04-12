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
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';
import { DIAGNOSTIC_CHALLENGES } from '../src/data/engineParts';

type Challenge = typeof DIAGNOSTIC_CHALLENGES[0];

export default function DiagnosticsScreen() {
  const { completedDiagnostics, completeDiagnostic } = useGameStore();
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleChallengePress = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowModal(true);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || !selectedChallenge) return;
    
    const correct = selectedAnswer === selectedChallenge.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct && !completedDiagnostics.includes(selectedChallenge.id)) {
      completeDiagnostic(selectedChallenge.id, selectedChallenge.xpReward);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#44CF6C';
      case 'medium':
        return '#FFE66D';
      case 'hard':
        return '#FF6B6B';
      default:
        return '#8E8E93';
    }
  };

  const completedCount = completedDiagnostics.length;
  const totalCount = DIAGNOSTIC_CHALLENGES.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Diagnostics Center</Text>
          <Text style={styles.subtitle}>Learn to troubleshoot car problems</Text>
        </View>

        {/* Progress Card */}
        <LinearGradient
          colors={['#1C1C1E', '#2C2C2E']}
          style={styles.progressCard}
        >
          <View style={styles.progressHeader}>
            <View style={styles.progressIconContainer}>
              <Ionicons name="search" size={28} color="#FF6B6B" />
            </View>
            <View style={styles.progressInfo}>
              <Text style={styles.progressTitle}>Your Progress</Text>
              <Text style={styles.progressSubtitle}>
                {completedCount} of {totalCount} challenges completed
              </Text>
            </View>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={['#FF6B6B', '#FF8E53']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.progressFill,
                  { width: `${(completedCount / totalCount) * 100}%` },
                ]}
              />
            </View>
          </View>
        </LinearGradient>

        {/* Challenge Categories */}
        <Text style={styles.sectionTitle}>Diagnostic Challenges</Text>

        {DIAGNOSTIC_CHALLENGES.map((challenge) => {
          const isCompleted = completedDiagnostics.includes(challenge.id);
          
          return (
            <TouchableOpacity
              key={challenge.id}
              style={[
                styles.challengeCard,
                isCompleted && styles.completedCard,
              ]}
              onPress={() => handleChallengePress(challenge)}
              activeOpacity={0.7}
            >
              <View style={styles.challengeHeader}>
                <View
                  style={[
                    styles.challengeIcon,
                    { backgroundColor: getDifficultyColor(challenge.difficulty) + '20' },
                  ]}
                >
                  {isCompleted ? (
                    <Ionicons name="checkmark-circle" size={24} color="#44CF6C" />
                  ) : (
                    <Ionicons name="help-circle" size={24} color={getDifficultyColor(challenge.difficulty)} />
                  )}
                </View>
                <View style={styles.challengeContent}>
                  <Text style={[styles.challengeTitle, isCompleted && styles.completedText]}>
                    {challenge.title}
                  </Text>
                  <View style={styles.challengeMeta}>
                    <View
                      style={[
                        styles.difficultyBadge,
                        { backgroundColor: getDifficultyColor(challenge.difficulty) + '20' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.difficultyText,
                          { color: getDifficultyColor(challenge.difficulty) },
                        ]}
                      >
                        {challenge.difficulty.toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.xpBadge}>
                      <Ionicons name="star" size={12} color="#FFD700" />
                      <Text style={styles.xpText}>{challenge.xpReward} XP</Text>
                    </View>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
              </View>
              
              <View style={styles.symptomsContainer}>
                <Text style={styles.symptomsLabel}>Symptoms:</Text>
                <Text style={styles.symptomsText} numberOfLines={2}>
                  {challenge.symptoms.join(' • ')}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Challenge Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowModal(false)}
            >
              <Ionicons name="close" size={24} color="#8E8E93" />
            </TouchableOpacity>

            {selectedChallenge && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <View
                    style={[
                      styles.modalIconContainer,
                      { backgroundColor: getDifficultyColor(selectedChallenge.difficulty) + '20' },
                    ]}
                  >
                    <Ionicons
                      name="car-sport"
                      size={36}
                      color={getDifficultyColor(selectedChallenge.difficulty)}
                    />
                  </View>
                  <Text style={styles.modalTitle}>{selectedChallenge.title}</Text>
                </View>

                <View style={styles.scenarioCard}>
                  <Text style={styles.scenarioLabel}>Scenario</Text>
                  <Text style={styles.scenarioText}>
                    {selectedChallenge.description}
                  </Text>
                </View>

                <View style={styles.symptomsCard}>
                  <Text style={styles.symptomsCardLabel}>Observed Symptoms</Text>
                  {selectedChallenge.symptoms.map((symptom, index) => (
                    <View key={index} style={styles.symptomItem}>
                      <Ionicons name="alert-circle" size={16} color="#FF6B6B" />
                      <Text style={styles.symptomItemText}>{symptom}</Text>
                    </View>
                  ))}
                </View>

                <Text style={styles.questionLabel}>What's the most likely cause?</Text>

                {selectedChallenge.options.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectAnswer = option === selectedChallenge.correctAnswer;
                  const showCorrectHighlight = showResult && isCorrectAnswer;
                  const showWrongHighlight = showResult && isSelected && !isCorrectAnswer;

                  return (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.optionButton,
                        isSelected && !showResult && styles.optionSelected,
                        showCorrectHighlight && styles.optionCorrect,
                        showWrongHighlight && styles.optionWrong,
                      ]}
                      onPress={() => handleAnswerSelect(option)}
                      disabled={showResult}
                    >
                      <View
                        style={[
                          styles.optionRadio,
                          isSelected && !showResult && styles.optionRadioSelected,
                          showCorrectHighlight && styles.optionRadioCorrect,
                          showWrongHighlight && styles.optionRadioWrong,
                        ]}
                      >
                        {(isSelected || showCorrectHighlight) && (
                          <Ionicons
                            name={showResult ? (isCorrectAnswer ? 'checkmark' : 'close') : 'checkmark'}
                            size={14}
                            color="#FFFFFF"
                          />
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optionText,
                          showCorrectHighlight && styles.optionTextCorrect,
                          showWrongHighlight && styles.optionTextWrong,
                        ]}
                      >
                        {selectedChallenge.optionLabels[index]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}

                {!showResult && (
                  <TouchableOpacity
                    style={[
                      styles.submitButton,
                      !selectedAnswer && styles.submitButtonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={!selectedAnswer}
                  >
                    <LinearGradient
                      colors={selectedAnswer ? ['#4ECDC4', '#44CF6C'] : ['#3A3A3C', '#3A3A3C']}
                      style={styles.submitButtonGradient}
                    >
                      <Text
                        style={[
                          styles.submitButtonText,
                          !selectedAnswer && styles.submitButtonTextDisabled,
                        ]}
                      >
                        Submit Answer
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}

                {showResult && (
                  <View style={styles.resultContainer}>
                    <View
                      style={[
                        styles.resultBadge,
                        isCorrect ? styles.resultCorrect : styles.resultWrong,
                      ]}
                    >
                      <Ionicons
                        name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                        size={24}
                        color={isCorrect ? '#44CF6C' : '#FF6B6B'}
                      />
                      <Text
                        style={[
                          styles.resultText,
                          { color: isCorrect ? '#44CF6C' : '#FF6B6B' },
                        ]}
                      >
                        {isCorrect ? 'Correct!' : 'Not Quite'}
                      </Text>
                      {isCorrect && (
                        <Text style={styles.xpEarned}>+{selectedChallenge.xpReward} XP</Text>
                      )}
                    </View>

                    <View style={styles.explanationCard}>
                      <Ionicons name="bulb" size={18} color="#FFE66D" />
                      <Text style={styles.explanationText}>
                        {selectedChallenge.explanation}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.continueButton}
                      onPress={() => setShowModal(false)}
                    >
                      <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#8E8E93',
  },
  progressCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FF6B6B20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressInfo: {
    marginLeft: 14,
  },
  progressTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  progressBarContainer: {
    marginTop: 4,
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#2C2C2E',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  challengeCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  completedCard: {
    backgroundColor: '#1A2F1A',
    borderColor: '#44CF6C30',
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  challengeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  challengeContent: {
    flex: 1,
    marginLeft: 12,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  completedText: {
    color: '#44CF6C',
  },
  challengeMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  xpText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFD700',
  },
  symptomsContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#2C2C2E',
  },
  symptomsLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 4,
  },
  symptomsText: {
    fontSize: 13,
    color: '#B0B0B0',
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    maxHeight: '90%',
  },
  modalClose: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    padding: 8,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  scenarioCard: {
    backgroundColor: '#2C2C2E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  scenarioLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 6,
  },
  scenarioText: {
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  symptomsCard: {
    backgroundColor: '#FF6B6B10',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  symptomsCardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF6B6B',
    marginBottom: 10,
  },
  symptomItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  symptomItemText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  questionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#4ECDC4',
    backgroundColor: '#4ECDC410',
  },
  optionCorrect: {
    borderColor: '#44CF6C',
    backgroundColor: '#44CF6C10',
  },
  optionWrong: {
    borderColor: '#FF6B6B',
    backgroundColor: '#FF6B6B10',
  },
  optionRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#5A5A5C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionRadioSelected: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  optionRadioCorrect: {
    backgroundColor: '#44CF6C',
    borderColor: '#44CF6C',
  },
  optionRadioWrong: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  optionText: {
    fontSize: 15,
    color: '#FFFFFF',
    flex: 1,
  },
  optionTextCorrect: {
    color: '#44CF6C',
  },
  optionTextWrong: {
    color: '#FF6B6B',
  },
  submitButton: {
    marginTop: 10,
    borderRadius: 14,
    overflow: 'hidden',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  submitButtonTextDisabled: {
    color: '#8E8E93',
  },
  resultContainer: {
    marginTop: 16,
  },
  resultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    gap: 10,
  },
  resultCorrect: {
    backgroundColor: '#44CF6C20',
  },
  resultWrong: {
    backgroundColor: '#FF6B6B20',
  },
  resultText: {
    fontSize: 20,
    fontWeight: '700',
  },
  xpEarned: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFD700',
  },
  explanationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE66D10',
    borderRadius: 12,
    padding: 14,
    gap: 10,
    marginBottom: 16,
  },
  explanationText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
  },
  continueButton: {
    backgroundColor: '#2C2C2E',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
