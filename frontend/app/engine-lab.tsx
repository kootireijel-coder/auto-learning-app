import React, { useState, useRef, useEffect } from 'react';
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
import { ENGINE_PARTS, EnginePart } from '../src/data/engineParts';
import { ProgressBar } from '../src/components/ProgressBar';

const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'core': return '#4ECDC4';
    case 'fuel': return '#FF6B6B';
    case 'ignition': return '#FFE66D';
    case 'cooling': return '#4DABF7';
    default: return '#8E8E93';
  }
};

const getPartIcon = (icon: string): keyof typeof Ionicons.glyphMap => {
  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    'cube': 'cube',
    'sync': 'sync',
    'arrow-up': 'arrow-up',
    'layers': 'layers',
    'git-branch': 'git-branch',
    'water': 'water',
    'flash': 'flash',
    'repeat': 'repeat',
  };
  return iconMap[icon] || 'cog';
};

export default function EngineLabScreen() {
  const { placedParts, currentEngineProgress, placePart } = useGameStore();
  const [selectedPart, setSelectedPart] = useState<EnginePart | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [installedPartName, setInstalledPartName] = useState('');
  
  // Animation values
  const successScale = useRef(new Animated.Value(0)).current;
  const successOpacity = useRef(new Animated.Value(0)).current;
  const checkmarkRotation = useRef(new Animated.Value(0)).current;
  const xpBounce = useRef(new Animated.Value(0)).current;
  const enginePulse = useRef(new Animated.Value(1)).current;

  // Pulse animation for engine when parts are placed
  useEffect(() => {
    if (placedParts.length > 0 && placedParts.length < ENGINE_PARTS.length) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(enginePulse, {
            toValue: 1.05,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(enginePulse, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [placedParts.length]);

  const handlePartPress = (part: EnginePart) => {
    setSelectedPart(part);
    setShowModal(true);
  };

  const playSuccessAnimation = () => {
    successScale.setValue(0);
    successOpacity.setValue(1);
    checkmarkRotation.setValue(0);
    xpBounce.setValue(0);

    Animated.parallel([
      // Scale up the success container
      Animated.spring(successScale, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }),
      // Rotate checkmark
      Animated.timing(checkmarkRotation, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      // Bounce XP text
      Animated.sequence([
        Animated.delay(300),
        Animated.spring(xpBounce, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Fade out after delay
    setTimeout(() => {
      Animated.timing(successOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowSuccessAnimation(false);
      });
    }, 1800);
  };

  const handleInstallPart = () => {
    if (selectedPart) {
      setInstalledPartName(selectedPart.name);
      placePart(selectedPart.id);
      setShowModal(false);
      setShowSuccessAnimation(true);
      playSuccessAnimation();
    }
  };

  const sortedParts = [...ENGINE_PARTS].sort((a, b) => a.order - b.order);
  const nextPartIndex = placedParts.length;
  const isEngineComplete = placedParts.length === ENGINE_PARTS.length;

  const checkmarkSpin = checkmarkRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Animated Success Overlay */}
      {showSuccessAnimation && (
        <Animated.View style={[styles.successOverlay, { opacity: successOpacity }]}>
          <Animated.View style={[
            styles.successContent,
            { transform: [{ scale: successScale }] }
          ]}>
            <Animated.View style={{ transform: [{ rotate: checkmarkSpin }] }}>
              <View style={styles.successIconCircle}>
                <Ionicons name="checkmark" size={50} color="#FFFFFF" />
              </View>
            </Animated.View>
            <Text style={styles.successText}>Part Installed!</Text>
            <Text style={styles.successPartName}>{installedPartName}</Text>
            <Animated.View style={[
              styles.xpContainer,
              { transform: [{ scale: xpBounce }] }
            ]}>
              <Ionicons name="star" size={20} color="#FFD700" />
              <Text style={styles.successXP}>+25 XP</Text>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      )}

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Engine Lab</Text>
          <Text style={styles.subtitle}>Build your engine step by step</Text>
        </View>

        {/* Engine Visual Progress */}
        <Animated.View style={{ transform: [{ scale: enginePulse }] }}>
          <LinearGradient
            colors={['#1C1C1E', '#2C2C2E']}
            style={styles.engineVisualCard}
          >
            {/* Engine Diagram */}
            <View style={styles.engineDiagram}>
              <View style={styles.engineOutline}>
                {sortedParts.map((part, index) => {
                  const isPlaced = placedParts.includes(part.id);
                  const isNext = index === nextPartIndex;
                  const color = getCategoryColor(part.category);
                  
                  return (
                    <View
                      key={part.id}
                      style={[
                        styles.enginePartSlot,
                        isPlaced && { backgroundColor: color + '40', borderColor: color },
                        isNext && styles.enginePartSlotNext,
                      ]}
                    >
                      <Ionicons
                        name={isPlaced ? 'checkmark' : getPartIcon(part.icon)}
                        size={16}
                        color={isPlaced ? color : isNext ? '#4ECDC4' : '#3A3A3C'}
                      />
                    </View>
                  );
                })}
              </View>
              <View style={styles.engineStatusContainer}>
                <Text style={styles.engineStatusTitle}>4-Cylinder Engine</Text>
                <Text style={styles.engineStatusSubtitle}>
                  {placedParts.length} of {ENGINE_PARTS.length} parts
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressSection}>
              <ProgressBar
                progress={currentEngineProgress}
                height={14}
                showLabel
                label="Build Progress"
                colors={isEngineComplete ? ['#FFD700', '#FFA500'] : ['#4ECDC4', '#44CF6C']}
              />
            </View>

            {isEngineComplete && (
              <View style={styles.completeMessage}>
                <Ionicons name="trophy" size={24} color="#FFD700" />
                <Text style={styles.completeText}>Engine Complete!</Text>
                <Text style={styles.completeSubtext}>You built a working engine!</Text>
              </View>
            )}
          </LinearGradient>
        </Animated.View>

        {/* How It Works Card */}
        <View style={styles.howItWorksCard}>
          <View style={styles.howItWorksHeader}>
            <Ionicons name="school" size={20} color="#4DABF7" />
            <Text style={styles.howItWorksTitle}>How It Works</Text>
          </View>
          <Text style={styles.howItWorksText}>
            Tap each part to learn what it does, then install it. Parts connect in a specific order - just like building a real engine!
          </Text>
        </View>

        {/* Parts List */}
        <Text style={styles.sectionTitle}>Engine Parts</Text>
        
        {sortedParts.map((part, index) => {
          const isPlaced = placedParts.includes(part.id);
          const isNext = index === nextPartIndex;
          const isLocked = index > nextPartIndex;
          const color = getCategoryColor(part.category);

          return (
            <TouchableOpacity
              key={part.id}
              style={[
                styles.partCard,
                isPlaced && styles.partCardPlaced,
                isNext && styles.partCardNext,
                isLocked && styles.partCardLocked,
              ]}
              onPress={() => handlePartPress(part)}
              activeOpacity={isLocked ? 1 : 0.7}
            >
              {isNext && !isEngineComplete && (
                <View style={styles.nextBadge}>
                  <Ionicons name="arrow-forward" size={12} color="#FFFFFF" />
                  <Text style={styles.nextBadgeText}>INSTALL NEXT</Text>
                </View>
              )}
              
              <View style={styles.partCardContent}>
                <View style={[
                  styles.partIcon,
                  { backgroundColor: isPlaced ? color + '30' : '#2C2C2E' }
                ]}>
                  <Ionicons
                    name={isPlaced ? 'checkmark-circle' : getPartIcon(part.icon)}
                    size={28}
                    color={isPlaced ? color : isLocked ? '#3A3A3C' : color}
                  />
                </View>
                
                <View style={styles.partInfo}>
                  <Text style={[
                    styles.partName,
                    isPlaced && { color: color },
                    isLocked && styles.partNameLocked,
                  ]}>
                    {part.name}
                  </Text>
                  <Text style={[
                    styles.partCategory,
                    isLocked && styles.partCategoryLocked,
                  ]}>
                    {part.category.toUpperCase()}
                  </Text>
                </View>

                {!isPlaced && !isLocked && (
                  <View style={styles.xpBadge}>
                    <Text style={styles.xpBadgeText}>+25 XP</Text>
                  </View>
                )}
                
                {isLocked && (
                  <Ionicons name="lock-closed" size={18} color="#3A3A3C" />
                )}
              </View>
              
              {!isLocked && (
                <Text style={styles.partHint} numberOfLines={1}>
                  {isPlaced ? 'Tap to review' : part.connectionHint}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Part Detail Modal */}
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

            {selectedPart && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <View style={[
                    styles.modalIconContainer,
                    { backgroundColor: getCategoryColor(selectedPart.category) + '20' }
                  ]}>
                    <Ionicons
                      name={getPartIcon(selectedPart.icon)}
                      size={44}
                      color={getCategoryColor(selectedPart.category)}
                    />
                  </View>
                  <Text style={styles.modalTitle}>{selectedPart.name}</Text>
                  <View style={[
                    styles.modalCategory,
                    { backgroundColor: getCategoryColor(selectedPart.category) + '20' }
                  ]}>
                    <Text style={[
                      styles.modalCategoryText,
                      { color: getCategoryColor(selectedPart.category) }
                    ]}>
                      {selectedPart.category.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Connection Hint */}
                <View style={styles.connectionCard}>
                  <Ionicons name="git-network" size={18} color="#4ECDC4" />
                  <Text style={styles.connectionText}>{selectedPart.connectionHint}</Text>
                </View>

                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>What It Does</Text>
                  <Text style={styles.modalDescription}>
                    {selectedPart.description}
                  </Text>
                </View>

                <View style={styles.funFactCard}>
                  <View style={styles.funFactHeader}>
                    <Ionicons name="bulb" size={20} color="#FFE66D" />
                    <Text style={styles.funFactTitle}>Fun Fact</Text>
                  </View>
                  <Text style={styles.funFactText}>{selectedPart.funFact}</Text>
                </View>

                {!placedParts.includes(selectedPart.id) && (
                  <TouchableOpacity
                    style={[
                      styles.installButton,
                      sortedParts.findIndex((p) => p.id === selectedPart.id) !== nextPartIndex && styles.installButtonDisabled,
                    ]}
                    onPress={handleInstallPart}
                    disabled={sortedParts.findIndex((p) => p.id === selectedPart.id) !== nextPartIndex}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={
                        sortedParts.findIndex((p) => p.id === selectedPart.id) === nextPartIndex
                          ? ['#4ECDC4', '#44CF6C']
                          : ['#2C2C2E', '#2C2C2E']
                      }
                      style={styles.installButtonGradient}
                    >
                      <Ionicons
                        name={sortedParts.findIndex((p) => p.id === selectedPart.id) === nextPartIndex ? 'build' : 'lock-closed'}
                        size={22}
                        color={sortedParts.findIndex((p) => p.id === selectedPart.id) === nextPartIndex ? '#FFFFFF' : '#5A5A5C'}
                      />
                      <Text style={[
                        styles.installButtonText,
                        sortedParts.findIndex((p) => p.id === selectedPart.id) !== nextPartIndex && styles.installButtonTextDisabled,
                      ]}>
                        {sortedParts.findIndex((p) => p.id === selectedPart.id) === nextPartIndex
                          ? 'Install Part'
                          : 'Install Previous Parts First'}
                      </Text>
                      {sortedParts.findIndex((p) => p.id === selectedPart.id) === nextPartIndex && (
                        <View style={styles.installXpBadge}>
                          <Text style={styles.installXpText}>+25 XP</Text>
                        </View>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                )}

                {placedParts.includes(selectedPart.id) && (
                  <View style={styles.installedBadge}>
                    <Ionicons name="checkmark-circle" size={26} color="#44CF6C" />
                    <Text style={styles.installedText}>Installed</Text>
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
  engineVisualCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  engineDiagram: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  engineOutline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 100,
    gap: 6,
  },
  enginePartSlot: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  enginePartSlotNext: {
    borderColor: '#4ECDC4',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  engineStatusContainer: {
    flex: 1,
    marginLeft: 20,
  },
  engineStatusTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  engineStatusSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  progressSection: {
    marginTop: 4,
  },
  completeMessage: {
    alignItems: 'center',
    marginTop: 20,
    padding: 16,
    backgroundColor: '#FFD70015',
    borderRadius: 14,
  },
  completeText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFD700',
    marginTop: 8,
  },
  completeSubtext: {
    fontSize: 14,
    color: '#B0B0B0',
    marginTop: 4,
  },
  howItWorksCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  howItWorksHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  howItWorksTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4DABF7',
  },
  howItWorksText: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  partCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  partCardPlaced: {
    backgroundColor: '#132B1E',
    borderColor: '#44CF6C30',
  },
  partCardNext: {
    borderColor: '#4ECDC4',
    borderWidth: 2,
  },
  partCardLocked: {
    opacity: 0.5,
  },
  nextBadge: {
    position: 'absolute',
    top: -10,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  nextBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  partCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  partIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  partInfo: {
    flex: 1,
    marginLeft: 14,
  },
  partName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  partNameLocked: {
    color: '#5A5A5C',
  },
  partCategory: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 0.5,
  },
  partCategoryLocked: {
    color: '#3A3A3C',
  },
  xpBadge: {
    backgroundColor: '#4ECDC420',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  xpBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4ECDC4',
  },
  partHint: {
    fontSize: 12,
    color: '#5A5A5C',
    marginTop: 10,
    fontStyle: 'italic',
  },
  bottomSpacer: {
    height: 20,
  },
  successOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  successContent: {
    alignItems: 'center',
  },
  successIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#44CF6C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 24,
  },
  successPartName: {
    fontSize: 18,
    color: '#8E8E93',
    marginTop: 8,
  },
  xpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD70020',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 20,
    gap: 8,
  },
  successXP: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFD700',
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
    maxHeight: '85%',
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
    width: 88,
    height: 88,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  modalCategory: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  modalCategoryText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  connectionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#4ECDC415',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    gap: 10,
  },
  connectionText: {
    flex: 1,
    fontSize: 14,
    color: '#4ECDC4',
    lineHeight: 20,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 15,
    color: '#B0B0B0',
    lineHeight: 24,
  },
  funFactCard: {
    backgroundColor: '#FFE66D10',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  funFactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  funFactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFE66D',
  },
  funFactText: {
    fontSize: 14,
    color: '#D4D4D4',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  installButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  installButtonDisabled: {
    opacity: 0.6,
  },
  installButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  installButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  installButtonTextDisabled: {
    color: '#5A5A5C',
  },
  installXpBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 4,
  },
  installXpText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  installedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#44CF6C20',
    borderRadius: 16,
    paddingVertical: 18,
    gap: 10,
  },
  installedText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#44CF6C',
  },
});
