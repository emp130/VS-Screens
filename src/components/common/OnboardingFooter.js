import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const OnboardingFooter = ({ total = 3, current = 0, onNext }) => {
  const buttonSize = 56;
  const strokeWidth = 8; // thicker stroke for better visibility

  // Make the ring slightly larger than the button so the stroke appears around it
  const ringSize = buttonSize + strokeWidth; // ring sits half stroke outside the button
  const center = ringSize / 2;
  const radius = (ringSize - strokeWidth) / 2;

  const circumference = 2 * Math.PI * radius;

  // Progress percentage as 0 → 1 where page 1 = 1/total, page 2 = 2/total, page N = N/total
  // e.g. for total=3: current=0 -> 1/3, current=1 -> 2/3, current=2 -> 3/3
  const progress = (current + 1) / total;
  // Stroke offset to show the correct arc length
  const offset = circumference * (1 - progress);

  return (
    <View style={styles.container}>
      {/* Vertical Bars */}
      <View style={styles.barsContainer}>
        {Array.from({ length: total }).map((_, idx) => {
          const isActive = idx === current;
          return (
            <View
              key={idx}
              style={[
                styles.bar,
                isActive ? styles.activeBar : styles.inactiveBar,
              ]}
            />
          );
        })}
      </View>

      {/* Next Button with Circular Progress */}
      <View style={[styles.buttonContainer, { width: ringSize, height: ringSize }]}> 
        <Svg width={ringSize} height={ringSize} style={[styles.progressSvg, { left: 0, top: 0 }]}>
          {/* Background Circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#6F42C1"
            strokeOpacity={0.12}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Foreground Progress */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#6F42C1"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>

        <TouchableOpacity
          onPress={onNext}
          style={styles.nextButton}
          activeOpacity={0.8}
        >
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  bar: {
    transform: [{ rotate: '-90deg' }],
    borderRadius: 5,
    marginRight: -5,
  },
  activeBar: {
    width: 30,
    height: 8,
    backgroundColor: '#6F42C1',
  },
  inactiveBar: {
    width: 16,
    height: 4,
    backgroundColor: '#DDDDDD',
  },
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  progressSvg: {
    position: 'absolute',
    zIndex: 0,
  },
  nextButton: {
    width: 56,
    height: 56,
    backgroundColor: '#9a86beff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 28,
    elevation: 4,
    shadowColor: '#6F42C1',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    zIndex: 1,
  },
  chevron: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '300',
    textAlign: 'center',
  },
});

export default OnboardingFooter;
