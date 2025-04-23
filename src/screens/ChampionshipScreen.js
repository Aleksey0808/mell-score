import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Switch,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { ChampionshipContext } from '../context/ChampionshipContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import MatchCard from '../components/MatchCard';
import Header from '../components/Header';

const { width } = Dimensions.get('window');
const defaultLogo = require('../../assets/elements/defaultLogo.png');

const ChampionshipScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { championships, teams: allTeams, matches, addMatch, updateMatch, saveChampionships } = useContext(ChampionshipContext);
  const [showBracket, setShowBracket] = useState(false);

  const { id } = route.params || {};

  const championship = championships.find(champ => champ.id === id) || {
    name: "Champions' Clash",
    teams: [],
    status: 'inactive',
  };

  const [isActive, setIsActive] = useState(championship.status === 'active');

  useEffect(() => {
    const updated = championships.map((ch) =>
      ch.id === id ? { ...ch, status: isActive ? 'active' : 'inactive' } : ch
    );
    saveChampionships(updated);
  }, [isActive]);

  const championshipTeams = useMemo(() => {
    return championship.teams.map((teamId, index) => {
      const team = allTeams.find((t) => t.id === teamId);
      return team || { id: index, name: `Команда ${index + 1}`, logo: null };
    });
  }, [championship.teams, allTeams]);

  const quarterFinals = useMemo(() => {
    const result = [];
    for (let i = 0; i < 8; i++) {
      const team1 = championshipTeams[i * 2] || null;
      const team2 = championshipTeams[i * 2 + 1] || null;

      let score = '0:0';
      let goals = { team1: [], team2: [] };

      if (team1 && team2) {
        const match = matches.find(
          (m) =>
            m.championshipId === id &&
            m.team1Id === team1.id &&
            m.team2Id === team2.id
        );
        if (match) {
          score = match.score;
          goals = match.goals;
        } else {
          addMatch(id, team1.id, team2.id);
        }
      }

      result.push({ team1, team2, score, goals });
    }

    return result;
  }, [championshipTeams, matches]);

  const handleMatchPress = (team1, team2, matchIndex) => {
    if (team1 && team2) {
      const match = matches.find(
        (m) =>
          m.championshipId === id &&
          m.team1Id === team1.id &&
          m.team2Id === team2.id
      );

      navigation.navigate('EditMatch', {
        matchId: match?.id,
        championshipId: id,
        team1,
        team2,
        matchIndex,
        goals: match?.goals || { team1: [], team2: [] },
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={championship.name} navigation={navigation} />

      <View style={styles.topControls}>
        <View style={styles.switchRow}>
          <Text style={[styles.statusLabel, { fontFamily: fonts.regular }]}>Active:</Text>
          <Switch
            value={isActive}
            onValueChange={setIsActive}
            thumbColor={isActive ? '#4CAF50' : '#f4f3f4'}
            trackColor={{ false: '#ccc', true: '#A5D6A7' }}
          />
        </View>
        <TouchableOpacity
          style={styles.bracketButton}
          onPress={() => navigation.navigate('Bracket', { id: id })}
        >
          <Text style={[styles.bracketText, { fontFamily: fonts.bold }]}>View Grid</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {quarterFinals.map((match, index) => (
          <View key={index} style={styles.matchWrapper}>
            <MatchCard
              team1={match.team1}
              team2={match.team2}
              score={match.score}
              goals={match.goals}
              onPress={() => handleMatchPress(match.team1, match.team2, index)}
              isDisabled={!(match.team1 && match.team2)}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F6',
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 10,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 16,
    marginRight: 10,
  },
  bracketButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  bracketText: {
    fontSize: 14,
    color: '#333',
  },
  matchWrapper: {
    marginVertical: 5,
  },
});

export default ChampionshipScreen;
