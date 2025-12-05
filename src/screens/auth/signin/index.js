import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import AuthHeader from '../../../components/common/AuthHeader';
import AuthTabs from '../../../components/common/AuthTabs';
import { Fonts, Icons } from '../../../assets/assets';

const { width } = Dimensions.get('window');

const SignInScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'signup') {
      navigation?.navigate('SignUpScreen');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={false}
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {/* Header with Logo and Tabs */}
      <AuthHeader activeTab={activeTab} onTabChange={handleTabChange} />
      <AuthTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Form Content */}
      <View style={styles.content}>
        <Text style={styles.heading}>{t('auth.signin.heading')}</Text>
        <Text style={styles.description}>{t('auth.signin.description')}</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('auth.signin.emailLabel')}</Text>
          <View style={styles.inputWrapper}>

            <Image
              source={Icons.mail}
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your email address"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>


        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('auth.signin.passwordLabel')}</Text>

          <View style={styles.inputWrapper}>

            <Image
              source={Icons.pwd}
              style={styles.inputIcon}
            />

            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Image
                source={showPassword ? Icons.eyeOpen : Icons.eyeClose}
                style={styles.eyeIconImg}
              />
            </TouchableOpacity>

          </View>
        </View>


        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>{t('auth.signin.forgotPassword')}</Text>
        </TouchableOpacity>

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInButton}>
          <Text style={styles.signInButtonText}>{t('auth.signin.signInButton')}</Text>
        </TouchableOpacity>

        {/* Create Account Link */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>{t('auth.signin.noAccount')} </Text>
          <TouchableOpacity onPress={() => navigation?.navigate('SignUpScreen')}>
            <Text style={styles.linkText}>{t('auth.signin.createAccount')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    paddingTop: 40,
  },
  heading: {
    fontFamily: Fonts.regular,
    fontSize: 26,
    fontWeight: '400',
    color: '#000',
    marginBottom: 8,
  },
  description: {
    fontFamily: Fonts.regularNunito,
    fontSize: 14,
    color: '#4A4A4A',
    marginBottom: 30,
    justifyContent: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontFamily: Fonts.boldNunito,
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 0,
    color: '#000',
    padding: 0,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  icon: {
    fontSize: 18,
    marginRight: 10,
    color: '#797979',
  },
  input: {
    flex: 1,
    fontFamily: Fonts.regularNunito,
    fontSize: 14,
    color: '#000',
    padding: 0,
  },
  inputIcon: {
    width: 20,
    height: 20,
    tintColor: '#797979',
    marginRight: 10,
  },

  eyeIconImg: {
    width: 20,
    height: 20,
    tintColor: '#797979',
  },

  passwordInput: {
    paddingRight: 10,
  },
  eyeIcon: {
    padding: 5,
  },
  eyeIconText: {
    fontSize: 18,
    color: '#797979',
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: 30,
  },
  forgotPasswordText: {
    fontFamily: Fonts.semiBoldNunito,
    fontSize: 12,
    color: '#6F42C1',
    fontWeight: '600',
  },
  signInButton: {
    backgroundColor: '#6F42C1',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 2,
    shadowColor: '#6F42C1',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  signInButtonText: {
    fontFamily: Fonts.boldNunito,
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 40,
  },
  bottomText: {
    fontFamily: Fonts.regularNunito,
    fontSize: 13,
    color: '#797979',
    fontWeight: 400,
  },
  linkText: {
    fontFamily: Fonts.boldNunito,
    fontSize: 13,
    color: '#6F42C1',
    fontWeight: '700',
  },
});

export default SignInScreen;

