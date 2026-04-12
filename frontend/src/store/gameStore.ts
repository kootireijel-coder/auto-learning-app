import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface EnginePart {
  id: string;
  name: string;
  description: string;
  position: { x: number; y: number };
  isPlaced: boolean;
  category: 'core' | 'fuel' | 'ignition' | 'cooling';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface DiagnosticChallenge {
  id: string;
  title: string;
  description: string;
  symptoms: string[];
  correctAnswer: string;
  options: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  completed: boolean;
}

interface GameState {
  // Progress
  xp: number;
  level: number;
  totalPartsAssembled: number;
  totalDiagnosticsCompleted: number;
  
  // Engine Lab State
  currentEngineProgress: number;
  placedParts: string[];
  
  // Achievements
  achievements: Achievement[];
  
  // Diagnostics
  completedDiagnostics: string[];
  
  // Actions
  addXP: (amount: number) => void;
  placePart: (partId: string) => void;
  completeDiagnostic: (challengeId: string, xpReward: number) => void;
  unlockAchievement: (achievementId: string) => void;
  resetProgress: () => void;
  loadProgress: () => Promise<void>;
  saveProgress: () => Promise<void>;
}

const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 12000];

const initialAchievements: Achievement[] = [
  { id: 'first_part', name: 'First Steps', description: 'Place your first engine part', icon: 'star', unlocked: false },
  { id: 'engine_complete', name: 'Engine Builder', description: 'Complete your first engine assembly', icon: 'trophy', unlocked: false },
  { id: 'diagnostician', name: 'Diagnostician', description: 'Complete your first diagnostic challenge', icon: 'medical', unlocked: false },
  { id: 'level_5', name: 'Rising Mechanic', description: 'Reach level 5', icon: 'flame', unlocked: false },
  { id: 'perfect_diagnosis', name: 'Sharp Eye', description: 'Get 5 diagnostics correct in a row', icon: 'eye', unlocked: false },
  { id: 'speed_demon', name: 'Speed Demon', description: 'Complete engine assembly in under 2 minutes', icon: 'flash', unlocked: false },
];

const calculateLevel = (xp: number): number => {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
};

export const useGameStore = create<GameState>((set, get) => ({
  xp: 0,
  level: 1,
  totalPartsAssembled: 0,
  totalDiagnosticsCompleted: 0,
  currentEngineProgress: 0,
  placedParts: [],
  achievements: initialAchievements,
  completedDiagnostics: [],

  addXP: (amount: number) => {
    set((state) => {
      const newXP = state.xp + amount;
      const newLevel = calculateLevel(newXP);
      
      // Check for level 5 achievement
      if (newLevel >= 5 && state.level < 5) {
        setTimeout(() => get().unlockAchievement('level_5'), 100);
      }
      
      return { xp: newXP, level: newLevel };
    });
    get().saveProgress();
  },

  placePart: (partId: string) => {
    set((state) => {
      if (state.placedParts.includes(partId)) return state;
      
      const newPlacedParts = [...state.placedParts, partId];
      const newProgress = (newPlacedParts.length / 8) * 100; // 8 total parts
      
      // Check first part achievement
      if (newPlacedParts.length === 1) {
        setTimeout(() => get().unlockAchievement('first_part'), 100);
      }
      
      // Check engine complete achievement
      if (newPlacedParts.length === 8) {
        setTimeout(() => get().unlockAchievement('engine_complete'), 100);
      }
      
      return {
        placedParts: newPlacedParts,
        currentEngineProgress: newProgress,
        totalPartsAssembled: state.totalPartsAssembled + 1,
      };
    });
    get().addXP(25); // XP for placing a part
  },

  completeDiagnostic: (challengeId: string, xpReward: number) => {
    set((state) => {
      if (state.completedDiagnostics.includes(challengeId)) return state;
      
      const newCompleted = [...state.completedDiagnostics, challengeId];
      
      // Check diagnostician achievement
      if (newCompleted.length === 1) {
        setTimeout(() => get().unlockAchievement('diagnostician'), 100);
      }
      
      return {
        completedDiagnostics: newCompleted,
        totalDiagnosticsCompleted: state.totalDiagnosticsCompleted + 1,
      };
    });
    get().addXP(xpReward);
  },

  unlockAchievement: (achievementId: string) => {
    set((state) => ({
      achievements: state.achievements.map((a) =>
        a.id === achievementId ? { ...a, unlocked: true, unlockedAt: new Date() } : a
      ),
    }));
    get().saveProgress();
  },

  resetProgress: () => {
    set({
      xp: 0,
      level: 1,
      totalPartsAssembled: 0,
      totalDiagnosticsCompleted: 0,
      currentEngineProgress: 0,
      placedParts: [],
      achievements: initialAchievements,
      completedDiagnostics: [],
    });
    AsyncStorage.removeItem('gameProgress');
  },

  loadProgress: async () => {
    try {
      const saved = await AsyncStorage.getItem('gameProgress');
      if (saved) {
        const data = JSON.parse(saved);
        set({
          xp: data.xp || 0,
          level: data.level || 1,
          totalPartsAssembled: data.totalPartsAssembled || 0,
          totalDiagnosticsCompleted: data.totalDiagnosticsCompleted || 0,
          currentEngineProgress: data.currentEngineProgress || 0,
          placedParts: data.placedParts || [],
          achievements: data.achievements || initialAchievements,
          completedDiagnostics: data.completedDiagnostics || [],
        });
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  },

  saveProgress: async () => {
    try {
      const state = get();
      await AsyncStorage.setItem('gameProgress', JSON.stringify({
        xp: state.xp,
        level: state.level,
        totalPartsAssembled: state.totalPartsAssembled,
        totalDiagnosticsCompleted: state.totalDiagnosticsCompleted,
        currentEngineProgress: state.currentEngineProgress,
        placedParts: state.placedParts,
        achievements: state.achievements,
        completedDiagnostics: state.completedDiagnostics,
      }));
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  },
}));
