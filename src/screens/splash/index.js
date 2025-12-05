import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StatusBar, StyleSheet, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Images } from '../../assets/assets'; 

const SplashScreen = ({ navigation }) => {
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(opacity, {
            toValue: 1,
            duration: 1000,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start();

        const timer = setTimeout(() => {
            if (navigation) {
                navigation.replace('LanguageScreen');
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigation, opacity]);

    return (
        <LinearGradient
            colors={['#6F42C1', '#63318F']}
            start={{ x: 0.07, y: 0 }}
            end={{ x: 0.95, y: 1 }}
            style={styles.container}
        >
            {/* Status bar matching gradient */}
            <StatusBar
                backgroundColor="#6F42C1"
                barStyle="light-content"
                translucent={false}
            />

            {/* Animated Logo */}
            <Animated.View style={{ opacity, alignItems: 'center' }}>
                <Image
                    source={Images.logo}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>Vital Signs</Text>
            </Animated.View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 125,
        height: 104.22,
        marginBottom: 20,
    },
    title: {
        fontFamily: 'Righteous-Regular',
        fontSize: 32,
        fontWeight: '400',
        color: '#FFFFFF',
        textAlign: 'center',
    },

});

export default SplashScreen;
