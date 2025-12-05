import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Images } from '../../assets/assets';
import { Fonts } from '../../assets/assets';

const AuthHeader = ({ activeTab = 'login', onTabChange }) => {


  console.log('Logo:', Images.logo);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>

        <Image
          source={Images.logo}
          style={[styles.logo, { tintColor: "#6F42C1" }]}
          resizeMode="contain"
        />


        {/* App Name */}
        <Text style={styles.appName}>Vital Signs</Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 0,
    backgroundColor: '#f0f0f0',
  },
  logoContainer: {
    marginTop: 20,
    marginBottom: 10,
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  appName: {
    fontFamily: Fonts.regular,
    fontSize: 22,
    fontWeight: '400',
    color: '#6F42C1',
    marginBottom: 20,
    textAlign: 'center',
  },

});


export default AuthHeader;
