import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Fonts } from '../../assets/assets';
import Colors from '../../theme/colors';

const OTPInput = ({ otp, setOtp }) => {
  const inputRef = useRef(null);

  // Auto-focus on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleChangeText = (text) => {
    // Only allow digits and max 6 characters
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 6);
    setOtp(cleaned);
  };

  const handleBoxPress = () => {
    inputRef.current?.focus();
  };

  const renderBoxes = () => {
    const boxes = [];
    for (let i = 0; i < 6; i++) {
      boxes.push(
        <TouchableOpacity
          key={i}
          style={[styles.box, otp[i] && styles.filledBox]}
          onPress={handleBoxPress}
          activeOpacity={0.7}
        >
          <Text style={styles.boxText}>{otp[i] || ''}</Text>
        </TouchableOpacity>
      );
    }
    return boxes;
  };

  return (
    <View style={styles.container}>
      {/* Hidden input that captures the actual typing */}
      <TextInput
        ref={inputRef}
        value={otp}
        onChangeText={handleChangeText}
        keyboardType="number-pad"
        maxLength={6}
        autoFocus={true}
        style={styles.hiddenInput}
        returnKeyType="done"
      />
      
      {/* Visual boxes */}
      <View style={styles.boxContainer}>
        {renderBoxes()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 25,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  box: {
    width: 48,
    height: 50,
    borderWidth: 1.5,
    borderRadius: 10,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filledBox: {
    borderColor: '#6F42C1',
  },
  boxText: {
    fontSize: 18,
    fontFamily: Fonts.boldNunito,
    color: Colors.text,
  },
});

export default OTPInput;