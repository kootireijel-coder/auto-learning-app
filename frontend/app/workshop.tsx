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

interface WorkshopModule {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  status: 'available' | 'locked';
  route: string;
}

const MODULES: WorkshopModule[] = [
  {
    id: 'safety-lifting',
    title: 'Safety & Lifting',
    description: 'Learn safe workshop practices and how to lift a vehicle properly',
    icon: 'shield-checkmark',
    status: 'available',
    route: '/safety-lifting',
  },
  {
    id: 'tyres-wheels',
    title: 'Tyres & Wheels',
    description: 'Understand tyre types, tread depth, and wheel removal',
    icon: 'ellipse-outline',
    status: 'locked',
    route: '',
  },
  {
    id: 'braking-system',
    title: 'Braking System',
    description: 'Explore disc and drum brakes, pads, and brake fluid',
    icon: 'hand-left',
    status: 'locked',
    route: '',
  },
  {
    id: 'steering-suspension',
    title: 'Steering & Suspension',
    description: 'Learn how steering racks, tie rods, and shocks work',
    icon: 'git-compare',
    status: 'locked',
    route: '',
  },
];

export default function WorkshopScreen() {
  const router = useRouter();

  const handleModulePress = (mod: WorkshopModule) => {
    if (mod.status === 'available' && mod.route) {
      router.push(mod.route as any);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity
          testID="workshop-back-btn"
          style={styles.backButton}
          onPress={() => router.push('/')}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          <Text style={styles.backText}>Home</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Workshop</Text>
          <Text style={styles.subtitle}>Hands-on vehicle training</Text>
        </View>

        {/* Module count */}
        <View style={styles.countRow}>
          <Text style={styles.countText}>
            {MODULES.filter((m) => m.status === 'available').length} of {MODULES.length} modules available
          </Text>
        </View>

        {/* Module list */}
        {MODULES.map((mod, index) => {
          const isAvailable = mod.status === 'available';

          return (
            <TouchableOpacity
              key={mod.id}
              testID={`workshop-module-${mod.id}`}
              style={[styles.card, !isAvailable && styles.cardLocked]}
              onPress={() => handleModulePress(mod)}
              activeOpacity={isAvailable ? 0.7 : 1}
              disabled={!isAvailable}
            >
              <View style={styles.cardRow}>
                {/* Number badge */}
                <View style={[styles.numberBadge, isAvailable && styles.numberBadgeActive]}>
                  <Text style={[styles.numberText, isAvailable && styles.numberTextActive]}>
                    {index + 1}
                  </Text>
                </View>

                {/* Icon */}
                <View style={[styles.iconContainer, isAvailable ? styles.iconAvailable : styles.iconLocked]}>
                  <Ionicons
                    name={isAvailable ? mod.icon : 'lock-closed'}
                    size={24}
                    color={isAvailable ? '#A78BFA' : '#3A3A3C'}
                  />
                </View>

                {/* Text */}
                <View style={styles.cardContent}>
                  <Text style={[styles.cardTitle, !isAvailable && styles.cardTitleLocked]}>
                    {mod.title}
                  </Text>
                  <Text style={[styles.cardDesc, !isAvailable && styles.cardDescLocked]} numberOfLines={2}>
                    {mod.description}
                  </Text>
                </View>

                {/* Status / chevron */}
                {isAvailable ? (
                  <View style={styles.statusAvailable}>
                    <Text style={styles.statusAvailableText}>Available</Text>
                    <Ionicons name="chevron-forward" size={18} color="#A78BFA" />
                  </View>
                ) : (
                  <View style={styles.statusLocked}>
                    <Text style={styles.statusLockedText}>Locked</Text>
                  </View>
                )}
              </View>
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
    marginTop: 8,
    marginBottom: 8,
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
  countRow: {
    marginBottom: 20,
  },
  countText: {
    fontSize: 13,
    color: '#5A5A5C',
  },
  card: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  cardLocked: {
    opacity: 0.55,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numberBadgeActive: {
    backgroundColor: '#A78BFA30',
  },
  numberText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#5A5A5C',
  },
  numberTextActive: {
    color: '#A78BFA',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconAvailable: {
    backgroundColor: '#A78BFA20',
  },
  iconLocked: {
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  cardContent: {
    flex: 1,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardTitleLocked: {
    color: '#5A5A5C',
  },
  cardDesc: {
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 17,
  },
  cardDescLocked: {
    color: '#3A3A3C',
  },
  statusAvailable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  statusAvailableText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#A78BFA',
  },
  statusLocked: {
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusLockedText: {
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
