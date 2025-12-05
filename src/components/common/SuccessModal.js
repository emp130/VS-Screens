import React, { useEffect } from 'react';
import { Modal, View, Text, Image, StyleSheet, StatusBar, Platform } from 'react-native';
import { Fonts, Icons } from '../../assets/assets';
import PrimaryButton from './PrimaryButton';
import Colors from '../../theme/colors';
let BlurView;
try {
  // prefer community blur if installed
  // eslint-disable-next-line global-require
  const mod = require('@react-native-community/blur');
  BlurView = mod && (mod.BlurView || mod.default || mod);
} catch (e) {
  BlurView = null;
}

const SuccessModal = ({ visible, title, description, onContinue }) => {
  useEffect(() => {
    if (visible) {
      StatusBar.setBackgroundColor('transparent', true);
      StatusBar.setBarStyle('light-content', true);
      StatusBar.setTranslucent(true);
    }
  }, [visible]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen"
    >
      <View style={styles.overlay}>
        {/* Blur Background (only use if BlurView is available and iOS) */}
        {BlurView && Platform.OS === 'ios' ? (
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={20}
            reducedTransparencyFallbackColor="rgba(0,0,0,0.35)"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.8)' }]} />
        )}

        <View style={styles.modal}>
          <Image source={Icons.success} style={styles.icon} resizeMode="contain" />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <View style={styles.buttonContainer}>
            <PrimaryButton title="Continue" onPress={onContinue} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modal: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  icon: { 
    width: 120, 
    height: 100, 
    marginBottom: 20 
  },
  title: {
    fontFamily: Fonts.extraBoldNunito,
    fontSize: 20,
    color: Colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontFamily: Fonts.regularNunito,
    fontSize: 15,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
  },
});

export default SuccessModal;
