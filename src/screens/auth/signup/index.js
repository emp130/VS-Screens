import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  ScrollView,
} from 'react-native';
import AuthHeader from '../../../components/common/AuthHeader';
import { Fonts, Icons, Images } from '../../../assets/assets';
import AuthTabs from '../../../components/common/AuthTabs';


const SignUpScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('signup');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'login') navigation?.navigate('SignInScreen');
  };

  const renderInput = (label, value, setValue, placeholder, icon, isPassword, show, toggleShow) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Image source={icon} style={styles.inputIcon} />
        <TextInput
          style={[styles.input, isPassword && { paddingRight: 40 }]}
          placeholder={placeholder}
          placeholderTextColor="#999"
          value={value}
          onChangeText={setValue}
          secureTextEntry={isPassword && !show}
        />
        {isPassword && (
          <TouchableOpacity style={styles.eyeIcon} onPress={toggleShow}>
            <Image source={show ? Icons.eyeOpen : Icons.eyeClose} style={styles.eyeIconImg} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}>
      <StatusBar translucent={false} backgroundColor="#FFFFFF" barStyle="dark-content" />
      <AuthHeader activeTab={activeTab} onTabChange={handleTabChange} />
      <AuthTabs activeTab={activeTab} onTabChange={handleTabChange} />

      <Text style={styles.heading}>{t('auth.signup.heading')}</Text>
      <Image source={Icons.signUp} style={styles.topImage} />

      {renderInput(
        t('auth.signup.fullName'),
        fullName,
        setFullName,
        t('auth.signup.fullNamePlaceholder'),
        Icons.name
      )}

      {renderInput(
        t('auth.signup.gender'),
        gender,
        setGender,
        t('auth.signup.genderPlaceholder'),
        Icons.name
      )}

      {renderInput(
        t('auth.signup.phone'),
        phone,
        setPhone,
        t('auth.signup.phonePlaceholder'),
        Icons.phone
      )}

      {renderInput(
        t('auth.signup.email'),
        email,
        setEmail,
        t('auth.signup.emailPlaceholder'),
        Icons.mail
      )}

      {renderInput(
        t('auth.signup.country'),
        country,
        setCountry,
        t('auth.signup.countryPlaceholder'),
        Icons.pwd
      )}

      {renderInput(
        t('auth.signup.password'),
        password,
        setPassword,
        t('auth.signup.passwordPlaceholder'),
        Icons.pwd,
        true,
        showPassword,
        () => setShowPassword(!showPassword)
      )}

      {renderInput(
        t('auth.signup.confirmPassword'),
        confirmPassword,
        setConfirmPassword,
        t('auth.signup.confirmPasswordPlaceholder'),
        Icons.pwd,
        true,
        showConfirmPassword,
        () => setShowConfirmPassword(!showConfirmPassword)
      )}

      {/* Terms & Conditions */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setAcceptTerms(!acceptTerms)}
      >
        <Image
          source={acceptTerms ? Images.selected : Images.unselected}
          style={styles.checkboxIcon}
          resizeMode="contain"
        />

        <Text style={styles.checkboxLabel}>
          {t('auth.signup.accept')} <Text style={styles.termsText}>{t('auth.signup.terms')}</Text> &
          <Text style={styles.termsText}> {t('auth.signup.conditions')}</Text>
        </Text>
      </TouchableOpacity>


      {/* Create Account Button */}
      <TouchableOpacity style={styles.signUpButton}  onPress={() => navigation.navigate('VerifyOTP')}>
        <Text style={styles.signUpButtonText}>{t('auth.signup.createAccount')}</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.bottomContainer}>
        <Text style={styles.bottomText}>{t('auth.signup.alreadyHave')} </Text>
        <TouchableOpacity onPress={() => navigation?.navigate('SignInScreen')}>
          <Text style={styles.linkText}>{t('auth.signup.signIn')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 20 },
  heading: {
    width: 335,
    height: 44,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    fontSize: 26,
    lineHeight: 44,
    color: '#000',
    marginVertical: 10,
  },
  topImage: {
    width: 121,
    height: 121,
    alignSelf: 'center',
    marginTop: 12.74,
    marginBottom: 20,
  },
  inputContainer: { marginBottom: 15 },
  label: {
    fontFamily: Fonts.nunito,
    fontWeight: '600',
    fontSize: 14,
    color: '#000',
    marginBottom: 5,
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
  input: { flex: 1, fontFamily: Fonts.regularNunito, fontSize: 14, color: '#000' },
  inputIcon: { width: 20, height: 20, marginRight: 10, tintColor: '#797979' },
  eyeIcon: { position: 'absolute', right: 10 },
  eyeIconImg: { width: 20, height: 20, tintColor: '#797979' },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10
  },
  checkboxIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
  },
  checkboxLabel: {
    fontFamily: Fonts.regularNunito,
    fontSize: 14,
    lineHeight: 17,
    color: '#797979',
    fontWeight: '400',
  },
  termsText: { color: '#6F42C1' },
  signUpButton: {
    backgroundColor: '#6F42C1',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginVertical: 20,
  },
  signUpButtonText: {
    fontFamily: Fonts.nunito,
    fontSize: 16,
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
    fontWeight: '400',
  },
  linkText: {
    fontFamily: Fonts.boldNunito,
    fontSize: 13,
    color: '#6F42C1',
    fontWeight: '700',
  },
});

export default SignUpScreen;
