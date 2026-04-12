import React, { useState, useRef } from 'react';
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
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';
import { DIAGNOSTIC_CHALLENGES, DiagnosticChallenge } from '../src/data/engineParts';

export default function DiagnosticsScreen() {
  const { completedDiagnostics, completeDiagnostic } = useGameStore();
  const [selectedChallenge, setSelectedChallenge] = useState<DiagnosticChallenge | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // Animation refs
  const resultScale = useRef(new Animated.Value(0)).current;
  const shakeAnimation = useRef(new Animated.Value(0)).current;

  const handleChallengePress = (challenge: DiagnosticChallenge) => {
    setSelectedChallenge(challenge);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowModal(true);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const playResultAnimation = (correct: boolean) => {
    resultScale.setValue(0);
    
    if (correct) {
      Animated.spring(resultScale, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }).start();
    } else {
      // Shake animation for wrong answer
      Animated.sequence([
        Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
      
      Animated.spring(resultScale, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswer || !selectedChallenge) return;
    
    const correct = selectedAnswer === selectedChallenge.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    playResultAnimation(correct);
    
    if (correct && !completedDiagnostics.includes(selectedChallenge.id)) {
      completeDiagnostic(selectedChallenge.id, selectedChallenge.xpReward);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#44CF6C';
      case 'medium': return '#FFE66D';
      case 'hard': return '#FF6B6B';
      default: return '#8E8E93';
    }
  };

  const getDifficultyIcon = (difficulty: string): keyof typeof Ionicons.glyphMap => {
    switch (difficulty) {
      case 'easy': return 'leaf';
      case 'medium': return 'flame';
      case 'hard': return 'skull';
      default: return 'help';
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
          <Text style={styles.subtitle}>Learn to troubleshoot like a pro</Text>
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
                {completedCount} of {totalCount} challenges mastered
              </Text>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeText}>
                {Math.round((completedCount / totalCount) * 100)}%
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

        {/* Learning Tip */}
        <View style={styles.tipCard}>
          <Ionicons name="school" size={18} color="#4DABF7" />
          <Text style={styles.tipText}>
            Even wrong answers teach you something! Read the explanations to understand why each symptom points to a specific problem.
          </Text>
        </View>

        {/* Challenges by Difficulty */}
        {['easy', 'medium', 'hard'].map((difficulty) => {
          const challenges = DIAGNOSTIC_CHALLENGES.filter(c => c.difficulty === difficulty);
          if (challenges.length === 0) return null;
          
          return (
            <View key={difficulty}>
              <View style={styles.difficultyHeader}>
                <Ionicons 
                  name={getDifficultyIcon(difficulty)} 
                  size={18} 
                  color={getDifficultyColor(difficulty)} 
                />
                <Text style={[styles.difficultyTitle, { color: getDifficultyColor(difficulty) }]}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Challenges
                </Text>
              </View>
              
              {challenges.map((challenge) => {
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
                      <View style={[
                        styles.challengeIcon,
                        { backgroundColor: getDifficultyColor(challenge.difficulty) + '20' },
                      ]}>
                        {isCompleted ? (
                          <Ionicons name="checkmark-circle" size={26} color="#44CF6C" />
                        ) : (
                          <Ionicons name="car-sport" size={26} color={getDifficultyColor(challenge.difficulty)} />
                        )}
                      </View>
                      <View style={styles.challengeContent}>
                        <Text style={[styles.challengeTitle, isCompleted && styles.completedText]}>
                          {challenge.title}
                        </Text>
                        <View style={styles.rewardBadge}>
                          <Ionicons name="star" size={14} color="#FFD700" />
                          <Text style={styles.rewardText}>{challenge.xpReward} XP</Text>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={22} color="#5A5A5C" />
                    </View>
                    
                    <View style={styles.symptomsPreview}>
                      {challenge.symptoms.slice(0, 3).map((symptom, index) => (
                        <View key={index} style={styles.symptomChip}>
                          <Text style={styles.symptomChipText}>{symptom}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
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
                  <View style={[
                    styles.modalIconContainer,
                    { backgroundColor: getDifficultyColor(selectedChallenge.difficulty) + '20' },
                  ]}>
                    <Ionicons
                      name="car-sport"
                      size={40}
                      color={getDifficultyColor(selectedChallenge.difficulty)}
                    />
                  </View>
                  <Text style={styles.modalTitle}>{selectedChallenge.title}</Text>
                  <View style={[
                    styles.difficultyBadge,
                    { backgroundColor: getDifficultyColor(selectedChallenge.difficulty) + '20' },
                  ]}>
                    <Ionicons 
                      name={getDifficultyIcon(selectedChallenge.difficulty)} 
                      size={12} 
                      color={getDifficultyColor(selectedChallenge.difficulty)} 
                    />
                    <Text style={[
                      styles.difficultyBadgeText,
                      { color: getDifficultyColor(selectedChallenge.difficulty) },
                    ]}>
                      {selectedChallenge.difficulty.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Scenario */}
                <View style={styles.scenarioCard}>
                  <View style={styles.scenarioHeader}>
                    <Ionicons name="document-text" size={16} color="#8E8E93" />
                    <Text style={styles.scenarioLabel}>Scenario</Text>
                  </View>
                  <Text style={styles.scenarioText}>
                    {selectedChallenge.description}
                  </Text>
                </View>

                {/* Symptoms */}
                <View style={styles.symptomsCard}>
                  <View style={styles.symptomsHeader}>
                    <Ionicons name="warning" size={16} color="#FF6B6B" />
                    <Text style={styles.symptomsCardLabel}>Observed Symptoms</Text>
                  </View>
                  {selectedChallenge.symptoms.map((symptom, index) => (
                    <View key={index} style={styles.symptomItem}>
                      <View style={styles.symptomBullet} />
                      <Text style={styles.symptomItemText}>{symptom}</Text>
                    </View>
                  ))}
                </View>

                {/* Question */}
                <View style={styles.questionCard}>
                  <Text style={styles.questionLabel}>What's the most likely cause?</Text>
                </View>

                {/* Options */}
                <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}>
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
                        activeOpacity={0.7}
                      >
                        <View style={[
                          styles.optionRadio,
                          isSelected && !showResult && styles.optionRadioSelected,
                          showCorrectHighlight && styles.optionRadioCorrect,
                          showWrongHighlight && styles.optionRadioWrong,
                        ]}>
                          {showResult && isCorrectAnswer && (
                            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                          )}
                          {showResult && isSelected && !isCorrectAnswer && (
                            <Ionicons name="close" size={14} color="#FFFFFF" />
                          )}
                          {isSelected && !showResult && (
                            <View style={styles.optionRadioDot} />
                          )}
                        </View>
                        <Text style={[
                          styles.optionText,
                          showCorrectHighlight && styles.optionTextCorrect,
                          showWrongHighlight && styles.optionTextWrong,
                        ]}>
                          {selectedChallenge.optionLabels[index]}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </Animated.View>

                {/* Submit Button */}
                {!showResult && (
                  <TouchableOpacity
                    style={[
                      styles.submitButton,
                      !selectedAnswer && styles.submitButtonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={!selectedAnswer}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={selectedAnswer ? ['#4ECDC4', '#44CF6C'] : ['#2C2C2E', '#2C2C2E']}
                      style={styles.submitButtonGradient}
                    >
                      <Ionicons 
                        name="checkmark-circle" 
                        size={22} 
                        color={selectedAnswer ? '#FFFFFF' : '#5A5A5C'} 
                      />
                      <Text style={[
                        styles.submitButtonText,
                        !selectedAnswer && styles.submitButtonTextDisabled,
                      ]}>
                        Submit Answer
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}

                {/* Result */}
                {showResult && (
                  <Animated.View style={[
                    styles.resultContainer,
                    { transform: [{ scale: resultScale }] }
                  ]}>
                    {/* Result Badge */}
                    <View style={[
                      styles.resultBadge,
                      isCorrect ? styles.resultCorrect : styles.resultWrong,
                    ]}>
                      <Ionicons
                        name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                        size={32}
                        color={isCorrect ? '#44CF6C' : '#FF6B6B'}
                      />
                      <View style={styles.resultTextContainer}>
                        <Text style={[
                          styles.resultText,
                          { color: isCorrect ? '#44CF6C' : '#FF6B6B' },
                        ]}>
                          {isCorrect ? 'Correct!' : 'Not Quite Right'}
                        </Text>
                        {isCorrect && (
                          <Text style={styles.xpEarned}>+{selectedChallenge.xpReward} XP earned!</Text>
                        )}
                      </View>
                    </View>

                    {/* Explanation */}
                    <View style={styles.explanationCard}>
                      <View style={styles.explanationHeader}>
                        <Ionicons name="bulb" size={20} color="#FFE66D" />
                        <Text style={styles.explanationTitle}>
                          {isCorrect ? 'Why This Is Correct' : 'The Correct Answer'}
                        </Text>
                      </View>
                      <Text style={styles.explanationText}>
                        {selectedChallenge.explanation}
                      </Text>
                    </View>

                    {/* Wrong Answer Explanation */}
                    {!isCorrect && selectedAnswer && selectedChallenge.wrongExplanations[selectedAnswer] && (
                      <View style={styles.wrongExplanationCard}>
                        <View style={styles.wrongExplanationHeader}>
                          <Ionicons name="information-circle" size={18} color="#FF6B6B" />
                          <Text style={styles.wrongExplanationTitle}>
                            Why "{selectedChallenge.optionLabels[selectedChallenge.options.indexOf(selectedAnswer)]}" Isn't Right
                          </Text>
                        </View>
                        <Text style={styles.wrongExplanationText}>
                          {selectedChallenge.wrongExplanations[selectedAnswer]}
                        </Text>
                      </View>
                    )}

                    {/* Mechanic Tip */}
                    <View style={styles.mechanicTipCard}>
                      <View style={styles.mechanicTipHeader}>
                        <Ionicons name="construct" size={18} color="#4ECDC4" />
                        <Text style={styles.mechanicTipTitle}>Pro Tip</Text>
                      </View>
                      <Text style={styles.mechanicTipText}>
                        {selectedChallenge.mechanicTip}
                      </Text>
                    </View>

                    {/* Continue Button */}
                    <TouchableOpacity
                      style={styles.continueButton}
                      onPress={() => setShowModal(false)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.continueButtonText}>
                        {isCorrect ? 'Continue' : 'Try Another Challenge'}
                      </Text>
                      <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                  </Animated.View>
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
    marginBottom: 20,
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
    marginBottom: 16,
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
    flex: 1,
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
  progressBadge: {
    backgroundColor: '#FF6B6B20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  progressBadgeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B6B',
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
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
    gap: 10,
    alignItems: 'flex-start',
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 19,
  },
  difficultyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    marginTop: 8,
  },
  difficultyTitle: {
    fontSize: 16,
    fontWeight: '600',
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
    backgroundColor: '#132B1E',
    borderColor: '#44CF6C30',
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  challengeIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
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
  rewardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rewardText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFD700',
  },
  symptomsPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  symptomChip: {
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  symptomChipText: {
    fontSize: 11,
    color: '#8E8E93',
  },
  bottomSpacer: {
    height: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    maxHeight: '92%',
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
    width: 76,
    height: 76,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  difficultyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 5,
  },
  difficultyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scenarioCard: {
    backgroundColor: '#2C2C2E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  scenarioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  scenarioLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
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
    marginBottom: 16,
  },
  symptomsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  symptomsCardLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  symptomItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  symptomBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF6B6B',
  },
  symptomItemText: {
    fontSize: 14,
    color: '#FFFFFF',
    flex: 1,
  },
  questionCard: {
    marginBottom: 14,
  },
  questionLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    borderRadius: 14,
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
    backgroundColor: '#44CF6C15',
  },
  optionWrong: {
    borderColor: '#FF6B6B',
    backgroundColor: '#FF6B6B15',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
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
  optionRadioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  optionText: {
    fontSize: 15,
    color: '#FFFFFF',
    flex: 1,
  },
  optionTextCorrect: {
    color: '#44CF6C',
    fontWeight: '600',
  },
  optionTextWrong: {
    color: '#FF6B6B',
  },
  submitButton: {
    marginTop: 10,
    borderRadius: 16,
    overflow: 'hidden',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  submitButtonTextDisabled: {
    color: '#5A5A5C',
  },
  resultContainer: {
    marginTop: 16,
  },
  resultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    gap: 12,
  },
  resultCorrect: {
    backgroundColor: '#44CF6C15',
  },
  resultWrong: {
    backgroundColor: '#FF6B6B15',
  },
  resultTextContainer: {
    flex: 1,
  },
  resultText: {
    fontSize: 22,
    fontWeight: '700',
  },
  xpEarned: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFD700',
    marginTop: 2,
  },
  explanationCard: {
    backgroundColor: '#FFE66D10',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  explanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  explanationTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFE66D',
  },
  explanationText: {
    fontSize: 14,
    color: '#E0E0E0',
    lineHeight: 22,
  },
  wrongExplanationCard: {
    backgroundColor: '#FF6B6B10',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  wrongExplanationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  wrongExplanationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
    flex: 1,
  },
  wrongExplanationText: {
    fontSize: 14,
    color: '#D0D0D0',
    lineHeight: 21,
  },
  mechanicTipCard: {
    backgroundColor: '#4ECDC410',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  mechanicTipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  mechanicTipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4ECDC4',
  },
  mechanicTipText: {
    fontSize: 14,
    color: '#D0D0D0',
    lineHeight: 21,
    fontStyle: 'italic',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2C2C2E',
    borderRadius: 16,
    paddingVertical: 18,
    gap: 8,
  },
  continueButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
