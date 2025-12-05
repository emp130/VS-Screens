import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Fonts } from '../../assets/assets';
import Colors from '../../theme/colors';

const PrimaryButton = ({ title, onPress, disabled = false }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.button, disabled && styles.buttonDisabled]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.secondary,   // 🔥 Purple (6F42C1)
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',

    // Shadow
    elevation: 2,
    shadowColor: Colors.secondary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },

  buttonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },

  buttonText: {
    fontFamily: Fonts.boldNunito,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.background, 
  },
});

export default PrimaryButton;
