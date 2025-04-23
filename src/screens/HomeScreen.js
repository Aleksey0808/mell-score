import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { ChampionshipContext } from '../context/ChampionshipContext';
import ChampionshipCard from '../components/ChampionshipCard';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { championships } = useContext(ChampionshipContext);
  const [filter, setFilter] = useState('active');

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://datatrack.icu/tradepro-policy');
  };


  const filteredChampionships = championships.filter(
    (champ) => filter === 'all' || champ.status === filter
  );

  return (
    <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.privacy} onPress={handlePrivacyPolicy}>
          <MaterialIcons name="privacy-tip" size={24} color="black" />
        </TouchableOpacity>
      <View style={styles.header}>
        <View style={styles.filterButtons}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              filter === 'active' && styles.activeFilter,
            ]}
            onPress={() => setFilter('active')}
          >
            <Text
              style={[
                styles.filterText,
                { fontFamily: fonts.regular },
                filter === 'active' && styles.activeFilterText,
              ]}
            >
              Active
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              filter === 'inactive' && styles.activeFilter,
            ]}
            onPress={() => setFilter('inactive')}
          >
            <Text
              style={[
                styles.filterText,
                { fontFamily: fonts.regular },
                filter === 'inactive' && styles.activeFilterText,
              ]}
            >
              Inactive
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {filteredChampionships.length > 0 ? (
          filteredChampionships.map((champ) => (
            <TouchableOpacity
              key={champ.id}
              onPress={() =>
                navigation.navigate('Championship', { id: champ.id })
              }
            >
              <ChampionshipCard championship={champ} fonts={fonts} />
            </TouchableOpacity>
          ))
        ) : (
          <Text style={[styles.noData, { fontFamily: fonts.regular }]}>
            No championships found
          </Text>
        )}
      </ScrollView>
      <TouchableOpacity
        style={styles.addButton}
          onPress={() => navigation.navigate('CreateMatch')}
        >
          <Image
            source={require('../../assets/elements/plus.png')}
            style={styles.addIcon}
          />
        </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F6',
  },
  privacy: {
    position: 'absolute',
    top: 60,
    right: 10,
    zIndex: 3000,
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  filterButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 160,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 5,
  },
  activeFilter: {
   borderBottomColor: '#FCC004',
   borderBottomWidth: 2,
  },
  filterText: {
    fontSize: 16,
    color: '#000',
  },
  activeFilterText: {
    color: '#000',
  },
  list: {
    padding: 20,
  },
  noData: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
  addButton: {
    position:'absolute',
    bottom: 40,
    right: 40,
  }
});

export default HomeScreen;