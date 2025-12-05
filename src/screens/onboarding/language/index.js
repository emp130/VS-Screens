import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
} from 'react-native';
import AuthHeader from '../../../components/common/AuthHeader';
import LanguageSelector from '../../../components/common/LanguageSelector';
import PrimaryButton from '../../../components/common/PrimaryButton';
import { Images } from '../../../assets/assets';
import { useTranslation } from 'react-i18next';
import i18n from '../../../localization/i18n';

const LanguageScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');

  const languages = [
    { id: '1', name: t('language.english'), code: 'en', flag: Images.ukFlag },
    { id: '2', name: t('language.spanish'), code: 'es', flag: Images.spainFlag },
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.id);
    i18n.changeLanguage(language.code);
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      navigation?.navigate('OnboardingScreen');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={false}
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <AuthHeader />

      <LanguageSelector
        selectedLanguage={selectedLanguage}
        onLanguageSelect={handleLanguageSelect}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        languages={languages}
      />

      {/* Continue Button */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={t('language.continue')}
          onPress={handleContinue}
          disabled={!selectedLanguage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
});

export default LanguageScreen;
