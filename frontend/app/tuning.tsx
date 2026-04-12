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
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../src/store/gameStore';

interface TuningParameter {
  id: string;
  name: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  min: number;
  max: number;
  default: number;
  unit: string;
  effects: {
    acceleration: number;
    topSpeed: number;
    stability: number;
    fuelEfficiency: number;
  };
}

const TUNING_PARAMETERS: TuningParameter[] = [
  {
    id: 'fuel_mixture',
    name: 'Fuel Mixture',
    description: 'Adjust air-fuel ratio. Rich (more fuel) = more power but less efficiency.',
    icon: 'water',
    min: 0,
    max: 100,
    default: 50,
    unit: '%',
    effects: { acceleration: 0.3, topSpeed: 0.2, stability: -0.1, fuelEfficiency: -0.4 },
  },
  {
    id: 'ignition_timing',
    name: 'Ignition Timing',
    description: 'When spark plugs fire. Advanced timing = more power at high RPM.',
    icon: 'flash',
    min: 0,
    max: 100,
    default: 50,
    unit: '°',
    effects: { acceleration: 0.25, topSpeed: 0.35, stability: -0.15, fuelEfficiency: -0.2 },
  },
  {
    id: 'turbo_boost',
    name: 'Turbo Boost',
    description: 'Forced air intake pressure. More boost = more power but less stability.',
    icon: 'speedometer',
    min: 0,
    max: 100,
    default: 30,
    unit: 'psi',
    effects: { acceleration: 0.5, topSpeed: 0.4, stability: -0.3, fuelEfficiency: -0.5 },
  },
  {
    id: 'suspension',
    name: 'Suspension Stiffness',
    description: 'Softer = comfort & grip. Stiffer = better handling but rougher ride.',
    icon: 'car',
    min: 0,
    max: 100,
    default: 50,
    unit: '%',
    effects: { acceleration: 0.1, topSpeed: 0.15, stability: 0.4, fuelEfficiency: 0 },
  },
];

type TestResult = 'wheelspin' | 'stable' | 'slow' | 'balanced' | 'overpowered' | null;

export default function TuningScreen() {
  const { addXP } = useGameStore();
  const [parameters, setParameters] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    TUNING_PARAMETERS.forEach(p => { initial[p.id] = p.default; });
    return initial;
  });
  
  const [stats, setStats] = useState({
    acceleration: 50,
    topSpeed: 50,
    stability: 50,
    fuelEfficiency: 50,
  });
  
  const [testResult, setTestResult] = useState<TestResult>(null);
  const [showTestAnimation, setShowTestAnimation] = useState(false);
  const [hasTestedOnce, setHasTestedOnce] = useState(false);
  
  // Animated values for stat bars
  const accelAnim = useRef(new Animated.Value(50)).current;
  const speedAnim = useRef(new Animated.Value(50)).current;
  const stabilityAnim = useRef(new Animated.Value(50)).current;
  const fuelAnim = useRef(new Animated.Value(50)).current;
  
  // Test animation
  const testProgress = useRef(new Animated.Value(0)).current;
  const carPosition = useRef(new Animated.Value(0)).current;

  // Calculate stats based on parameters
  useEffect(() => {
    let acceleration = 50;
    let topSpeed = 50;
    let stability = 50;
    let fuelEfficiency = 50;
    
    TUNING_PARAMETERS.forEach(param => {
      const value = parameters[param.id];
      const deviation = (value - param.default) / 50; // -1 to 1
      
      acceleration += deviation * param.effects.acceleration * 30;
      topSpeed += deviation * param.effects.topSpeed * 30;
      stability += deviation * param.effects.stability * 30;
      fuelEfficiency += deviation * param.effects.fuelEfficiency * 30;
    });
    
    // Clamp values
    acceleration = Math.max(10, Math.min(100, acceleration));
    topSpeed = Math.max(10, Math.min(100, topSpeed));
    stability = Math.max(10, Math.min(100, stability));
    fuelEfficiency = Math.max(10, Math.min(100, fuelEfficiency));
    
    setStats({ acceleration, topSpeed, stability, fuelEfficiency });
    
    // Animate stat bars
    Animated.parallel([
      Animated.spring(accelAnim, { toValue: acceleration, friction: 8, useNativeDriver: false }),
      Animated.spring(speedAnim, { toValue: topSpeed, friction: 8, useNativeDriver: false }),
      Animated.spring(stabilityAnim, { toValue: stability, friction: 8, useNativeDriver: false }),
      Animated.spring(fuelAnim, { toValue: fuelEfficiency, friction: 8, useNativeDriver: false }),
    ]).start();
  }, [parameters]);

  const adjustParameter = (id: string, delta: number) => {
    setParameters(prev => ({
      ...prev,
      [id]: Math.max(0, Math.min(100, prev[id] + delta)),
    }));
    setTestResult(null);
  };

  const resetToDefault = () => {
    const defaults: Record<string, number> = {};
    TUNING_PARAMETERS.forEach(p => { defaults[p.id] = p.default; });
    setParameters(defaults);
    setTestResult(null);
  };

  const runTestDrive = () => {
    setShowTestAnimation(true);
    setTestResult(null);
    testProgress.setValue(0);
    carPosition.setValue(0);
    
    // Animate test
    Animated.sequence([
      Animated.timing(testProgress, {
        toValue: 100,
        duration: 2500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start(() => {
      // Calculate result based on stats
      let result: TestResult;
      
      if (stats.acceleration > 75 && stats.stability < 40) {
        result = 'wheelspin';
      } else if (stats.acceleration < 35 && stats.topSpeed < 40) {
        result = 'slow';
      } else if (stats.acceleration > 80 && stats.topSpeed > 80 && stats.stability < 50) {
        result = 'overpowered';
      } else if (stats.stability > 60 && stats.acceleration > 45 && stats.topSpeed > 45) {
        result = 'balanced';
      } else {
        result = 'stable';
      }
      
      setTestResult(result);
      setShowTestAnimation(false);
      
      // Award XP for first test
      if (!hasTestedOnce) {
        addXP(30);
        setHasTestedOnce(true);
      }
    });
    
    // Animate car
    Animated.timing(carPosition, {
      toValue: 1,
      duration: 2500,
      easing: stats.acceleration > 60 ? Easing.out(Easing.cubic) : Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  const getResultInfo = (result: TestResult) => {
    switch (result) {
      case 'wheelspin':
        return {
          title: 'Wheelspin!',
          description: 'Too much power, not enough grip! The tires are spinning on launch. Try reducing boost or increasing suspension stiffness.',
          icon: 'warning' as const,
          color: '#FF6B6B',
        };
      case 'slow':
        return {
          title: 'Sluggish',
          description: 'The car feels underpowered. Increase fuel mixture or turbo boost for better acceleration.',
          icon: 'turtle' as const,
          color: '#FFE66D',
        };
      case 'overpowered':
        return {
          title: 'Hard to Control!',
          description: 'Lots of power but hard to handle. Consider backing off the boost or stiffening the suspension.',
          icon: 'flame' as const,
          color: '#FF8E53',
        };
      case 'balanced':
        return {
          title: 'Perfectly Balanced!',
          description: 'Great setup! Good power with stable handling. This car is ready for the track!',
          icon: 'checkmark-circle' as const,
          color: '#44CF6C',
        };
      case 'stable':
        return {
          title: 'Stable Run',
          description: 'Smooth and controlled. You could push it harder if you want more speed!',
          icon: 'thumbs-up' as const,
          color: '#4ECDC4',
        };
      default:
        return null;
    }
  };

  const StatBar = ({ 
    label, 
    animValue, 
    icon, 
    color 
  }: { 
    label: string; 
    animValue: Animated.Value; 
    icon: keyof typeof Ionicons.glyphMap; 
    color: string;
  }) => (
    <View style={styles.statBarContainer}>
      <View style={styles.statBarHeader}>
        <Ionicons name={icon} size={16} color={color} />
        <Text style={styles.statBarLabel}>{label}</Text>
        <Animated.Text style={[styles.statBarValue, { color }]}>
          {animValue.interpolate({
            inputRange: [0, 100],
            outputRange: ['0', '100'],
          })}
        </Animated.Text>
      </View>
      <View style={styles.statBarTrack}>
        <Animated.View 
          style={[
            styles.statBarFill,
            { 
              backgroundColor: color,
              width: animValue.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            }
          ]} 
        />
      </View>
    </View>
  );

  const resultInfo = testResult ? getResultInfo(testResult) : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Tuning Simulator</Text>
          <Text style={styles.subtitle}>Adjust parameters and see the effects</Text>
        </View>

        {/* Stats Card */}
        <LinearGradient
          colors={['#1C1C1E', '#2C2C2E']}
          style={styles.statsCard}
        >
          <View style={styles.statsHeader}>
            <Ionicons name="analytics" size={22} color="#4ECDC4" />
            <Text style={styles.statsTitle}>Performance Stats</Text>
          </View>
          
          <StatBar label="Acceleration" animValue={accelAnim} icon="rocket" color="#FF6B6B" />
          <StatBar label="Top Speed" animValue={speedAnim} icon="speedometer" color="#4ECDC4" />
          <StatBar label="Stability" animValue={stabilityAnim} icon="shield-checkmark" color="#44CF6C" />
          <StatBar label="Fuel Efficiency" animValue={fuelAnim} icon="leaf" color="#FFE66D" />
        </LinearGradient>

        {/* Test Drive Section */}
        <View style={styles.testDriveCard}>
          <View style={styles.testTrack}>
            <View style={styles.trackLine} />
            <Animated.View 
              style={[
                styles.testCar,
                {
                  transform: [{
                    translateX: carPosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 250],
                    }),
                  }],
                }
              ]}
            >
              <Ionicons name="car-sport" size={28} color="#4ECDC4" />
            </Animated.View>
            <View style={styles.finishLine} />
          </View>
          
          <TouchableOpacity
            style={[styles.testButton, showTestAnimation && styles.testButtonDisabled]}
            onPress={runTestDrive}
            disabled={showTestAnimation}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={showTestAnimation ? ['#2C2C2E', '#2C2C2E'] : ['#4ECDC4', '#44CF6C']}
              style={styles.testButtonGradient}
            >
              <Ionicons 
                name={showTestAnimation ? 'hourglass' : 'flag'} 
                size={22} 
                color={showTestAnimation ? '#5A5A5C' : '#FFFFFF'} 
              />
              <Text style={[
                styles.testButtonText,
                showTestAnimation && styles.testButtonTextDisabled
              ]}>
                {showTestAnimation ? 'Testing...' : 'Run Test Drive'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {!hasTestedOnce && (
            <View style={styles.testHint}>
              <Ionicons name="gift" size={14} color="#FFD700" />
              <Text style={styles.testHintText}>First test earns +30 XP!</Text>
            </View>
          )}
        </View>

        {/* Test Result */}
        {resultInfo && (
          <View style={[styles.resultCard, { borderColor: resultInfo.color + '40' }]}>
            <View style={[styles.resultIconContainer, { backgroundColor: resultInfo.color + '20' }]}>
              <Ionicons name={resultInfo.icon} size={32} color={resultInfo.color} />
            </View>
            <Text style={[styles.resultTitle, { color: resultInfo.color }]}>
              {resultInfo.title}
            </Text>
            <Text style={styles.resultDescription}>{resultInfo.description}</Text>
          </View>
        )}

        {/* Tuning Parameters */}
        <View style={styles.tuningHeader}>
          <Text style={styles.sectionTitle}>Tuning Controls</Text>
          <TouchableOpacity style={styles.resetButton} onPress={resetToDefault}>
            <Ionicons name="refresh" size={16} color="#8E8E93" />
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {TUNING_PARAMETERS.map((param) => (
          <View key={param.id} style={styles.parameterCard}>
            <View style={styles.parameterHeader}>
              <View style={styles.parameterIconContainer}>
                <Ionicons name={param.icon} size={22} color="#4ECDC4" />
              </View>
              <View style={styles.parameterInfo}>
                <Text style={styles.parameterName}>{param.name}</Text>
                <Text style={styles.parameterDescription} numberOfLines={2}>
                  {param.description}
                </Text>
              </View>
            </View>
            
            <View style={styles.parameterControls}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => adjustParameter(param.id, -10)}
                activeOpacity={0.7}
              >
                <Ionicons name="remove" size={24} color="#FF6B6B" />
              </TouchableOpacity>
              
              <View style={styles.valueContainer}>
                <View style={styles.valueBar}>
                  <LinearGradient
                    colors={['#4ECDC4', '#44CF6C']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.valueFill, { width: `${parameters[param.id]}%` }]}
                  />
                </View>
                <Text style={styles.valueText}>
                  {parameters[param.id]}{param.unit}
                </Text>
              </View>
              
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => adjustParameter(param.id, 10)}
                activeOpacity={0.7}
              >
                <Ionicons name="add" size={24} color="#44CF6C" />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Learning Card */}
        <View style={styles.learningCard}>
          <View style={styles.learningHeader}>
            <Ionicons name="school" size={18} color="#4DABF7" />
            <Text style={styles.learningTitle}>How Tuning Works</Text>
          </View>
          <Text style={styles.learningText}>
            Real car tuning is about finding the right balance. More power often means less stability or worse fuel economy. The best setups depend on what you need - track racing needs different tuning than daily driving!
          </Text>
        </View>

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
  statsCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statBarContainer: {
    marginBottom: 16,
  },
  statBarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statBarLabel: {
    fontSize: 14,
    color: '#B0B0B0',
    marginLeft: 8,
    flex: 1,
  },
  statBarValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  statBarTrack: {
    height: 10,
    backgroundColor: '#2C2C2E',
    borderRadius: 5,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  testDriveCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  testTrack: {
    height: 50,
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
    marginBottom: 16,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  trackLine: {
    position: 'absolute',
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: '#3A3A3C',
    top: '50%',
  },
  testCar: {
    position: 'absolute',
    left: 10,
  },
  finishLine: {
    position: 'absolute',
    right: 15,
    top: 10,
    bottom: 10,
    width: 4,
    backgroundColor: '#44CF6C',
    borderRadius: 2,
  },
  testButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  testButtonDisabled: {
    opacity: 0.7,
  },
  testButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  testButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  testButtonTextDisabled: {
    color: '#5A5A5C',
  },
  testHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  testHintText: {
    fontSize: 13,
    color: '#FFD700',
    fontWeight: '500',
  },
  resultCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
  },
  resultIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  resultDescription: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
    lineHeight: 21,
  },
  tuningHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 8,
  },
  resetButtonText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  parameterCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  parameterHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  parameterIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#4ECDC420',
    justifyContent: 'center',
    alignItems: 'center',
  },
  parameterInfo: {
    flex: 1,
    marginLeft: 12,
  },
  parameterName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  parameterDescription: {
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 17,
  },
  parameterControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#2C2C2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  valueBar: {
    height: 8,
    backgroundColor: '#2C2C2E',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  valueFill: {
    height: '100%',
    borderRadius: 4,
  },
  valueText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  learningCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
  },
  learningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  learningTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4DABF7',
  },
  learningText: {
    fontSize: 13,
    color: '#8E8E93',
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 30,
  },
});
