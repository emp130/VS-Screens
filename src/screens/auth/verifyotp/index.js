// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, Alert } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import AppHeader from '../../../components/common/AppHeader';
// import PrimaryButton from '../../../components/common/PrimaryButton';
// import SecondaryButton from '../../../components/common/SecondaryButton';
// import OTPInput from '../../../components/common/OTPInput';
// import SuccessModal from '../../../components/common/SuccessModal';
// import { useTranslation } from 'react-i18next';
// import Colors from '../../../theme/colors';
// import { Fonts } from '../../../assets/assets';

// const VerifyOTPScreen = ({ navigation }) => {
//     const { t } = useTranslation();
//     const [otp, setOtp] = useState('');
//     const [timer, setTimer] = useState(45);
//     const [showModal, setShowModal] = useState(false);
//     const [showError, setShowError] = useState(false);

//     useEffect(() => {
//         if (timer > 0) {
//             const countdown = setTimeout(() => setTimer(timer - 1), 1000);
//             return () => clearTimeout(countdown);
//         }
//     }, [timer]);

//     const handleVerify = () => {
//         if (otp.length !== 6) {
//             Alert.alert('Invalid OTP', 'Please enter a 6-digit OTP code');
//             return;
//         }

//         if (otp === '123456') {
//             setShowModal(true);
//         } else {
//             setShowError(true);
//             // Don't allow further attempts for now
//             setOtp('');
//             setTimeout(() => setShowError(false), 3000);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <View style={styles.container}>
//                 <View>
//                     <AppHeader title="Vital Signs" onBack={() => navigation.goBack()} />
//                 </View>

//                 <View style={styles.content}>
//                     <Text style={styles.title}>{t('verifyotp.title')}</Text>
//                     <View style={{ marginBottom: 10 }}>
//                         <Text style={styles.subtitle}>
//                             {t('verifyotp.subtitle')}
//                         </Text>

//                         <Text style={styles.email}>
//                             johndoe@gmail.com
//                         </Text>
//                     </View>

//                     <Text style={styles.label}>{t('verifyotp.enterCode')}</Text>
//                     <OTPInput otp={otp} setOtp={setOtp} />

//                     {showError && (
//                         <Text style={styles.errorText}>Invalid OTP. Please try again.</Text>
//                     )}

//                     <PrimaryButton
//                         title={t('verifyotp.verifyBtn')}
//                         onPress={handleVerify}
//                         disabled={otp.length !== 6}
//                     />

//                     <Text style={styles.bottomText}>{t('verifyotp.noCode')}</Text>

//                     {timer > 0 ? (
//                         <Text style={styles.timer}>{t('verifyotp.resendIn', { time: timer })}</Text>
//                     ) : (
//                         <SecondaryButton title={t('verifyotp.resendBtn')} onPress={() => setTimer(45)} />
//                     )}
//                 </View>

//                 <SuccessModal
//                     visible={showModal}
//                     title={t('verifyotp.successTitle')}
//                     description={t('verifyotp.successDesc')}
//                     onContinue={() => {
//                         setShowModal(false);
//                         navigation.replace('SignIn');
//                     }}
//                 />
//             </View>
//         </SafeAreaView>
//     );
// };

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: Colors.background
//     },
//     container: {
//         flex: 1,
//         backgroundColor: Colors.background
//     },
//     content: {
//         flex: 1,
//         paddingHorizontal: 25
//     },
//     title: {
//         fontSize: 26,
//         fontFamily: Fonts.extraBoldNunito,
//         fontWeight: 800,
//         color: Colors.primary,
//         marginBottom: 10,
//         //height:26,
//         //width:297,
//     },
//     subtitle: {
//         fontSize: 15,
//         fontFamily: Fonts.semiBoldNunito,
//         fontWeight: 600,
//         color: Colors.textLight,
//         marginBottom: 10
//     },
//     email: {
//         color: Colors.secondary,
//         fontFamily: Fonts.boldNunito,
//         fontSize: 15,
//         fontWeight: 700
//     },
//     label: {
//         fontSize: 14,
//         fontFamily: Fonts.boldNunito,
//         fontWeight: 700,
//         color: Colors.text,
//         // marginBottom: 10 
//     },
//     errorText: {
//         fontSize: 14,
//         fontFamily: Fonts.medium,
//         color: Colors.error,
//         textAlign: 'center',
//         marginTop: 10,
//         marginBottom: 10
//     },
//     bottomText: {
//         fontFamily: Fonts.extraBoldNunito,
//         fontSize: 15,
//         fontWeight: '800',
//         color: Colors.black,
//         textAlign: 'center',
//         marginTop: 10,
//         marginBottom: 10
//     },
//     timer: {
//         textAlign: 'center',
//         marginTop: 8,
//         fontFamily: Fonts.regularNunito,
//         fontSize: 13,
//         color: Colors.textMuted,
//     },
// });

//------------------

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from '../../../components/common/AppHeader';
import PrimaryButton from '../../../components/common/PrimaryButton';
import SecondaryButton from '../../../components/common/SecondaryButton';
import OTPInput from '../../../components/common/OTPInput';
import SuccessModal from '../../../components/common/SuccessModal';
import { useTranslation } from 'react-i18next';
import Colors from '../../../theme/colors';
import { Fonts } from '../../../assets/assets';

let BlurView;
try {
  const mod = require('@react-native-community/blur');
  BlurView = mod && (mod.BlurView || mod.default || mod);
} catch (e) {
  BlurView = null;
}

const VerifyOTPScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(45);
  const [showModal, setShowModal] = useState(false);
  const [showError, setShowError] = useState(false);
  const blurOpacity = useRef(new Animated.Value(0)).current; // for fade animation

  useEffect(() => {
    Keyboard.dismiss();
  }, []);

  // Animate blur when modal visibility changes
  useEffect(() => {
    if (showModal) {
      Animated.timing(blurOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(blurOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [showModal, blurOpacity]);

  const handleVerify = () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter a 6-digit OTP code');
      return;
    }

    if (otp === '123456') {
      setShowModal(true);
    } else {
      setShowError(true);
      setOtp('');
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            {/* Animated Blur / Overlay */}
            {showModal && BlurView && Platform.OS === 'ios' && (
              <Animated.View style={[StyleSheet.absoluteFill, { opacity: blurOpacity }]}>
                <BlurView
                  style={StyleSheet.absoluteFill}
                  blurType="light"
                  blurAmount={20}
                  reducedTransparencyFallbackColor="rgba(0,0,0,0.3)"
                />
              </Animated.View>
            )}

            {showModal && !BlurView && (
              <Animated.View
                style={[
                  StyleSheet.absoluteFill,
                  { backgroundColor: 'rgba(0,0,0,0.4)', opacity: blurOpacity },
                ]}
              />
            )}

            <AppHeader title="Vital Signs" onBack={() => navigation.goBack()} />

            <View style={styles.content}>
              <Text style={styles.title}>{t('verifyotp.title')}</Text>

              <View style={{ marginBottom: 10 }}>
                <Text style={styles.subtitle}>{t('verifyotp.subtitle')}</Text>
                <Text style={styles.email}>johndoe@gmail.com</Text>
              </View>

              <Text style={styles.label}>{t('verifyotp.enterCode')}</Text>
              <OTPInput otp={otp} setOtp={setOtp} />

              {showError && (
                <Text style={styles.errorText}>
                  Invalid OTP. Please try again.
                </Text>
              )}

              <PrimaryButton
                title={t('verifyotp.verifyBtn')}
                onPress={handleVerify}
                disabled={otp.length !== 6}
              />

              <Text style={styles.bottomText}>{t('verifyotp.noCode')}</Text>

              {timer > 0 ? (
                <Text style={styles.timer}>
                  {t('verifyotp.resendIn', { time: timer })}
                </Text>
              ) : (
                <SecondaryButton
                  title={t('verifyotp.resendBtn')}
                  onPress={() => setTimer(45)}
                />
              )}
            </View>

            {/* Success Modal */}
            <SuccessModal
              visible={showModal}
              title={t('verifyotp.successTitle')}
              description={t('verifyotp.successDesc')}
              onContinue={() => {
                setShowModal(false);
                navigation.replace('SignIn');
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, paddingHorizontal: 25 },
  title: {
    fontSize: 26,
    fontFamily: Fonts.extraBoldNunito,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: Fonts.semiBoldNunito,
    fontWeight: '600',
    color: Colors.textLight,
    marginBottom: 10,
  },
  email: {
    color: Colors.secondary,
    fontFamily: Fonts.boldNunito,
    fontSize: 15,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.boldNunito,
    fontWeight: '700',
    color: Colors.text,
  },
  errorText: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    color: Colors.error,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  bottomText: {
    fontFamily: Fonts.extraBoldNunito,
    fontSize: 15,
    fontWeight: '800',
    color: Colors.black,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  timer: {
    textAlign: 'center',
    marginTop: 8,
    fontFamily: Fonts.regularNunito,
    fontSize: 13,
    color: Colors.textMuted,
  },
});

export default VerifyOTPScreen;
