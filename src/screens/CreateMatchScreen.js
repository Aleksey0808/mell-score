import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { ChampionshipContext } from '../context/ChampionshipContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const TeamCard = ({ team, onPress, fonts }) => (
  <TouchableOpacity style={styles.teamCard} onPress={onPress}>
    <View style={styles.teamBoard}>
      <Text style={[styles.teamName, { fontFamily: fonts.regular }]}>
        {team?.name || 'Create team'}
      </Text>
    </View>
  </TouchableOpacity>
);

const CreateMatchScreen = ({ navigation }) => {
  const fonts = useFont();
  const { addTeam, addChampionship } = useContext(ChampionshipContext);
  const [champName, setChampName] = useState('');
  const [teams, setTeams] = useState(Array(16).fill(null));

  const handleOpenTeamScreen = (index) => {
    navigation.navigate('CreateTeam', {  
      onSave: (teamData) => handleSaveTeam(teamData, index),
      initialTeam: teams[index],
    });
  };

  const handleSaveTeam = (teamData, index) => {
    const newTeams = [...teams];
    newTeams[index] = { ...teamData, id: Date.now() };
    setTeams(newTeams);
    addTeam(newTeams[index]);
  };

  const handleCreateChampionship = () => {
    if (champName && teams.every((team) => team !== null)) {
      addChampionship({
        id: Date.now(),
        name: champName,
        teams: teams.map((team) => team.id),
        status: 'active',
        progress: 0,
      });
      navigation.goBack();
    } else {
      alert('Please enter the championship name and create all 16 teams');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title={'Сreate match'} navigation={navigation} />
        <TextInput
          style={[styles.input, { fontFamily: fonts.regular, marginTop: 20, }]}
          placeholder="Championship name"
          value={champName}
          onChangeText={setChampName}
        />
        <FlatList
          data={teams}
          renderItem={({ item, index }) => (
            <TeamCard
              team={item}
              onPress={() => handleOpenTeamScreen(index)}
              fonts={fonts}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          columnWrapperStyle={styles.teamRow}
        />
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateChampionship}
        >
          <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>
            Create a championship
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    marginBottom: 15,
  },
  teamRow: {
    justifyContent: 'center',
    gap: 20,
  },
  teamCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    
  },
  teamBoard: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 160,
    minWidth: 140,
    borderWidth: 2, // Толщина бордера
    borderColor: '#000', // Цвет бордера
    borderStyle: 'dashed',
    marginBottom: 40,
  },
  teamName: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: '#FCC004',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
  },
});

export default CreateMatchScreen;