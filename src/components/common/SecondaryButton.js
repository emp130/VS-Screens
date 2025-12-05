import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Fonts } from '../../assets/assets';
import Colors from '../../theme/colors';
const SecondaryButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  text: {
    fontFamily: Fonts.boldNunito,
    fontSize: 16,
    color: Colors.secondary,
  },
});

export default SecondaryButton;
