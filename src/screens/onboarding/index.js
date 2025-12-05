import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Images, Fonts } from '../../assets/assets';
import OnboardingFooter from '../../components/common/OnboardingFooter';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef();

  // Centralized slide data
  const slides = [
    {
      key: '1',
      image: Images.onboarding,
      title: t('onboarding.title1'),
      description: t('onboarding.desc1'),
      greenBarTop: 400,
      imageMarginTop: 0,
    },
    {
      key: '2',
      image: Images.onboarding2,
      title: t('onboarding.title2'),
      description: t('onboarding.desc2'),
      greenBarTop: 388,
      imageMarginTop: 118,
    },
    {
      key: '3',
      image: Images.onboarding3,
      title: t('onboarding.title3'),
      description: t('onboarding.desc3'),
      greenBarTop: 388,
      imageMarginTop: 118,
    },
  ];

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace('SignInScreen');
    }
  };

  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <StatusBar translucent={false} backgroundColor="#FFFFFF" barStyle="dark-content" />

      <View style={styles.greenBar} />

      <View style={styles.imageWrapper}>
        <View style={styles.greyShape} />
        <Image source={item.image} style={styles.mainImage} resizeMode="contain" />
      </View>

      <View style={styles.greenSeparator} />

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>

  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={renderSlide}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      {/* Footer fixed at bottom */}
      <SafeAreaView style={styles.footerWrapper}>
        <OnboardingFooter
          current={currentIndex}
          total={slides.length}
          onNext={handleNext}
        />
      </SafeAreaView>
    </View>
  );
};

// ---------------- STYLES ---------------- //
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  slide: {
    width,
    height,
    alignItems: 'center', // horizontal centering
    justifyContent: 'center', // vertical centering
    backgroundColor: '#FFFFFF',
    paddingTop: 50, // optional, if you want space for status bar/green bar
  },


  imageWrapper: {
    width: 335,
    height: 335,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },


  mainImage: {
    width: 335,
    height: 335,
    zIndex: 5,
  },

  greyShape: {
    position: 'absolute',
    width: 52,
    height: 54,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    top: 25.62,
    left: 18.34,
    zIndex: 1,
  },

  greenBar: {
    position: 'absolute',
    width: width,
    height: 85,
    backgroundColor: '#64D500',
    top: 500, 
    left: 0,
    zIndex: 0,
  },


  greenSeparator: {
    width: '100%',
    height: 4,
    backgroundColor: '#64D500',
    marginTop: 20,
    marginBottom: 30,
  },

  content: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  title: {
    fontFamily: Fonts.black,
    fontSize: 22,
    color: '#000',
    textAlign: 'center',
    lineHeight: 31,
    marginBottom: 10,
    alignSelf: 'stretch',
  },

  description: {
    fontFamily: Fonts.regularNunito,
    fontSize: 14,
    color: '#797979',
    textAlign: 'center',
    lineHeight: 26,
  },

  footerWrapper: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
});

export default OnboardingScreen;

