import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ImageBackground,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { ChampionshipContext } from '../context/ChampionshipContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const defaultLogo = require('../../assets/elements/defaultLogo.png');

const EditMatchScreen = ({ route }) => {
  const navigation = useNavigation();
  const fonts = useFont();
  const { updateMatch } = useContext(ChampionshipContext);

  const { team1, team2, matchId, goals } = route.params;
  console.log('goals', goals)

  const [editMode, setEditMode] = useState(false);
  const [team1Goals, setTeam1Goals] = useState(team1.players.map((p) => ({ ...p, goals: 0 })));
  const [team2Goals, setTeam2Goals] = useState(team2.players.map((p) => ({ ...p, goals: 0 })));

  const handleChangeGoal = (teamKey, index, value) => {
    const updated = [...(teamKey === 'team1' ? team1Goals : team2Goals)];
    updated[index].goals = Number(value);
    teamKey === 'team1' ? setTeam1Goals(updated) : setTeam2Goals(updated);
  };

  const calculateScore = () => {
    const score1 = team1Goals.reduce((sum, p) => sum + p.goals, 0);
    const score2 = team2Goals.reduce((sum, p) => sum + p.goals, 0);
    return `${score1}:${score2}`;
  };

  const handleSave = () => {
    const score = calculateScore();
    const goals = {
      team1: team1Goals.filter((p) => p.goals > 0).map((p) => ({ player: p.name, time: 0, count: p.goals })),
      team2: team2Goals.filter((p) => p.goals > 0).map((p) => ({ player: p.name, time: 0, count: p.goals })),
    };

    updateMatch(matchId, score, goals);
    navigation.goBack();
  };

  const renderPlayer = (player, index, teamKey) => (
    <View style={styles.playerRow} key={index}>
      {teamKey === 'team1' && (
        <Text style={[styles.playerName, { fontFamily: fonts.regular, textAlign: 'left' }]}>
          {player.name}
        </Text>
      )}
      {editMode ? (
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={String(player.goals)}
          onChangeText={(val) => handleChangeGoal(teamKey, index, val)}
        />
      ) : (
        <Text style={[styles.goalCount, { fontFamily: fonts.bold }]}>{player.goals}</Text>
      )}
      {teamKey === 'team2' && (
        <Text style={[styles.playerName, { fontFamily: fonts.regular, textAlign: 'right' }]}>
          {player.name}
        </Text>
      )}
    </View>
  );
  

  useEffect(() => {
    const mapGoals = (players, goals) => {
      return players.map((player) => {
        const goalData = goals.find((g) => g.player === player.name);
        return { ...player, goals: goalData ? goalData.count || 1 : 0 };
      });
    };
  
    if (goals) {
      setTeam1Goals(mapGoals(team1.players, goals.team1 || []));
      setTeam2Goals(mapGoals(team2.players, goals.team2 || []));
    } else {
      setTeam1Goals(team1.players.map((p) => ({ ...p, goals: 0 })));
      setTeam2Goals(team2.players.map((p) => ({ ...p, goals: 0 })));
    }
  }, []);

  const getLogoSource = (logo) => {
    if (logo != null && typeof logo === 'number') {
      const logos = [
        require('../../assets/elements/logo/1.png'),
        require('../../assets/elements/logo/2.png'),
        require('../../assets/elements/logo/3.png'),
        require('../../assets/elements/logo/4.png'),
        require('../../assets/elements/logo/5.png'),
        require('../../assets/elements/logo/7.png'),

      ];
      return logos[logo % logos.length];
    } else if (typeof logo === 'string') {
      return { uri: logo };
    }
    return defaultLogo;
  };
  
  return (
    <SafeAreaView style={styles.container}>
     
    <Header title={'Edit match'} navigation={navigation} />
    <ImageBackground source={require('../../assets/elements/fieldBig.png')} style={{flex: 1, padding: 10, marginTop: 10}} imageStyle={{ borderRadius: 10 }}>
    <ScrollView style={{flex: 1}} >
      <View style={styles.teamsRow}>
        <View style={styles.teamBlock}>
          <Image source={getLogoSource(team1.logo)} style={styles.logo} />
          <Text style={[styles.teamName, { fontFamily: fonts.bold }]}>{team1.name}</Text>
        </View>
        <View style={styles.scoreContainer}>
          <Text style={[styles.score, { fontFamily: fonts.bold }]}>{calculateScore()}</Text>
        </View>
        <View style={styles.teamBlock}>
          <Image source={getLogoSource(team2.logo)} style={styles.logo} />
          <Text style={[styles.teamName, { fontFamily: fonts.bold }]}>{team2.name}</Text>
        </View>
      </View>

      <View style={styles.playersContainer}>
        <View style={styles.teamPlayers}>
          {team1Goals.map((p, i) => renderPlayer(p, i, 'team1'))}
        </View>
        <View style={styles.teamPlayers}>
          {team2Goals.map((p, i) => renderPlayer(p, i, 'team2'))}
        </View>
      </View>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={editMode ? handleSave : () => setEditMode(true)}
        >
          <Text style={[styles.editText, { fontFamily: fonts.bold }]}>
            {editMode ? 'Save' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
      </ImageBackground>
      
    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#F6F6F6'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { 
    fontSize: 20, 
    color: '#333' 
  },
  editText: { 
    fontSize: 16, 
    color: '#007bff' 
  },
  teamsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 30,
  },
  teamBlock: {
    alignItems: 'center',
  },
  teamName: {
    fontSize: 22,
    marginTop: 5,
    textAlign: 'center',
    color: '#fff',
    maxWidth: 120,
  },
  logo: {
    // width: 50,
    // height: 50,
    // borderRadius: 25,
    marginBottom: 20,
  },
  scoreContainer: {
    backgroundColor: '#FFFFFF33',
    // width: 50,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 40,
  },
  score: {
    fontSize: 28,
    fontWeight: 900,
    color: '#fff',
  },
  playersContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamPlayers: {
    flex: 1,
    paddingHorizontal: 5,
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 5,
  },
  playerName: {
    fontSize: 18,
    color: '#fff',
  },
  goalCount: {
    fontSize: 18,
    color: '#fff',
  },
  input: {
    width: 40,
    height: 30,
    borderWidth: 1,
    borderColor: '#ccc',
    textAlign: 'center',
    fontSize: 14,
    borderRadius: 5,
  },
  buttonWrapper: {
    alignItems: 'center',
    marginTop: 20,
  },
  editButton: {
    backgroundColor: '#FCC004',
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 10,
  },
  editText: {
    fontSize: 16,
    color: '#000',
  },
});

export default EditMatchScreen;
