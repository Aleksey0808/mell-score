import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const Header = ({ title, navigation }) => {
    const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={require('../../assets/elements/back.png')} style={styles.backImage} />
      </TouchableOpacity>
      <View style={styles.containerTitle}>
        <Image source={require('../../assets/elements/cup.png')} />
        <Text style={[styles.title, { fontFamily: fonts?.bold }]}>{title}</Text>
        <Image source={require('../../assets/elements/cup.png')} />
      </View>
      <View style={styles.rightSpacer} /> 
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    padding: 5,
  },
  backImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: '#333',
  },
  rightSpacer: {
    width: 24, 
  },
});

export default Header;
