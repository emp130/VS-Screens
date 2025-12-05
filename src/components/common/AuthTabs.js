import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

import { Fonts } from '../../assets/assets';

const AuthTabs = ({ activeTab = 'login', onTabChange }) => {
    return (
        <View style={styles.container}>


            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'login' && styles.activeTab]}
                    onPress={() => onTabChange('login')}
                >
                    <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>
                        Login
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'signup' && styles.activeTab]}
                    onPress={() => onTabChange('signup')}
                >
                    <Text style={[styles.tabText, activeTab === 'signup' && styles.activeTabText]}>
                        Sign Up
                    </Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingTop: 16.67,
        paddingHorizontal: 0,
    },
    tabsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 335,
        height: 50,
        borderRadius: 30,
        justifyContent: 'space-between',
        padding: 5,
    },
    tab: {
        width: 140,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 30,
    },
    activeTab: {
        width: 140,
        height: 40,
        borderRadius: 30,
        backgroundColor: '#6F42C1',
    },
    tabText: {
        fontFamily: Fonts.semiNunito,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 16,
        letterSpacing: 0,
        color: '#000',
        textAlign: 'center',
    },
    activeTabText: {
        fontFamily: Fonts.extraBoldNunito,
        fontWeight: '800',
        fontSize: 16,
        lineHeight: 16,
        letterSpacing: 0,
        color: '#FFFFFF',
        textAlign: 'center',
    },

});

export default AuthTabs;