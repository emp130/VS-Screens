import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { Fonts, Icons, Images } from '../../assets/assets';
import { useTranslation } from 'react-i18next';

const LanguageSelector = ({ selectedLanguage, onLanguageSelect, searchQuery, onSearchChange, languages }) => {
  const { t } = useTranslation();

  const filteredLanguages = languages.filter((lang) =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderLanguageOption = ({ item }) => (
    <TouchableOpacity
      style={styles.languageOptionRow}
      onPress={() => onLanguageSelect(item)}
    >
      <View style={styles.leftColumn}>
        <Image source={item.flag} style={styles.flagIcon} />
      </View>

      <View style={styles.middleColumn}>
        <Text style={styles.languageName}>{item.name}</Text>
      </View>

      <View style={styles.rightColumn}>
        {selectedLanguage === item.id ? (
          <View style={[styles.checkbox, styles.checkedCheckbox]}>
            <Image source={Icons.tick} style={styles.tickImage} />
          </View>
        ) : (
          <Image source={Icons.emptyCircle} style={styles.emptyCircleImage} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Choose Language Section */}
      <View style={styles.chooseLanguageSection}>
        <Text style={styles.chooseLanguageText}>
          {t('language.choose')}
          <Text style={styles.languageHighlight}>{t('language.language')}</Text>
        </Text>
      </View>

      {/* Info Text Section */}
      <View style={styles.selectLanguageSection}>
        <Text style={styles.selectLanguageText}>
          {t('language.selectPreferred')}. {t('language.selectHelp')}
        </Text>
      </View>

      {/* All Languages Section */}
      <View style={styles.allLanguagesSection}>
        <Text style={styles.allLanguagesText}>{t('language.allLanguages')}</Text>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <View style={styles.searchRow}>
            <View style={styles.leftColumn}>
              <Image source={Images.SearchBar} style={styles.searchIcon} />
            </View>

            <View style={styles.middleColumn}>
              <TextInput
                style={styles.searchInput}
                placeholder={t('language.searchPlaceholder')}
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={onSearchChange}
              />
            </View>

            <View style={styles.rightColumn}>
              <Image source={Icons.topdown} style={styles.arrowIcon} />
            </View>
          </View>
        </View>

        {/* Language List */}
        <FlatList
          data={filteredLanguages}
          renderItem={renderLanguageOption}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={styles.languageList}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // Choose language
  chooseLanguageSection: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  chooseLanguageText: {
    fontFamily: Fonts.extraBoldNunito,
    fontSize: 19,
    fontWeight: '800',
    color: '#12110D',
  },
  languageHighlight: {
    color: '#6F42C1',
  },

  // Info text
  selectLanguageSection: {
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  selectLanguageText: {
    fontFamily: Fonts.regularNunito,
    fontSize: 15,
    fontWeight: '400',
    color: '#797979',
  },

  // All languages
  allLanguagesSection: {
    paddingVertical: 20,
    marginTop: 20,
  },
  allLanguagesText: {
    fontFamily: Fonts.boldNunito,
    fontSize: 14,
    fontWeight: '700',
    color: '#12110D',
    marginBottom: 10,
  },

  // Search Bar
  searchBarContainer: {
    marginBottom: 16,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFF',
    height: 44,
  },

  // Columns
  leftColumn: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  rightColumn: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchIcon: {
    width: 20,
    height: 20,
  },
  arrowIcon: {
    width: 20,
    height: 20,
  },
  searchInput: {
    fontSize: 13,
    fontWeight: '400',
    fontFamily: Fonts.regularNunito,
  },

  // Language rows
  languageOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: 12,
    height: 48,
  },
  flagIcon: {
    width: 24,
    height: 24,
  },
  languageName: {
    fontFamily: Fonts.regularNunito,
    fontSize: 14,
    fontWeight: '400',
    color: '#000',
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#C0C0C0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#6F42C1',
    borderColor: '#6F42C1',
  },
  tickImage: {
    width: 10,
    height: 10,
    resizeMode: 'contain',
  },
  emptyCircleImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});

export default LanguageSelector;
