import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Achievement } from '../store/gameStore';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'small' | 'medium' | 'large';
}

const getIconName = (icon: string): keyof typeof Ionicons.glyphMap => {
  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    star: 'star',
    trophy: 'trophy',
    medical: 'medkit',
    flame: 'flame',
    eye: 'eye',
    flash: 'flash',
  };
  return iconMap[icon] || 'ribbon';
};

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  achievement,
  size = 'medium',
}) => {
  const dimensions = {
    small: { container: 60, icon: 24 },
    medium: { container: 80, icon: 32 },
    large: { container: 100, icon: 40 },
  }[size];

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.container,
          {
            width: dimensions.container,
            height: dimensions.container,
            borderRadius: dimensions.container / 2,
          },
          achievement.unlocked ? styles.unlocked : styles.locked,
        ]}
      >
        <Ionicons
          name={getIconName(achievement.icon)}
          size={dimensions.icon}
          color={achievement.unlocked ? '#FFD700' : '#3A3A3C'}
        />
      </View>
      <Text
        style={[
          styles.name,
          size === 'small' && styles.smallName,
          !achievement.unlocked && styles.lockedText,
        ]}
        numberOfLines={2}
      >
        {achievement.name}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    width: 90,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  unlocked: {
    backgroundColor: '#2C2C2E',
    borderColor: '#FFD700',
  },
  locked: {
    backgroundColor: '#1C1C1E',
    borderColor: '#3A3A3C',
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 8,
  },
  smallName: {
    fontSize: 10,
  },
  lockedText: {
    color: '#5A5A5C',
  },
});
