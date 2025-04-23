import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { ChampionshipContext } from '../context/ChampionshipContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const { width } = Dimensions.get('window');
const defaultLogo = require('../../assets/elements/defaultLogo.png');

const customLogos = [
  require('../../assets/elements/logo/1.png'),
  require('../../assets/elements/logo/2.png'),
  require('../../assets/elements/logo/3.png'),
  require('../../assets/elements/logo/4.png'),
  require('../../assets/elements/logo/5.png'),
];

const TeamBracket = ({ team, style }) => {
  const fonts = useFont();

  const logoSource = team?.logo != null && typeof team.logo === 'number'
    ? customLogos[team.logo % customLogos.length]
    : defaultLogo;

  return (
    <View style={[styles.teamBracket, style]}>
      <Image
        source={logoSource}
        style={styles.teamLogo}
      />
      <Text style={[styles.teamName, { fontFamily: fonts.regular }]}>
        {team?.name || 'Команда'}
      </Text>
    </View>
  );
};

const Match = ({ team1, team2, round, style }) => (
  <>
  <View style={[styles.matchContainer, style]} >
    <TeamBracket team={team1} />
    <Text style={styles.vsText}>VS</Text>
    <TeamBracket team={team2} />
    
  </View>
  {round && (
      <Text style={styles.roundText}>{round}</Text>
    )}
  </>
);

const BracketScreen = ({ route }) => {
  const navigation = useNavigation();
  const fonts = useFont();
  const { championships, teams: allTeams } = useContext(ChampionshipContext);

  const { id } = route.params || {};

  const championship = championships.find(champ => champ.id === id) || {
    name: "Champions' Clash",
    teams: [],
  };

  const championshipTeams = Array(16).fill(null).map((_, index) => {
    const teamId = championship.teams[index];
    if (!teamId) {
      console.log(`No team ID at index ${index}`);
      return { id: index, name: `Команда ${index + 1}`, logo: null };
    }
    const team = allTeams.find(t => t.id === teamId);
    if (!team) {
      console.log(`Team with ID ${teamId} not found in allTeams`);
      return { id: teamId, name: `Команда ${index + 1}`, logo: null };
    }
    return team;
  });

  const quarterFinals = [];
  for (let i = 0; i < 8; i++) {
    const team1 = championshipTeams[i * 2] || { id: i * 2, name: `Команда ${i * 2 + 1}`, logo: null };
    const team2 = championshipTeams[i * 2 + 1] || { id: i * 2 + 1, name: `Команда ${i * 2 + 2}`, logo: null };
    quarterFinals.push({ team1, team2 });
  }

  const semiFinals = [];
  for (let i = 0; i < 4; i++) {
    const team1 = quarterFinals[i * 2]?.team1 || { id: i * 2, name: `Команда ${i * 2 + 1}`, logo: null };
    const team2 = quarterFinals[i * 2 + 1]?.team1 || { id: i * 2 + 1, name: `Команда ${i * 2 + 2}`, logo: null };
    semiFinals.push({ team1, team2 });
  }

  const finalsHalf = [];
  for (let i = 0; i < 2; i++) {
    const team1 = semiFinals[i * 2]?.team1 || { id: i * 2, name: `Команда ${i * 2 + 1}`, logo: null };
    const team2 = semiFinals[i * 2 + 1]?.team1 || { id: i * 2 + 1, name: `Команда ${i * 2 + 2}`, logo: null };
    finalsHalf.push({ team1, team2 });
  }

  const finalMatch = {
    team1: finalsHalf[0]?.team1 || { id: 'final1', name: 'Команда Финал 1', logo: null },
    team2: finalsHalf[1]?.team1 || { id: 'final2', name: 'Команда Финал 2', logo: null },
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={championship.name} navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={[styles.roundContainer, styles.matchRow]}>
          <Image source={require('../../assets/elements/topLeft.png')} style={styles.topLeft} />
          <Image source={require('../../assets/elements/topRight.png')} style={styles.topRight} />
          <Image source={require('../../assets/elements/topLeft.png')} style={styles.topTwoRight} />
          <Image source={require('../../assets/elements/topRight.png')} style={styles.topTwoLeft} />
          {quarterFinals.slice(0, 4).map((match, index) => (
            <View key={index} style={styles.matchWrapper}>
              <Match
                team1={match.team1}
                team2={match.team2}
              />
            </View>
          ))}
        </View>

        <View style={[styles.roundContainer, styles.matchRow, {gap: 80,}]}>
          <View style={styles.spacer} />
          <Image source={require('../../assets/elements/topLeft.png')} style={styles.middleLeft} />
          <Image source={require('../../assets/elements/topRight.png')} style={styles.middleRight} />
          {semiFinals.slice(0, 2).map((match, index) => (
            <View key={index} style={styles.matchWrapper}>
              <Match
                team1={match.team1}
                team2={match.team2}
              />
            </View>
          ))}
          <View style={styles.spacer} />
        </View>

        <View style={[styles.roundContainer, styles.matchRow]}>
          <View style={[styles.spacer, { width: '35%' }]} />
          <Image source={require('../../assets/elements/line.png')} style={styles.line} />
          <View style={styles.matchWrapper}>
            <Match
              team1={finalsHalf[0].team1}
              team2={finalsHalf[0].team2}
              round="1/2 Final"
            />
          </View>
          <View style={[styles.spacer, { width: '35%' }]} />
        </View>

        <View style={[styles.roundContainer, styles.matchRow]}>
          <View style={[styles.spacer, { width: '45%' }]} />
          <View style={styles.matchWrapper}>
            <Match
              team1={finalMatch.team1}
              team2={finalMatch.team2}
              round="Final"
              style={styles.finalMatch}
            />
          </View>
          <View style={[styles.spacer, { width: '45%' }]} />
          <Image source={require('../../assets/elements/line.png')} style={styles.line} />
        </View>

        <View style={[styles.roundContainer, styles.matchRow]}>
          <View style={[styles.spacer, { width: '35%' }]} />
          <View style={styles.matchWrapper}>
            <Match
              team1={finalsHalf[1].team1}
              team2={finalsHalf[1].team2}
              round="1/2 Final"
            />
          </View>
          <View style={[styles.spacer, { width: '35%' }]} />
        </View>

        <View style={[styles.roundContainer, styles.matchRow, {gap: 80,}]}>
          <View style={styles.spacer} />
            <Image source={require('../../assets/elements/bottomLeft.png')} style={styles.bottomMiddleLeft} />
            <Image source={require('../../assets/elements/bottomRight.png')} style={styles.bottomMiddleRight} />
          {semiFinals.slice(2, 4).map((match, index) => (
            <View key={index} style={styles.matchWrapper}>
              <Match
                team1={match.team1}
                team2={match.team2}
              />
            </View>
          ))}
          <View style={styles.spacer} />
        </View>

        <View style={[styles.roundContainer, styles.matchRow]}>
          <Image source={require('../../assets/elements/bottomLeft.png')} style={styles.bottomTwoRight} />
          <Image source={require('../../assets/elements/bottomRight.png')} style={styles.bottomTwoLeft} />
          <Image source={require('../../assets/elements/bottomLeft.png')} style={styles.bottomLeft} />
          <Image source={require('../../assets/elements/bottomRight.png')} style={styles.bottomRight} />
          {quarterFinals.slice(4, 8).map((match, index) => (
            <View key={index} style={styles.matchWrapper}>
              <Match
                team1={match.team1}
                team2={match.team2}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  topLeft: {
    position: 'absolute',
    top: 55,
    left: 40,
  },
  topRight: {
    position: 'absolute',
    top: 55,
    right: 40,
  },
  topTwoLeft: {
    position: 'absolute',
    top: 55,
    left: 160,
  },
  topTwoRight: {
    position: 'absolute',
    top: 55,
    right: 160,
  },
  middleLeft: {
    position: 'absolute',
    top: 55,
    left: 140,
  },
  middleRight: {
    position: 'absolute',
    top: 55,
    right: 140,
  },
  line: {
    position: 'absolute',
    top: 65,
    right: 205,
  },
  bottomLeft: {
    position: 'absolute',
    bottom: 55,
    left: 40,
    zIndex: 1,
  },
  bottomRight: {
    position: 'absolute',
    bottom: 55,
    right: 40,
    zIndex: 1,
  },
  bottomTwoLeft: {
    position: 'absolute',
    bottom: 55,
    left: 160,
    zIndex: 1,
  },
  bottomTwoRight: {
    position: 'absolute',
    bottom: 55,
    right: 160,
    zIndex: 1,
  },
  bottomMiddleLeft: {
    position: 'absolute',
    bottom: 55,
    left: 130,
  },
  bottomMiddleRight: {
    position: 'absolute',
    bottom: 55,
    right: 130,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    color: '#000',
    marginHorizontal: 10,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'flex-start', 
  },
  roundContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 15, 
    zIndex: 999,
  },
  matchRow: {
    zIndex: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchWrapper: {
    alignItems: 'center',
    zIndex: 999,
  },
  matchContainer: {
    borderRadius: 10,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 2,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 2 },
     shadowOpacity: 0.1,
     shadowRadius: 4,
     elevation: 3,
     marginHorizontal: 2,
  },
  finalMatch: {
    backgroundColor: '#FCC004',
    borderRadius: 8,
    padding: 6,
  },
  teamBracket: {
    alignItems: 'center',
    width: 40, 
    marginVertical: 1,
  },
  teamLogo: {
    width: 20,
    height: 18,
    borderRadius: 9,
    marginBottom: 2,
  },
  teamName: {
    fontSize: 8,
    color: '#000',
    textAlign: 'center',
  },
  vsText: {
    fontSize: 8,
    color: '#000',
    fontWeight: 'bold',
    marginHorizontal: 1, 
  },
  roundText: {
    fontSize: 8,
    color: '#000',
    fontWeight: 'bold',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  spacer: {
    width: '5%',
  },
});

export default BracketScreen;