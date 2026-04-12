import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EnginePart } from '../data/engineParts';

interface PartCardProps {
  part: EnginePart;
  isPlaced: boolean;
  onPress: () => void;
  disabled?: boolean;
}

const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'core':
      return '#4ECDC4';
    case 'fuel':
      return '#FF6B6B';
    case 'ignition':
      return '#FFE66D';
    case 'cooling':
      return '#4DABF7';
    default:
      return '#8E8E93';
  }
};

const getCategoryIcon = (category: string): keyof typeof Ionicons.glyphMap => {
  switch (category) {
    case 'core':
      return 'cog';
    case 'fuel':
      return 'water';
    case 'ignition':
      return 'flash';
    case 'cooling':
      return 'snow';
    default:
      return 'cube';
  }
};

export const PartCard: React.FC<PartCardProps> = ({
  part,
  isPlaced,
  onPress,
  disabled,
}) => {
  const categoryColor = getCategoryColor(part.category);

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isPlaced && styles.placedContainer,
        disabled && styles.disabledContainer,
      ]}
      onPress={onPress}
      disabled={disabled || isPlaced}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: categoryColor + '20' }]}>
        <Ionicons
          name={isPlaced ? 'checkmark-circle' : getCategoryIcon(part.category)}
          size={28}
          color={isPlaced ? '#44CF6C' : categoryColor}
        />
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, isPlaced && styles.placedText]}>{part.name}</Text>
        <Text style={styles.category}>{part.category.toUpperCase()}</Text>
      </View>
      {!isPlaced && (
        <View style={styles.xpBadge}>
          <Text style={styles.xpText}>+25 XP</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  placedContainer: {
    backgroundColor: '#1A2F1A',
    borderColor: '#44CF6C30',
  },
  disabledContainer: {
    opacity: 0.5,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  placedText: {
    color: '#44CF6C',
  },
  category: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  xpBadge: {
    backgroundColor: '#4ECDC420',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  xpText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4ECDC4',
  },
});
