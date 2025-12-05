import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import all screens
import SplashScreen from '../screens/splash';
import OnboardingScreen from '../screens/onboarding';
import SignInScreen from '../screens/auth/signin';
import SignUpScreen from '../screens/auth/signup';
import LanguageScreen from '../screens/onboarding/language';

import VerifyOTPScreen from '../screens/auth/verifyotp';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
        <Stack.Screen name="SignInScreen" component={SignInScreen} />
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} />

        <Stack.Screen name="LanguageScreen" component={LanguageScreen} />

        <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

