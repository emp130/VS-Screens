import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Icons, Fonts } from '../../assets/assets';
import Colors from '../../theme/colors';

const AppHeader = ({ title, onBack }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Image source={Icons.back} style={styles.backIcon} resizeMode="contain" />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <View style={{ width: 24 }} /> {/* empty for alignment */}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    // marginTop: 10,
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 16,
  },
//   backBtn: {
//     padding: 6,
//   },
  backIcon: {
    width: 40,
    height: 40,
    tintColor: '#000',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: Fonts.boldNunito,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
});

export default AppHeader;
