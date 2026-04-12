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
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';
import { ENGINE_PARTS, EnginePart } from '../src/data/engineParts';
import { PartCard } from '../src/components/PartCard';
import { ProgressBar } from '../src/components/ProgressBar';

export default function EngineLabScreen() {
  const { placedParts, currentEngineProgress, placePart } = useGameStore();
  const [selectedPart, setSelectedPart] = useState<EnginePart | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);

  const handlePartPress = (part: EnginePart) => {
    setSelectedPart(part);
    setShowModal(true);
  };

  const handleInstallPart = () => {
    if (selectedPart) {
      placePart(selectedPart.id);
      setShowModal(false);
      setShowSuccessAnimation(true);
      setTimeout(() => setShowSuccessAnimation(false), 1500);
    }
  };

  const sortedParts = [...ENGINE_PARTS].sort((a, b) => a.order - b.order);
  const nextPartIndex = placedParts.length;
  const isEngineComplete = placedParts.length === ENGINE_PARTS.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Success Animation Overlay */}
      {showSuccessAnimation && (
        <View style={styles.successOverlay}>
          <View style={styles.successContent}>
            <Ionicons name="checkmark-circle" size={60} color="#44CF6C" />
            <Text style={styles.successText}>Part Installed!</Text>
            <Text style={styles.successXP}>+25 XP</Text>
          </View>
        </View>
      )}

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Engine Lab</Text>
          <Text style={styles.subtitle}>Build your engine step by step</Text>
        </View>

        {/* Engine Progress Card */}
        <LinearGradient
          colors={['#1C1C1E', '#2C2C2E']}
          style={styles.progressCard}
        >
          <View style={styles.progressHeader}>
            <View style={styles.engineIconContainer}>
              <Ionicons name="cog" size={32} color="#4ECDC4" />
            </View>
            <View style={styles.progressInfo}>
              <Text style={styles.progressTitle}>4-Cylinder Engine</Text>
              <Text style={styles.progressSubtitle}>
                {placedParts.length} of {ENGINE_PARTS.length} parts installed
              </Text>
            </View>
          </View>
          <ProgressBar
            progress={currentEngineProgress}
            height={12}
            showLabel
            label="Build Progress"
            colors={['#4ECDC4', '#44CF6C']}
          />
          {isEngineComplete && (
            <View style={styles.completeMessage}>
              <Ionicons name="trophy" size={20} color="#FFD700" />
              <Text style={styles.completeText}>Engine Complete! Great job!</Text>
            </View>
          )}
        </LinearGradient>

        {/* Instructions */}
        <View style={styles.instructionCard}>
          <Ionicons name="information-circle" size={20} color="#4DABF7" />
          <Text style={styles.instructionText}>
            Tap each part to learn about it, then install it in the correct order.
            Parts must be installed sequentially.
          </Text>
        </View>

        {/* Parts List */}
        <Text style={styles.sectionTitle}>Engine Parts</Text>
        {sortedParts.map((part, index) => {
          const isPlaced = placedParts.includes(part.id);
          const isNext = index === nextPartIndex;
          const isDisabled = index > nextPartIndex;

          return (
            <View key={part.id}>
              {isNext && !isEngineComplete && (
                <View style={styles.nextIndicator}>
                  <Ionicons name="arrow-forward" size={16} color="#4ECDC4" />
                  <Text style={styles.nextText}>Install Next</Text>
                </View>
              )}
              <PartCard
                part={part}
                isPlaced={isPlaced}
                onPress={() => handlePartPress(part)}
                disabled={isDisabled}
              />
            </View>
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
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalIconContainer}>
                    <Ionicons name="cog" size={40} color="#4ECDC4" />
                  </View>
                  <Text style={styles.modalTitle}>{selectedPart.name}</Text>
                  <View style={styles.modalCategory}>
                    <Text style={styles.modalCategoryText}>
                      {selectedPart.category.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>What It Does</Text>
                  <Text style={styles.modalDescription}>
                    {selectedPart.description}
                  </Text>
                </View>

                <View style={styles.modalSection}>
                  <View style={styles.funFactHeader}>
                    <Ionicons name="bulb" size={18} color="#FFE66D" />
                    <Text style={styles.funFactTitle}>Fun Fact</Text>
                  </View>
                  <Text style={styles.funFactText}>{selectedPart.funFact}</Text>
                </View>

                {!placedParts.includes(selectedPart.id) && (
                  <TouchableOpacity
                    style={[
                      styles.installButton,
                      sortedParts.findIndex((p) => p.id === selectedPart.id) !==
                        nextPartIndex && styles.installButtonDisabled,
                    ]}
                    onPress={handleInstallPart}
                    disabled={
                      sortedParts.findIndex((p) => p.id === selectedPart.id) !==
                      nextPartIndex
                    }
                  >
                    <LinearGradient
                      colors={
                        sortedParts.findIndex((p) => p.id === selectedPart.id) ===
                        nextPartIndex
                          ? ['#4ECDC4', '#44CF6C']
                          : ['#3A3A3C', '#3A3A3C']
                      }
                      style={styles.installButtonGradient}
                    >
                      <Ionicons
                        name="build"
                        size={20}
                        color={
                          sortedParts.findIndex(
                            (p) => p.id === selectedPart.id
                          ) === nextPartIndex
                            ? '#FFFFFF'
                            : '#8E8E93'
                        }
                      />
                      <Text
                        style={[
                          styles.installButtonText,
                          sortedParts.findIndex(
                            (p) => p.id === selectedPart.id
                          ) !== nextPartIndex && styles.installButtonTextDisabled,
                        ]}
                      >
                        {sortedParts.findIndex(
                          (p) => p.id === selectedPart.id
                        ) === nextPartIndex
                          ? 'Install Part (+25 XP)'
                          : 'Install Previous Parts First'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}

                {placedParts.includes(selectedPart.id) && (
                  <View style={styles.installedBadge}>
                    <Ionicons name="checkmark-circle" size={24} color="#44CF6C" />
                    <Text style={styles.installedText}>Already Installed</Text>
                  </View>
                )}
              </>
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
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  engineIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#4ECDC420',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressInfo: {
    marginLeft: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  completeMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    padding: 12,
    backgroundColor: '#FFD70010',
    borderRadius: 12,
    gap: 8,
  },
  completeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFD700',
  },
  instructionCard: {
    flexDirection: 'row',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
    gap: 10,
    alignItems: 'flex-start',
  },
  instructionText: {
    flex: 1,
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  nextIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
    marginLeft: 4,
  },
  nextText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4ECDC4',
  },
  bottomSpacer: {
    height: 20,
  },
  successOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  successContent: {
    alignItems: 'center',
  },
  successText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 16,
  },
  successXP: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4ECDC4',
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    maxHeight: '80%',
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
    marginBottom: 24,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#4ECDC420',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  modalCategory: {
    backgroundColor: '#4ECDC420',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  modalCategoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4ECDC4',
    letterSpacing: 0.5,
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
    lineHeight: 22,
  },
  funFactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  funFactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFE66D',
  },
  funFactText: {
    fontSize: 14,
    color: '#B0B0B0',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  installButton: {
    marginTop: 8,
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
    paddingVertical: 16,
    gap: 10,
  },
  installButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  installButtonTextDisabled: {
    color: '#8E8E93',
  },
  installedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#44CF6C20',
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 8,
    gap: 10,
  },
  installedText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#44CF6C',
  },
});
